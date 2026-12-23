import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeaturedCampaigns from "@/components/FeaturedCampaigns";

export default function CampaignsPage() {
  return (
    <main id="main-content" className="flex-1">
      <Navbar />
      <header className="bg-brand-navy px-6 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">Our work</p>
          <h1 className="font-heading text-5xl lg:text-6xl">Campaigns</h1>
        </div>
      </header>
      <FeaturedCampaigns />
      <Footer />
    </main>
  );
}
