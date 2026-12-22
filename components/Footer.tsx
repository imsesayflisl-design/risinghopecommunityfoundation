"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { BRAND, FOOTER, NAV } from "@/lib/content";

const Social = [
  { name: "Facebook", href: BRAND.social.facebook, label: "F" },

] as const;

export default function Footer() {
  const [year, setYear] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      setYear(String(new Date().getFullYear()));
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <footer id="donate" className="bg-brand-navy text-white pt-24 pb-12 lg:pt-32 lg:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20 mb-20">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-[10px] font-bold text-white tracking-tighter">
                RH
              </div>
              <span className="font-heading font-bold text-white text-lg tracking-tight">
                Rising Hope Community Foundation
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              {FOOTER.description}
            </p>
            <p className="mt-4 text-brand-orange text-sm font-semibold" aria-label="Phone">
              {BRAND.contact.phone}
            </p>
          </div>
          <div>
            <h3 className="font-heading text-lg text-white mb-6">Quick links</h3>
            <ul className="space-y-3 text-sm text-white/70">
              {NAV.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-brand-orange transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-lg text-white mb-6">Follow us</h3>
            <div className="flex gap-4">
              {Social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-orange transition-colors"
                  aria-label={item.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {typeof item.label === "string" ? (
                    <span className="text-sm font-bold">{item.label}</span>
                  ) : (
                    item.label
                  )}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-heading text-lg text-white mb-6">Donate</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                Orange Money: <span className="text-brand-orange">{BRAND.donations.orangeMoney}</span>
              </li>
              <li>
                Afrimoney: <span className="text-brand-orange">{BRAND.donations.afrimoney}</span>
              </li>
              
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/60">
          <p>© {year ?? "[YEAR]"} Rising Hope Community Foundation. All rights reserved.</p>
          <p className="text-center md:text-auto">
            Help the Needy · Support Vulnerable Families
          </p>
        </div>
      </div>
    </footer>
  );
}