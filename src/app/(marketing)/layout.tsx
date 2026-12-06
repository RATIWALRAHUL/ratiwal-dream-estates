import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/layout/FloatingWhatsAppButton";
import { ChatWidgetLazy } from "@/components/chat/ChatWidgetLazy";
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

  return (
    <div className="flex flex-col min-h-screen">
      <Header initialLocations={initialLocations} />
      <main id="main-content" className="flex-grow outline-none">
        {children}
      </main>
      <Footer initialLocations={initialLocations} />
      <FloatingWhatsAppButton />
      <ChatWidgetLazy />
    </div>
  );
}
