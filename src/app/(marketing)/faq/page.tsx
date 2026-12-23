import { getMetadata } from "@/lib/seo";
import { getPublishedFaqs } from "@/lib/data/faqs";
import { FaqDirectory } from "@/components/faq/FaqDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";

export const revalidate = 120;

export const metadata = getMetadata({
  title: "Plot Buying FAQs: JDA, RERA, 90-A | Ratiwal Dream Estates",
  absoluteTitle: true,
  description:
    "Answers on buying plots in Jaipur, Ajmer and Dholera: JDA approval, RERA, 90-A conversion, charges, site visits and documents.",
  keywords: [
    "plots in Jaipur",
    "JDA approved plots in Jaipur",
    "RERA approved plots Rajasthan",
    "90A land conversion",
    "JDA patta",
    "plots in Ajmer",
    "Dholera plots",
    "JDA new scheme 2026",
  ],
  slug: "/faq",
});

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  // Only one page carries FAQPage JSON-LD for each question:
  // Homepage (/) keeps the 6 home FAQs and the JDA article carries its 3 JDA scheme FAQs,
  // so /faq emits FAQPage JSON-LD exclusively for schemaOwner === "faq" items.
  const faqSchemaItems = faqs.filter((item) => item.schemaOwner === "faq");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "FAQs",
            item: `${siteConfig.url}/faq`,
          },
        ],
      },
      ...(faqSchemaItems.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${siteConfig.url}/faq#faq`,
              mainEntity: faqSchemaItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <FaqDirectory faqs={faqs} />
    </>
  );
}
