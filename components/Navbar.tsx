"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Button from "@/components/Button";
import { BRAND, NAV } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setOpen((o) => !o);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-white/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Rising Hope Community Foundation home"
          >
            <Image
              src="/images/Horizontal logo@1x-Photoroom.png"
              alt="Rising Hope Community Foundation"
              width={260}
              height={72}
              className="h-11 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[260px]"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-[13px] font-semibold">
            {NAV.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-brand-navy/90 hover:text-brand-orange transition-colors"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${BRAND.contact.phone}`}
              className="hidden sm:inline-block text-sm text-brand-navy/90 hover:text-brand-orange transition-colors"
              aria-label={`Call ${BRAND.contact.phone}`}
            >
              {BRAND.contact.phone}
            </a>
            <div className="hidden md:block">
              <Button variant="orange" href="#donate" size="md">
                Donate Now
              </Button>
            </div>
            <button
              type="button"
              className="lg:hidden p-2.5 text-brand-navy"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={toggleMenu}
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-50 bg-brand-navy/97 backdrop-blur-md transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "opacity-0"} ${open ? "" : "pointer-events-none"}`}
      >
        <div className="absolute left-6 top-5 flex items-center">
          <Image
            src="/images/logo-icon.png"
            alt="Rising Hope Community Foundation"
            width={52}
            height={52}
            className="h-12 w-12 object-contain"
          />
        </div>
        <div className="absolute right-6 top-6">
          <button
            type="button"
            className="p-2 text-white"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="mx-auto flex h-full max-w-md flex-col gap-5 px-6 pb-8 pt-24 text-center">
          {NAV.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-heading text-xl text-white hover:text-brand-orange transition-colors"
              onClick={closeMenu}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${BRAND.contact.phone}`}
            className="mt-3 font-heading text-xl text-brand-orange"
            onClick={closeMenu}
          >
            {BRAND.contact.phone}
          </a>
          <Button variant="orange" href="#donate" className="mt-2 w-full" onClick={closeMenu}>
            Donate Now
          </Button>
        </div>
      </div>
    </nav>
  );
}