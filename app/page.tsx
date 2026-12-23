import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MakeADifference from "@/components/MakeADifference";
import About from "@/components/About";
import FeaturedCampaigns from "@/components/FeaturedCampaigns";
import Volunteer from "@/components/Volunteer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Navbar />
      <Hero />
      <MakeADifference />
      <About />
      <FeaturedCampaigns />
      <Volunteer />
      <Contact />
      <Footer />
    </main>
  );
}
