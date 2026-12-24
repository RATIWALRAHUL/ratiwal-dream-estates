"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/session";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/db/mongoose";

import { CmsEntry } from "@/models/CmsEntry";
import { RedirectRule } from "@/models/RedirectRule";
import { CmsTestimonial } from "@/models/CmsTestimonial";
import { CmsFaqItem, CMS_FAQ_CATEGORIES } from "@/models/CmsFaqItem";
import { CmsPublishingService } from "@/lib/services/cms-publishing.service";
import { CmsPreviewService } from "@/lib/services/cms-preview.service";
import { invalidateFaqCache } from "@/lib/data/faqs";
import { slugifyFaqQuestion } from "@/data/faqs";
import {
  TrendingFaqService,
  type TrendingFaqGenerationResult,
} from "@/lib/services/trending-faq.service";

import { getErrorMessage } from "@/lib/api/errors";
import { assertCanEditLive, requireAdminSession } from "@/lib/auth/guard";
export interface ActionResult<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  code?: string;
}

/**
 * Saves or updates a CMS entry draft
 */
export async function saveCmsDraftAction(formData: FormData): Promise<ActionResult> {
  try {
    const session = await requireSession();

    const entryId = (formData.get("entryId") as string) || undefined;
    const contentType = formData.get("contentType") as any;
    const title = (formData.get("title") as string)?.trim();
    const slug = (formData.get("slug") as string)?.trim();
    const excerpt = (formData.get("excerpt") as string)?.trim() || undefined;
    const metaTitle = (formData.get("metaTitle") as string)?.trim() || undefined;
    const metaDescription = (formData.get("metaDescription") as string)?.trim() || undefined;
    const isNoIndex = formData.get("isNoIndex") === "true";
    const canonicalUrl = (formData.get("canonicalUrl") as string)?.trim() || undefined;
    const ogImage = (formData.get("ogImage") as string)?.trim() || undefined;
    const featuredMediaUrl = (formData.get("featuredMediaUrl") as string)?.trim() || undefined;

    let blocks = [];
    const blocksJson = formData.get("blocks") as string;
    if (blocksJson) {
      try {
        blocks = JSON.parse(blocksJson);
      } catch {
        blocks = [];
      }
    }

    if (!title || !slug || !contentType) {
      return { success: false, code: "VALIDATION_ERROR", message: "Title, slug, and content type are required." };
    }

    if (entryId) {
      // Saving a live entry turns it back into a draft, which takes the page off the website.
      await connectToDatabase();
      const current = await CmsEntry.findById(entryId, { status: 1 }).lean();
      if (current) assertCanEditLive(session, current.status);
    }

    const entry = await CmsPublishingService.saveDraft({
      entryId,
      contentType,
      title,
      slug,
      excerpt,
      blocks,
      metaTitle,
      metaDescription,
      isNoIndex,
      canonicalUrl,
      ogImage,
      featuredMediaUrl,
      actorId: session.user.id,
      actorName: session.user.name,
      actorEmail: session.user.email,
      actorRole: session.user.role,
    });

    revalidatePath("/dashboard/content");
    revalidatePath(`/dashboard/content/editor/${entry._id}`);
    return { success: true, message: "Draft saved successfully.", data: { entryId: entry._id.toString() } };
  } catch (error) {
    return { success: false, code: "SAVE_ERROR", message: getErrorMessage(error, "Failed to save draft.") };
  }
}

/**
 * Publishes a CMS entry
 */
export async function publishCmsAction(entryId: string): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    const entry = await CmsPublishingService.publishEntry(
      entryId,
      session.user.id,
      session.user.name,
      session.user.email
    );

    revalidatePath("/dashboard/content");
    revalidatePath(`/dashboard/content/editor/${entryId}`);
    return { success: true, message: `Published version ${entry.publishedVersionNumber} successfully.` };
  } catch (error) {
    return { success: false, code: "PUBLISH_ERROR", message: getErrorMessage(error, "Failed to publish entry.") };
  }
}

/**
 * Rolls back a CMS entry to a previous version snapshot
 */
export async function rollbackCmsVersionAction(entryId: string, targetVersion: number): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    await CmsPublishingService.rollbackVersion(
      entryId,
      targetVersion,
      session.user.id,
      session.user.name
    );

    revalidatePath("/dashboard/content");
    revalidatePath(`/dashboard/content/editor/${entryId}`);
    return { success: true, message: `Rollback to version ${targetVersion} completed.` };
  } catch (error) {
    return { success: false, code: "ROLLBACK_ERROR", message: getErrorMessage(error, "Failed to rollback version.") };
  }
}

/**
 * Generates a signed draft preview link
 */
export async function generatePreviewLinkAction(entryId: string): Promise<ActionResult> {
  try {
    await requireSession();
    const { previewUrl, expiresAt } = await CmsPreviewService.generatePreviewLink(entryId);

    return {
      success: true,
      message: "Preview link generated (valid for 2 hours).",
      data: { previewUrl, expiresAt: expiresAt.toISOString() },
    };
  } catch (error) {
    return { success: false, code: "PREVIEW_ERROR", message: getErrorMessage(error, "Failed to generate preview.") };
  }
}

/**
 * Creates or updates a 301/302 redirect rule
 */
export async function createRedirectAction(sourcePath: string, destinationPath: string, redirectType: any = "301", reason: string = "Manual redirect"): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    await connectToDatabase();

    const normalizedSource = sourcePath.toLowerCase().trim();
    const normalizedDest = destinationPath.toLowerCase().trim();

    if (normalizedSource === normalizedDest) {
      return { success: false, code: "LOOP_ERROR", message: "Source and destination cannot be identical." };
    }

    const redirect = await RedirectRule.create({
      sourcePath: normalizedSource,
      destinationPath: normalizedDest,
      redirectType,
      reason: reason.trim(),
      createdBy: session.user.id,
      createdByName: session.user.name,
    });

    revalidatePath("/dashboard/content/redirects");
    return { success: true, message: "Redirect created successfully.", data: { redirectId: redirect._id.toString() } };
  } catch (error) {
    return { success: false, code: "REDIRECT_ERROR", message: getErrorMessage(error, "Failed to create redirect.") };
  }
}

/**
 * Deletes a redirect rule
 */
export async function deleteRedirectAction(redirectId: string): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    const { removeRecords } = await import("@/lib/services/trash.service");
    const { problems } = await removeRecords("redirect", [redirectId], session.user);
    if (problems.length > 0) return { success: false, code: "DELETE_ERROR", message: problems[0] };
    revalidatePath("/dashboard/content/redirects");
    return { success: true, message: "Redirect rule deleted." };
  } catch (error) {
    return { success: false, code: "DELETE_ERROR", message: getErrorMessage(error, "Failed to delete redirect.") };
  }
}

/**
 * Creates or updates a testimonial
 */
export async function saveTestimonialAction(formData: FormData): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    await connectToDatabase();

    const id = formData.get("id") as string;
    const clientName = (formData.get("clientName") as string)?.trim();
    const clientRoleOrCity = (formData.get("clientRoleOrCity") as string)?.trim();
    const testimonialText = (formData.get("testimonialText") as string)?.trim();
    const rating = Number(formData.get("rating")) || 5;
    const hasClientConsent = formData.get("hasClientConsent") === "true";
    const status = (formData.get("status") as any) || "APPROVED";

    if (!clientName || !testimonialText) {
      return { success: false, code: "VALIDATION_ERROR", message: "Client name and testimonial text are required." };
    }

    if (id) {
      await CmsTestimonial.findByIdAndUpdate(id, {
        clientName,
        clientRoleOrCity,
        testimonialText,
        rating,
        hasClientConsent,
        status,
        verifiedBy: session.user.name,
        verifiedAt: new Date(),
      });
    } else {
      await CmsTestimonial.create({
        clientName,
        clientRoleOrCity,
        testimonialText,
        rating,
        hasClientConsent,
        status,
        verifiedBy: session.user.name,
        verifiedAt: new Date(),
      });
    }

    revalidatePath("/dashboard/content/testimonials");
    revalidatePath("/testimonials");
    return { success: true, message: "Testimonial saved." };
  } catch (error) {
    return { success: false, code: "SAVE_ERROR", message: getErrorMessage(error, "Failed to save testimonial.") };
  }
}

/**
 * Creates or updates a FAQ item
 */
export async function saveFaqAction(formData: FormData): Promise<ActionResult> {
  try {
    const session = await requireSession();
    await connectToDatabase();

    const id = (formData.get("id") as string)?.trim() || "";
    const categoryRaw = (formData.get("category") as string)?.trim();
    const category = CMS_FAQ_CATEGORIES.includes(categoryRaw as (typeof CMS_FAQ_CATEGORIES)[number])
      ? (categoryRaw as (typeof CMS_FAQ_CATEGORIES)[number])
      : null;
    const question = (formData.get("question") as string)?.trim();
    const answerHtml = (formData.get("answerHtml") as string)?.trim();
    const plainTextAnswer = (formData.get("plainTextAnswer") as string)?.trim() || answerHtml;
    const rawSlug = (formData.get("slug") as string)?.trim();
    const slug = slugifyFaqQuestion(rawSlug || question || "");
    const displayOrder = Number(formData.get("displayOrder") ?? 0) || 0;
    const showOnHome = formData.get("showOnHome") === "true";
    const rawSchemaOwner = (formData.get("schemaOwner") as string)?.trim();
    const schemaOwner: "faq" | "home" | "insight" =
      rawSchemaOwner === "home" ? "home" : rawSchemaOwner === "insight" ? "insight" : "faq";
    const rawStatus = (formData.get("status") as string)?.trim();
    const isEditor = session.user.role === "EDITOR";
    const status: "DRAFT" | "PUBLISHED" | "ARCHIVED" =
      isEditor || rawStatus === "DRAFT" ? "DRAFT" : rawStatus === "ARCHIVED" ? "ARCHIVED" : "PUBLISHED";

    if (!question || !answerHtml || !category || !slug) {
      return {
        success: false,
        code: "VALIDATION_ERROR",
        message: "Category, slug, question, and answer are required.",
      };
    }

    const payload = {
      slug,
      category,
      question,
      answerHtml,
      plainTextAnswer,
      displayOrder,
      showOnHome,
      schemaOwner,
      status,
      reviewedBy: session.user.name,
      reviewedAt: new Date(),
    };

    if (id) {
      const updated = await CmsFaqItem.findOneAndUpdate(
        { _id: id, ...(isEditor ? { status: "DRAFT" } : {}) },
        payload,
        { runValidators: true }
      );
      if (!updated) {
        return {
          success: false,
          code: "NOT_FOUND",
          message: isEditor ? "Only drafts can be edited. Please ask an Admin to change this FAQ." : "FAQ record not found.",
        };
      }
    } else {
      await CmsFaqItem.create(payload);
    }

    invalidateFaqCache();
    revalidatePath("/dashboard/content/faqs");
    revalidatePath("/faq");
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
    return { success: true, message: "FAQ saved." };
  } catch (error) {
    return { success: false, code: "SAVE_ERROR", message: getErrorMessage(error, "Failed to save FAQ.") };
  }
}

/**
 * Publishes a draft FAQ as it is stored, recording who approved it
 */
export async function publishFaqAction(id: string): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);
    if (typeof id !== "string" || !isValidObjectId(id)) {
      return { success: false, code: "VALIDATION_ERROR", message: "Invalid FAQ id." };
    }
    await connectToDatabase();

    const updated = await CmsFaqItem.findByIdAndUpdate(
      id,
      { status: "PUBLISHED", reviewedBy: session.user.name, reviewedAt: new Date() },
      { runValidators: true }
    );
    if (!updated) {
      return { success: false, code: "NOT_FOUND", message: "FAQ record not found." };
    }

    invalidateFaqCache();
    revalidatePath("/dashboard/content/faqs");
    revalidatePath("/faq");
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
    return { success: true, message: "FAQ published." };
  } catch (error) {
    return { success: false, code: "SAVE_ERROR", message: getErrorMessage(error, "Failed to publish FAQ.") };
  }
}

/**
 * Deletes an FAQ item from the knowledge base
 */
export async function deleteFaqAction(id: string): Promise<ActionResult> {
  try {
    const session = await requireAdminSession(["ADMIN", "SUPER_ADMIN"]);

    const cleanId = id?.trim();
    if (!cleanId) {
      return { success: false, code: "VALIDATION_ERROR", message: "FAQ id is required." };
    }

    const { removeRecords } = await import("@/lib/services/trash.service");
    const { done } = await removeRecords("faq", [cleanId], session.user);
    if (done.length === 0) {
      return { success: false, code: "NOT_FOUND", message: "FAQ record not found." };
    }

    revalidatePath("/dashboard/content/faqs");
    revalidatePath("/faq");
    revalidatePath("/");
    return { success: true, message: "FAQ deleted." };
  } catch (error) {
    return { success: false, code: "DELETE_ERROR", message: getErrorMessage(error, "Failed to delete FAQ.") };
  }
}

/**
 * Manually triggers generation of 2 trending FAQ drafts for review.
 */
export async function generateTrendingFaqsAction(): Promise<
  ActionResult<TrendingFaqGenerationResult>
> {
  try {
    await requireSession();
    const result = await TrendingFaqService.generateDailyTrendingFaqs({
      count: 2,
      force: true,
      trigger: "dashboard",
    });

    return {
      success: result.success,
      data: result,
      message:
        result.created.length > 0
          ? `Saved ${result.created.length} FAQ draft(s) for review. Nothing is public until you publish it.`
          : result.reason || "No new trending FAQs generated.",
    };
  } catch (error) {
    return {
      success: false,
      code: "TRENDING_GEN_ERROR",
      message: getErrorMessage(error, "Failed to generate trending FAQs."),
    };
  }
}
