import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MakeADifference from "@/components/MakeADifference";
import About from "@/components/About";
import FeaturedCampaigns from "@/components/FeaturedCampaigns";
import Volunteer from "@/components/Volunteer";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Navbar />
      <ScrollReveal>
        <Hero />
        <MakeADifference />
        <About />
        <FeaturedCampaigns />
        <Volunteer />
        <Footer />
      </ScrollReveal>
    </main>
  );
}
