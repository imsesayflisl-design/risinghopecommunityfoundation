import Image from "next/image";
import { africaCountries } from "@/lib/maps";
import Button from "@/components/Button";
import { BRAND, HERO } from "@/lib/content";

const DOTS = [
  {
    className: "absolute rounded-full bg-dot-green w-2 h-2 animate-float",
    style: { left: "12%", top: "18%", animationDelay: "0s" },
  },
  {
    className: "absolute rounded-full bg-dot-blue w-3 h-3 animate-float",
    style: { left: "78%", top: "32%", animationDelay: "2s" },
  },
  {
    className: "absolute rounded-full bg-dot-red w-2 h-2 animate-float",
    style: { left: "62%", top: "68%", animationDelay: "4s" },
  },
  {
    className: "absolute rounded-full bg-dot-green w-2.5 h-2.5 animate-float",
    style: { left: "22%", top: "76%", animationDelay: "1s" },
  },
  {
    className: "absolute rounded-full bg-dot-red w-1.5 h-1.5 animate-float",
    style: { left: "88%", top: "12%", animationDelay: "3s" },
  },
  {
    className: "absolute rounded-full bg-dot-blue w-2 h-2 animate-float",
    style: { left: "42%", top: "84%", animationDelay: "5s" },
  },
] as const;

export default function Hero() {
  return (
    <section id="hero" className="relative px-6 pt-20 pb-32 lg:pt-32 lg:pb-40" aria-labelledby="hero-heading">
      <div className="absolute inset-0 bg-[url('/images/dotted-world.webp')] bg-[length:320px] opacity-20 pointer-events-none" />
      <div className="mx-auto max-w-7xl relative">
        <div className="grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="relative w-full aspect-[620/695] lg:max-w-[560px] rounded-[3rem_2rem_2rem_3rem] overflow-hidden shadow-2xl bg-brand-bg mx-auto">
              <svg width="0" height="0" aria-hidden="true">
                <mask
                  id="africa-mask"
                  maskUnits="userSpaceOnUse"
              
                >
                  
                </mask>
              </svg>
              <Image
                fill
            
                src="/images/hero-africa.webp"
                alt="A community in Sierra Leone supported by Rising Hope Community Foundation"
               
                priority
              />
              {DOTS.map((dot, index) => (
                <div
                  key={index}
                  className={dot.className}
                  style={dot.style}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="font-semibold text-brand-orange uppercase tracking-wider text-sm mb-6">
              {BRAND.motto}
            </p>
            <h1 id="hero-heading" className="font-heading text-[3.5rem] lg:text-[5.25rem] leading-[1.05] text-brand-navy mb-6">
              {HERO.headline}
            </h1>
            <p className="text-lg lg:text-xl leading-relaxed text-brand-navy/90 mb-10 max-w-xl">
              {HERO.body}
            </p>
            <Button variant="navy" href="#donate" size="lg">
              {HERO.button}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}