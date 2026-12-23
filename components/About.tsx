import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import Button from "@/components/Button";
import { ABOUT } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="overflow-hidden px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 lg:gap-16 items-start">
          <div className="order-2 lg:order-1 relative">
            <div className="relative h-[560px] w-full rounded-[3rem_2rem_2rem_3rem] overflow-hidden shadow-2xl">
              <Image
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                src="/images/about-main.webp"
                alt="Rising Hope Community Foundation team working with families"
                className="object-cover"
                priority
              />
              <div className="absolute -right-10 bottom-20 w-48 h-48 rounded-full border-8 border-brand-bg shadow-lg overflow-hidden">
                <Image
                  fill
                  sizes="192px"
                  src="/images/about-woman.webp"
                  alt="A woman in the community supported by Rising Hope"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute left-10 bottom-10 w-36 h-36 rounded-full border-8 border-brand-bg shadow-lg overflow-hidden">
                <Image
                  fill
                  sizes="144px"
                  src="/images/about-market.webp"
                  alt="Local market scene in the community"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle title={ABOUT.title} />
            <p className="leading-relaxed text-brand-navy/90 mb-8">{ABOUT.body}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" href="#about-detail">
                {ABOUT.learnMore}
              </Button>
              <Button variant="orange" href="#video">
                {ABOUT.watchVideo}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}