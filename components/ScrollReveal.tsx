"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const sections = containerRef.current!.querySelectorAll("section");

      sections.forEach((section) => {
        const headings = section.querySelectorAll("h1, h2");
        const copy = section.querySelectorAll("p, dl");
        const cards = section.querySelectorAll("article");

        if (headings.length) {
          gsap.from(headings, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          });
        }

        if (copy.length) {
          gsap.from(copy, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            stagger: 0.04,
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          });
        }

        if (cards.length) {
          gsap.from(cards, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: cards[0], start: "top 86%", once: true },
          });
        }
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => context.revert();
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
