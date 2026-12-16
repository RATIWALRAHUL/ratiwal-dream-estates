import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/layout/FloatingWhatsAppButton";
import { ChatWidgetLazy } from "@/components/chat/ChatWidgetLazy";
import { LeadModalLazy } from "@/components/lead/LeadModalLazy";
import { CookieConsentBar } from "@/components/consent/CookieConsentBar";
import type { LeadModalProject } from "@/components/lead/LeadModal";
import { leadModalConfig } from "@/config/lead-modal";
import { getPropertyBySlug } from "@/lib/data/properties";
import { getAllLocations } from "@/lib/data/locations";
import type { PublicLocation } from "@/lib/hooks/useLocations";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locations = await getAllLocations().catch(() => []);
  const initialLocations: PublicLocation[] = locations.map((loc) => ({
    id: loc.id,
    name: loc.name,
    slug: loc.slug,
    city: loc.name,
    state: loc.state,
    region: loc.region,
  }));

  // The sign-up modal presents one project; its details come from the database, never from the component.
  const property = await getPropertyBySlug(leadModalConfig.projectSlug).catch(() => undefined);
  const leadProject: LeadModalProject | null = property
    ? {
        id: property.id,
        slug: property.slug,
        name: property.name,
        city: property.city,
        place: [property.location, property.city, property.state].filter(Boolean).join(", "),
        imageUrl: property.images[0],
        imageAlt: property.imageAlts?.[0] || undefined,
      }
    : null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header initialLocations={initialLocations} />
      <main id="main-content" className="flex-grow outline-none">
        {children}
      </main>
      <Footer initialLocations={initialLocations} />
      <FloatingWhatsAppButton />
      <ChatWidgetLazy />
      <LeadModalLazy project={leadProject} />
      <CookieConsentBar />
    </div>
  );
}
