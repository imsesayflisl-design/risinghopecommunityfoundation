"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const originalText = new Map<Element, string>();
    const context = gsap.context(() => {
      const sections = containerRef.current!.querySelectorAll("section");

      sections.forEach((section) => {
        const headings = section.querySelectorAll("h1, h2");
        const copy = section.querySelectorAll("p");
        const cards = section.querySelectorAll("article");

        const splitWords = (elements: NodeListOf<Element>) => {
          elements.forEach((element) => {
            if (element.children.length > 0) return;

            const words = element.textContent?.trim().split(/\s+/).filter(Boolean) ?? [];
            if (!words.length) return;

            originalText.set(element, element.innerHTML);
            element.innerHTML = words
              .map((word) => `<span class="scroll-word">${word}</span>`)
              .join(" ");
          });
        };

        splitWords(headings);
        splitWords(copy);

        if (headings.length) {
          gsap.from(headings, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          });

          gsap.from(section.querySelectorAll("h1 .scroll-word, h2 .scroll-word"), {
            yPercent: 120,
            opacity: 0,
            filter: "blur(8px)",
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.025,
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          });
        }

        if (copy.length) {
          gsap.from(section.querySelectorAll("p .scroll-word"), {
            y: 14,
            opacity: 0,
            filter: "blur(4px)",
            duration: 0.55,
            ease: "power2.out",
            stagger: 0.012,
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

    return () => {
      context.revert();
      originalText.forEach((html, element) => {
        element.innerHTML = html;
      });
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
