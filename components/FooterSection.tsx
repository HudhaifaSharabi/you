"use client";

import React, { useRef } from "react";
import {
  AppleLogo,
  ArrowUp,
  ArrowUpLeft,
  DownloadSimple,
  FacebookLogo,
  GooglePlayLogo,
  InstagramLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react";

const FOOTER_COLUMNS = [
  {
    title: "الأفراد",
    links: [
      { label: "باقات الإنترنت", href: "#" },
      { label: "شحن الرصيد", href: "#" },
      { label: "التجوال الدولي", href: "#" },
      { label: "العروض", href: "#" },
    ],
  },
  {
    title: "الأعمال",
    links: [
      { label: "حلول الشركات", href: "#" },
      { label: "تغطية 4G+ للأعمال", href: "#" },
      { label: "الربط الشبكي", href: "#" },
      { label: "شراكات الأعمال", href: "#" },
    ],
  },
  {
    title: "الدعم",
    links: [
      { label: "مراكز الخدمة", href: "#" },
      { label: "تغطية الشبكة", href: "#" },
      { label: "خدمة العملاء 111", href: "tel:111" },
      { label: "عن YOU", href: "#" },
    ],
  },
];

const SOCIAL_LINKS = [
  { name: "X", href: "#", icon: XLogo },
  { name: "Instagram", href: "#", icon: InstagramLogo },
  { name: "Facebook", href: "#", icon: FacebookLogo },
  { name: "LinkedIn", href: "#", icon: LinkedinLogo },
];

export default function FooterSection() {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      dir="rtl"
      className="relative w-full overflow-hidden bg-[#060606] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Calm Editorial Closing Statement ── */}
        <div className="py-20 md:py-28 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-white/10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight max-w-2xl">
            نبقيك أقرب،
            <br />
            <span className="text-[#FFCC00]">أينما كنت.</span>
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FFCC00] text-[#0A0A0A] px-7 py-4 font-black text-sm md:text-base transition-all duration-300 hover:bg-[#FFD93D]"
            >
              <span>تحميل تطبيق YOU</span>
              <DownloadSimple className="w-5 h-5" weight="bold" />
            </a>
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-bold text-sm md:text-base text-white/85 transition-colors duration-300 hover:border-white/40 hover:text-white"
            >
              <span>استكشف الباقات</span>
              <ArrowUpLeft
                className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                weight="bold"
              />
            </a>
          </div>
        </div>

        {/* ── Minimal Navigation Grid ── */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-white/10">
          {/* Brand & Store Links */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-2xl font-black tracking-tight text-white">
                YOU
              </div>
              <p className="text-sm text-white/50 mt-2 max-w-xs leading-relaxed font-medium">
                شركة YOU للاتصالات — التغطية الأوسع وتجربة الاتصال الأحدث في
                اليمن.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white/80 hover:border-[#FFCC00] hover:text-white transition-colors"
              >
                <AppleLogo className="w-4 h-4 text-[#FFCC00]" weight="fill" />
                <span>App Store</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white/80 hover:border-[#FFCC00] hover:text-white transition-colors"
              >
                <GooglePlayLogo
                  className="w-4 h-4 text-[#FFCC00]"
                  weight="duotone"
                />
                <span>Google Play</span>
              </a>
            </div>
          </div>

          {/* 3 Clean Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-4">
                <h3 className="text-sm font-black text-white">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-medium text-white/50 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Signature Minimal Wordmark + Back-to-Top ── */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleWordmarkMove}
          className="py-10 md:py-14 flex items-center justify-between gap-6 select-none"
        >
          <div className="relative flex-1 overflow-hidden">
            <div
              aria-hidden="true"
              className="footer-wordmark-outline text-[clamp(6rem,22vw,18rem)] font-black leading-[0.82] tracking-[-0.06em] uppercase"
            >
              YOU
            </div>
            <div
              aria-hidden="true"
              className="footer-wordmark-spotlight pointer-events-none absolute inset-0 text-[clamp(6rem,22vw,18rem)] font-black leading-[0.82] tracking-[-0.06em] uppercase text-[#FFCC00]"
            >
              YOU
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="العودة للأعلى"
            className="group shrink-0 w-14 h-14 md:w-18 md:h-18 rounded-full border border-white/15 flex items-center justify-center text-white/75 transition-all duration-300 hover:border-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#0A0A0A] cursor-pointer"
          >
            <ArrowUp
              className="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-0.5"
              weight="bold"
            />
          </button>
        </div>

        {/* ── Quiet Legal & Social Bar ── */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-medium">
          <div className="flex flex-wrap items-center gap-6">
            <span>© 2026 شركة YOU للاتصالات</span>
            <a href="#" className="hover:text-white transition-colors">
              الخصوصية
            </a>
            <a href="#" className="hover:text-white transition-colors">
              الشروط والأحكام
            </a>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="text-white/50 hover:text-[#FFCC00] transition-colors"
                >
                  <Icon className="w-5 h-5" weight="duotone" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
