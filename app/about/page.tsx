import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MakeADifference from "@/components/MakeADifference";
import About from "@/components/About";

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <Navbar />
      <header className="bg-brand-navy px-6 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">Rising Hope</p>
          <h1 className="font-heading text-5xl lg:text-6xl">About us</h1>
        </div>
      </header>
      <MakeADifference />
      <About />
      <Footer />
    </main>
  );
}
