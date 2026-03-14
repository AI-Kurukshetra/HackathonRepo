import { MarketplaceBrowser } from "@/components/marketing/marketplace-browser";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8f5ee_0%,#ffffff_24%,#f4f7ff_100%)] text-slate-950">
      <SiteHeader />

      <section className="px-4 py-10 md:px-8 md:py-12">
        <div className="mx-auto max-w-7xl">
          <MarketplaceBrowser />
        </div>
      </section>

      <SiteFooter
        headline="You can reach thousands of clients by delivering your solution through the Nimbus Marketplace."
        ctaLabel="Become a partner"
      />
    </main>
  );
}
