"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, BRAND } from "@/lib/content";

export function KineticNavbar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(CustomEase);
    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
        gsap.defaults({ ease: "main", duration: 0.7 });
      }
    } catch {
      gsap.defaults({ ease: "power2.out", duration: 0.7 });
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (!containerRef.current) return;

    const context = gsap.context(() => {
      const navWrap = containerRef.current!.querySelector(".nav-overlay-wrapper");
      const menu = containerRef.current!.querySelector(".menu-content");
      const overlay = containerRef.current!.querySelector(".overlay");
      const panels = containerRef.current!.querySelectorAll(".backdrop-layer");
      const links = containerRef.current!.querySelectorAll(".nav-link");
      const fadeTargets = containerRef.current!.querySelectorAll("[data-menu-fade]");
      const menuButton = containerRef.current!.querySelector(".nav-close-btn");
      const menuTexts = menuButton?.querySelectorAll("p");
      const menuIcon = menuButton?.querySelector(".menu-button-icon");
      const timeline = gsap.timeline();

      if (isMenuOpen) {
        navWrap?.setAttribute("data-nav", "open");
        timeline
          .set(navWrap, { display: "block" })
          .set(menu, { xPercent: 0 });

        if (menuTexts?.length) {
          timeline.fromTo(menuTexts, { yPercent: 0 }, { yPercent: -100, stagger: 0.08 });
        }
        if (menuIcon) {
          timeline.fromTo(menuIcon, { rotate: 0 }, { rotate: 315 }, "<");
        }

        timeline
          .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, "<")
          .fromTo(panels, { xPercent: 101 }, { xPercent: 0, stagger: 0.12, duration: 0.575 }, "<")
          .fromTo(links, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: 0.05 }, "<+=0.35");

        if (fadeTargets.length) {
          timeline.fromTo(fadeTargets, { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, stagger: 0.04, clearProps: "all" }, "<+=0.2");
        }
      } else {
        navWrap?.setAttribute("data-nav", "closed");
        timeline
          .to(overlay, { autoAlpha: 0 })
          .to(menu, { xPercent: 120 }, "<");

        if (menuTexts?.length) {
          timeline.to(menuTexts, { yPercent: 0 }, "<");
        }
        if (menuIcon) {
          timeline.to(menuIcon, { rotate: 0 }, "<");
        }

        timeline
          .set(navWrap, { display: "none" });
      }
    }, containerRef);

    return () => {
      context.revert();
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div ref={containerRef} className="kinetic-navbar">
      <nav className="kinetic-header" aria-label="Main navigation">
        <Link href="/" className="kinetic-brand" aria-label="Rising Hope Community Foundation home">
          <Image
            src="/images/Horizontal logo@1x-Photoroom.png"
            alt="Rising Hope Community Foundation"
            width={260}
            height={72}
            priority
          />
        </Link>

        <div className="hidden items-center gap-7 text-sm font-semibold lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-brand-navy transition-colors hover:text-brand-orange"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="nav-close-btn lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span className="menu-button-text">
            <p>Menu</p>
            <p>Close</p>
          </span>
          <span className="icon-wrap">
            <svg viewBox="0 0 16 16" fill="none" className="menu-button-icon" aria-hidden="true">
              <path d="M7.333 16V0h1.334v16H7.333ZM16 8.667H0V7.333h16v1.334Z" fill="currentColor" />
              <path d="M6 7.333h1.333V6A1.333 1.333 0 0 1 6 7.333Zm4 0H8.667V6A1.333 1.333 0 0 0 10 7.333ZM6 8.667h1.333V10A1.333 1.333 0 0 1 6 8.667Zm4 0H8.667V10A1.333 1.333 0 0 0 10 8.667Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      </nav>

      <div className="nav-overlay-wrapper" data-nav="closed">
        <button type="button" className="overlay" aria-label="Close menu" onClick={closeMenu} />
        <nav className="menu-content" aria-label="Fullscreen navigation">
          <div className="menu-bg">
            <div className="backdrop-layer first" />
            <div className="backdrop-layer second" />
            <div className="backdrop-layer" />
            <div className="ambient-background-shapes" aria-hidden="true">
              <svg className="bg-shape bg-shape-1" viewBox="0 0 400 400">
                <circle className="shape-element" cx="80" cy="120" r="40" fill="rgba(245,160,29,.18)" />
                <circle className="shape-element" cx="300" cy="80" r="60" fill="rgba(20,34,74,.18)" />
                <circle className="shape-element" cx="200" cy="300" r="80" fill="rgba(118,169,61,.14)" />
              </svg>
              <svg className="bg-shape bg-shape-2" viewBox="0 0 400 400">
                <path className="shape-element" d="M0 200 Q100 100 200 200T400 200" stroke="rgba(245,160,29,.22)" strokeWidth="60" fill="none" />
              </svg>
              <svg className="bg-shape bg-shape-3" viewBox="0 0 400 400">
                {[50, 150, 250, 350].map((x) => (
                  <circle className="shape-element" key={x} cx={x} cy="50" r="8" fill="rgba(245,160,29,.28)" />
                ))}
              </svg>
              <svg className="bg-shape bg-shape-4" viewBox="0 0 400 400">
                <path className="shape-element" d="M100 100Q150 50 200 100Q250 150 200 200Q150 250 100 200Q50 150 100 100Z" fill="rgba(245,160,29,.14)" />
              </svg>
              <svg className="bg-shape bg-shape-5" viewBox="0 0 400 400">
                <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke="rgba(245,160,29,.18)" strokeWidth="30" />
              </svg>
            </div>
          </div>

          <div className="menu-content-wrapper">
            <ul className="menu-list">
              {NAV.map((item, index) => (
                <li key={item.name} className="menu-list-item" data-shape={index + 1}>
                  <Link href={item.href} className="nav-link" onClick={closeMenu}>
                    <p className="nav-link-text" data-menu-fade>{item.name}</p>
                    <span className="nav-link-hover-bg" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="menu-donate" href="/#donate" onClick={closeMenu}>Donate Now</Link>
            <a className="menu-phone" href={`tel:${BRAND.contact.phone}`} onClick={closeMenu}>{BRAND.contact.phone}</a>
          </div>
        </nav>
      </div>
    </div>
  );
}
