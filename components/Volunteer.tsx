import Image from "next/image";
import { VOLUNTEER } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion";

const MEDIA = [
  { id: 1, title: "Food Relief", imageUrl: "/images/food.jpeg" },
  { id: 2, title: "Skills Training", imageUrl: "/images/campaign-skills.webp" },
  { id: 3, title: "Mobility Support", imageUrl: "/images/campaign-mobility.webp" },
  { id: 4, title: "Community Support", imageUrl: "/images/about-main.webp" },
  { id: 5, title: "Our Story", videoUrl: "/images/vedio.mp4" },
] as const;

export default function Volunteer() {
  return (
    <section id="volunteer" className="overflow-hidden px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title={VOLUNTEER.title} description={VOLUNTEER.description} />
        <div className="mx-auto mb-16 max-w-md lg:mb-24">
          {VOLUNTEER.counters.map((counter) => (
            <div
              key={counter.label}
              className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-white/60 bg-white px-6 py-8 text-center shadow-sm sm:min-h-48"
            >
              <Image
                src="/images/zala-petrol-logo.png"
                alt="ZALA Petrol Station"
                width={150}
                height={150}
                className="h-24 w-24 object-contain sm:h-28 sm:w-28"
              />
              <p className="mt-4 font-heading text-2xl leading-tight text-brand-navy sm:text-3xl">
                {counter.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand-orange">
                {counter.label}
              </p>
            </div>
          ))}
        </div>
        <div className="relative mx-auto max-w-[1100px]">
          <InteractiveImageAccordion items={[...MEDIA]} />
        </div>
      </div>
    </section>
  );
}