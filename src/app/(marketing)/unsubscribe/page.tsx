import type { Metadata } from "next";
import { verifyUnsubscribeToken } from "@/lib/newsletter";
import { NewsletterActionForm } from "@/components/forms/NewsletterActionForm";

// A private action page: not for search results.
export const metadata: Metadata = {
  title: "Unsubscribe from the newsletter",
  robots: { index: false, follow: false },
};

interface UnsubscribePageProps {
  searchParams: Promise<{ id?: string; t?: string }>;
}

export default async function UnsubscribePage({ searchParams }: UnsubscribePageProps) {
  const { id = "", t = "" } = await searchParams;
  const valid = /^[0-9a-fA-F]{24}$/.test(id) && verifyUnsubscribeToken(id, t);

  return (
    <section className="pt-28 sm:pt-32 md:pt-36 pb-20">
      <div className="mx-auto w-[calc(100%-32px)] max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="font-heading text-2xl sm:text-3xl text-[#031C2B] mb-3">Unsubscribe from the newsletter</h1>
        {valid ? (
          <NewsletterActionForm
            endpoint="/api/newsletter/unsubscribe"
            id={id}
            token={t}
            intro="Confirm that you no longer want to receive the Ratiwal Dream Estates property newsletter."
            button="Unsubscribe"
            busyLabel="Unsubscribing…"
          />
        ) : (
          <p role="alert" className="text-sm text-slate-700">
            This unsubscribe link is not valid or is incomplete. Use the link in the newsletter email, or contact us and
            we will remove your address.
          </p>
        )}
      </div>
    </section>
  );
}
