import type { Metadata } from "next";
import { NewsletterActionForm } from "@/components/forms/NewsletterActionForm";

// A private action page: not for search results.
export const metadata: Metadata = {
  title: "Confirm your newsletter subscription",
  robots: { index: false, follow: false },
};

interface ConfirmPageProps {
  searchParams: Promise<{ id?: string; t?: string }>;
}

export default async function ConfirmNewsletterPage({ searchParams }: ConfirmPageProps) {
  const { id = "", t = "" } = await searchParams;
  const wellFormed = /^[0-9a-fA-F]{24}$/.test(id) && t.length >= 20 && t.length <= 100;

  return (
    <section className="pt-28 sm:pt-32 md:pt-36 pb-20">
      <div className="mx-auto w-[calc(100%-32px)] max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="font-heading text-2xl sm:text-3xl text-[#031C2B] mb-3">Confirm your subscription</h1>
        {wellFormed ? (
          <NewsletterActionForm
            endpoint="/api/newsletter/confirm"
            id={id}
            token={t}
            intro="Confirm that you want to receive the Ratiwal Dream Estates property newsletter by email. You can unsubscribe at any time."
            button="Confirm my subscription"
            busyLabel="Confirming…"
          />
        ) : (
          <p role="alert" className="text-sm text-slate-700">
            This confirmation link is incomplete. Use the link in the email we sent you, or sign up again from the footer of our website.
          </p>
        )}
      </div>
    </section>
  );
}
