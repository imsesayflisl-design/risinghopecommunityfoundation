"use client";

import { useState } from "react";
import Link from "next/link";

import Button from "@/components/Button";
import { BRAND, NAV } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((o) => !o);
  const closeMenu = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-white/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link
            href="#"
            className="flex items-center gap-2.5"
            aria-label="Rising Hope Community Foundation home"
          >
            <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center text-[11px] font-bold text-white tracking-tighter">
              RH
            </div>
            <span className="font-heading font-bold text-brand-navy text-lg tracking-tight">
              Rising Hope Community Foundation
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            {NAV.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-brand-navy/90 hover:text-brand-orange transition-colors"
                aria-current={item.name === "Home" ? "page" : undefined}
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
            <Button variant="orange" href="#donate" size="md">
              Donate Now
            </Button>
            <button
              type="button"
              className="lg:hidden p-2.5 text-brand-navy"
              aria-label={open ? "Close menu" : "Open menu"}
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
        className={`fixed inset-0 z-50 bg-brand-navy/97 backdrop-blur-md transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"} ${open ? "" : "pointer-events-none"}`}
      >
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
        <div className="flex flex-col gap-6 py-24 px-6 md:px-12 text-center lg:text-left">
          {NAV.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-heading text-xl text-white hover:text-brand-orange transition-colors"
              onClick={closeMenu}
              aria-current={item.name === "Home" ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${BRAND.contact.phone}`}
            className="font-heading text-xl text-brand-orange"
            onClick={closeMenu}
          >
            {BRAND.contact.phone}
          </a>
          <Button variant="orange" className="mt-4 w-full lg:w-auto" onClick={closeMenu}>
            Donate Now
          </Button>
        </div>
      </div>
    </nav>
  );
}