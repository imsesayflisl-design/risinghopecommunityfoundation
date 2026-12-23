import Image from "next/image";
import Button from "@/components/Button";
import { BRAND, HERO } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-y-0 right-0 -z-10 w-[58%] opacity-25 bg-[url('/images/dotted-africa.webp')] bg-contain bg-center bg-no-repeat"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:min-h-[560px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <div className="relative z-10 max-w-xl lg:pb-4">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
            {BRAND.motto}
          </p>
          <h1
            id="hero-heading"
            className="mb-6 max-w-[620px] break-words font-heading text-[2.65rem] leading-[1.02] text-brand-navy sm:text-[4.25rem] lg:text-[5.35rem]"
          >
            {HERO.headline}
          </h1>
          <p className="mb-8 max-w-[570px] text-base leading-7 text-brand-navy/75 sm:text-lg">
            {HERO.body}
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Button variant="navy" href="#donate" size="lg">
              {HERO.button}
            </Button>
            <a
              href="#about"
              className="text-sm font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-8"
            >
              Discover more
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-[610px] sm:h-[500px] lg:h-[560px]">
          <div className="absolute inset-x-[8%] bottom-0 top-[3%] overflow-hidden">
            <Image
              fill
              src="/images/hero-africa.webp"
              alt="Children supported by Rising Hope Community Foundation"
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-contain object-bottom"
              priority
            />
          </div>

          <div className="absolute right-0 top-[68%] flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-brand-navy shadow-[0_14px_35px_rgba(20,34,74,0.14)] sm:h-32 sm:w-32">
            <span className="font-heading text-4xl leading-none">105</span>
            <span className="mt-2 max-w-20 text-center text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] text-brand-navy/70">
              lives supported
            </span>
          </div>

          <div className="absolute bottom-[8%] left-[2%] h-3 w-20 -rotate-6 bg-brand-orange/90" aria-hidden="true" />
          <div className="absolute right-[5%] top-[12%] h-3 w-16 rotate-6 bg-[#76a93d]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}