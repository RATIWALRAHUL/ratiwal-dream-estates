import mongoose from "mongoose";
import { DEFAULT_FAQS } from "../src/data/faqs";
import { CmsFaqItem } from "../src/models/CmsFaqItem";

async function seedFaqs() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required");
  }

  await mongoose.connect(uri, { dbName: "ratiwal_dream_estates" });
  let inserted = 0;
  let updated = 0;

  for (const faq of DEFAULT_FAQS) {
    const res = await CmsFaqItem.updateOne(
      { slug: faq.slug },
      {
        $set: {
          slug: faq.slug,
          category: faq.category,
          question: faq.question,
          answerHtml: faq.answer,
          plainTextAnswer: faq.answer,
          relatedLinks: faq.relatedLinks ?? [],
          sourceArticleSlug: faq.sourceArticleSlug,
          showOnHome: faq.showOnHome,
          schemaOwner: faq.schemaOwner,
          status: faq.published ? "PUBLISHED" : "DRAFT",
          displayOrder: faq.order,
          reviewedBy: "System Seed",
          reviewedAt: new Date("2026-12-22T00:00:00.000Z"),
        },
      },
      { upsert: true }
    );

    if (res.upsertedCount > 0) inserted += 1;
    else if (res.modifiedCount > 0) updated += 1;
  }

  const total = await CmsFaqItem.countDocuments({ status: "PUBLISHED" });
  console.log(`SEED_FAQS_DONE inserted=${inserted} updated=${updated} totalPublished=${total}`);
  await mongoose.disconnect();
}

seedFaqs().catch((err) => {
  console.error(err);
  process.exit(1);
});
