"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { FormPolicyNotice } from "@/components/legal/FormPolicyNotice";
import { leadModalConfig } from "@/config/lead-modal";
import { pageTypeFromPath, trackEvent } from "@/lib/analytics";
import { writeCookie } from "@/lib/consent";
import { buildSignupModalPayload } from "@/lib/forms/payloads";

export interface LeadModalProject {
  id: string;
  slug: string;
  name: string;
  city: string;
  /** "Pipli, Dholera, Gujarat" */
  place: string;
  imageUrl?: string;
  imageAlt?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  honeypot: string;
}

const NOT_SURE = "Not sure yet";
const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** 10-digit Indian mobile, accepting +91 / 91 / 0 prefixes and separators. */
function mobileDigits(v: string): string {
  const d = v.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}

export function LeadModal({ project, onClose }: { project: LeadModalProject | null; onClose: () => void }) {
  const { mustSignup } = leadModalConfig;
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [options, setOptions] = useState<{ value: string; label: string }[]>(() => [
    ...(project ? [{ value: project.name, label: project.name }] : []),
    { value: NOT_SURE, label: NOT_SURE },
  ]);

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: "onSubmit",
    defaultValues: { name: "", phone: "", email: "", interest: project?.name ?? "", honeypot: "" },
  });

  // Same location list the enquiry form uses; the project and "Not sure yet" are already available while it loads.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/locations")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data?.success) return;
        const locations = (data.locations as { name: string }[]).map((l) => ({ value: l.name, label: l.name }));
        setOptions([...(project ? [{ value: project.name, label: project.name }] : []), ...locations, { value: NOT_SURE, label: NOT_SURE }]);
      })
      .catch(() => {
        // The short list stays.
      });
    return () => {
      cancelled = true;
    };
  }, [project]);

  // Dialog behaviour: first field focused, background scroll locked, Esc (when allowed), Tab kept inside the dialog
  // plus the cookie bar, and focus returned on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const nameInput = dialogRef.current?.querySelector<HTMLInputElement>('input[name="name"]');
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    } else {
      setFocus("name");
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mustSignup || dialogRef.current?.querySelector('[role="listbox"]')) return; // an open dropdown takes Esc first
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = [
        ...(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
        ...document.querySelectorAll<HTMLElement>(`[data-consent-banner] :is(${FOCUSABLE})`),
      ];
      if (!nodes.length) return;
      const i = nodes.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? nodes.length - 1 : i - 1) : i === nodes.length - 1 ? 0 : i + 1;
      e.preventDefault();
      nodes[next].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, [mustSignup, onClose, setFocus]);

  // Success: close after two seconds.
  useEffect(() => {
    if (!reference) return;
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [reference, onClose]);

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    const isProject = Boolean(project && values.interest === project.name);
    const interest = isProject ? project!.city : values.interest && values.interest !== NOT_SURE ? values.interest : undefined;
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          buildSignupModalPayload(
            { name: values.name, phone: mobileDigits(values.phone), email: values.email, honeypot: values.honeypot },
            { path: pathname, interest, propertyId: isProject ? project!.id : undefined, propertySlug: isProject ? project!.slug : undefined }
          )
        ),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        const f = (data.fields ?? {}) as Record<string, string[]>;
        if (f.name?.[0] || f.fullName?.[0]) setError("name", { message: (f.name ?? f.fullName)[0] });
        if (f.phone?.[0]) setError("phone", { message: f.phone[0] });
        if (f.email?.[0]) setError("email", { message: f.email[0] });
        throw new Error(typeof data.error === "string" ? data.error : "");
      }
      writeCookie(leadModalConfig.leadCookie, "1", leadModalConfig.leadCookieDays);
      // Non-personal properties only.
      trackEvent("contact_form_submit", { page_type: pageTypeFromPath(pathname), source: "signup_modal" });
      setReference(data.referenceNumber || "RDE-ENQ-CONFIRMED");
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message && !(err instanceof TypeError) && !(err instanceof SyntaxError)
          ? err.message
          : "We could not send your details. Please try again, or contact us on WhatsApp or by phone."
      );
    }
  };

  return (
    <div
      data-clear-consent
      className="fixed inset-0 z-[var(--z-modal)] flex overflow-y-auto bg-[var(--midnight)]/60 p-4 pb-[calc(1rem+var(--consent-h,0px))] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !mustSignup) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
        aria-describedby="lead-modal-desc"
        className="site-ui lead-modal-in relative m-auto grid w-full max-w-3xl overflow-hidden rounded-(--corner-lg) border border-[var(--line)] bg-white shadow-[var(--shadow-lg)] md:grid-cols-[5fr_6fr]"
      >
        {!mustSignup && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--midnight)] focus-visible:outline-2 focus-visible:outline-[var(--ratiwal-blue)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <aside className="flex flex-col gap-4 bg-[var(--alabaster)] p-6 pr-12 md:p-7">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">{project ? project.place : "Ratiwal Dream Estates"}</p>
            <h2 id="lead-modal-title" className="mt-1 font-heading text-2xl font-semibold leading-tight text-[var(--midnight)]">
              {project ? project.name : "Plot advisory from Ratiwal Dream Estates"}
            </h2>
            <p id="lead-modal-desc" className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Share your details and a Ratiwal advisor will send you the project information.
            </p>
          </div>

          {project?.imageUrl ? (
            <div className="relative hidden aspect-[16/9] overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line-soft)] md:block">
              <Image src={project.imageUrl} alt={project.imageAlt || project.name} fill sizes="320px" className="object-cover" />
            </div>
          ) : null}

          <ul className="hidden divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)] text-sm text-[var(--midnight)] md:block">
            <li className="py-2">Plot sizes and location details for the project</li>
            <li className="py-2">Pricing shared by an advisor on request</li>
            <li className="py-2">Help arranging a site visit</li>
            <li className="py-2">Your details are used only to follow up on your enquiry</li>
          </ul>
        </aside>

        <div className="p-6 md:p-7" aria-live="polite">
          {reference ? (
            <div role="status" className="flex h-full flex-col items-start justify-center gap-3 py-6">
              <CheckCircle2 className="h-8 w-8 text-success-color" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-[var(--midnight)]">Thank you</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                We have your details. A Ratiwal advisor will contact you shortly.
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Reference: <span className="font-mono text-[var(--ratiwal-blue)]">{reference}</span>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-left">
              {/* Honeypot: hidden from people, filled by bots */}
              <div className="visually-hidden">
                <label htmlFor="lead-modal-company">Do not fill this out if you are human</label>
                <input id="lead-modal-company" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
              </div>

              <Input
                label="Full name"
                autoComplete="name"
                required
                error={errors.name?.message}
                {...register("name", {
                  required: "Please enter your full name",
                  minLength: { value: 2, message: "Name must be at least 2 characters" },
                  pattern: { value: /^[\p{L}\s.'-]+$/u, message: "Name contains invalid characters" },
                })}
              />
              <Input
                label="Mobile / WhatsApp"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10-digit mobile number"
                required
                error={errors.phone?.message}
                {...register("phone", {
                  required: "Please enter your mobile number",
                  validate: (v) => /^[6-9]\d{9}$/.test(mobileDigits(v)) || "Enter a valid 10-digit Indian mobile number",
                })}
              />
              <Input
                label="Email"
                type="email"
                autoComplete="email"
                required
                error={errors.email?.message}
                {...register("email", {
                  required: "Please enter your email address",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                })}
              />
              <Select label="I am interested in" options={options} defaultValue={project?.name} {...register("interest")} />

              {submitError && (
                <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                  {submitError}
                </p>
              )}

              <FormPolicyNotice kind="enquiry" />

              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                className="w-full bg-[var(--ratiwal-blue)] hover:bg-[var(--ratiwal-blue-deep)]"
              >
                Sign up &amp; get details
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
