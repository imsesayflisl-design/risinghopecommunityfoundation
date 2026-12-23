"use client";

import Image from "next/image";
import { useState } from "react";

export type AccordionMedia = {
  id: number;
  title: string;
  imageUrl?: string;
  videoUrl?: string;
};

export function InteractiveImageAccordion({ items }: { items: AccordionMedia[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex h-[360px] w-full gap-2 overflow-hidden sm:h-[460px] sm:gap-3">
      {items.map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            type="button"
            key={item.id}
            className={`relative min-w-0 cursor-pointer overflow-hidden rounded-2xl border-0 bg-brand-navy p-0 text-left shadow-xl transition-[flex] duration-700 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
              isActive ? "flex-[5]" : "flex-[1]"
            }`}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            aria-label={item.title}
            aria-expanded={isActive}
          >
            {item.videoUrl ? (
              <video
                src={item.videoUrl}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                loop
                autoPlay={isActive}
                playsInline
                preload="metadata"
              />
            ) : (
              <Image
                fill
                src={item.imageUrl ?? "/images/about-main.webp"}
                alt=""
                sizes="(max-width: 640px) 70vw, 220px"
                className="object-cover"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent" />
            <span
              className={`absolute z-10 text-white transition-all duration-300 ${
                isActive
                  ? "bottom-5 left-5 right-5 text-lg font-semibold sm:text-xl"
                  : "bottom-5 left-1/2 w-[240px] -translate-x-1/2 rotate-[-90deg] text-sm font-semibold whitespace-nowrap"
              }`}
            >
              {item.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
