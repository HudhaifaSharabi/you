"use client";

import React, { useRef, useState } from "react";
import {
  ArrowUpLeft,
  ArrowUp,
  AppleLogo,
  GooglePlayLogo,
  Broadcast,
  Check,
  Copy,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkle,
  WhatsappLogo,
  XLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";

const FOOTER_COLUMNS = [
  {
    title: "الأفراد",
    links: [
      { label: "باقات الإنترنت 4G+", href: "#" },
      { label: "باقات المكالمات والرسائل", href: "#" },
      { label: "شحن وتحويل الرصيد", href: "#" },
      { label: "التجوال الدولي", href: "#" },
      { label: "شرائح eSIM الرقمية", href: "#" },
    ],
  },
  {
    title: "الأعمال",
    links: [
      { label: "حلول المؤسسات والشركات", href: "#" },
      { label: "فرق التنفيذ عن بُعد", href: "#" },
      { label: "الربط الشبكي الآمن", href: "#" },
      { label: "رسائل الأعمال SMS", href: "#" },
      { label: "البنية التحتية التشغيلية", href: "#" },
    ],
  },
  {
    title: "الدعم والمساعدة",
    links: [
      { label: "خريطة تغطية الشبكة", href: "#" },
      { label: "مراكز الخدمة والوكلاء", href: "#" },
      { label: "الأسئلة الشائعة", href: "#" },
      { label: "خدمة العملاء 24/7", href: "#" },
      { label: "تتبع الطلبات والشكاوى", href: "#" },
    ],
  },
  {
    title: "عن YOU",
    links: [
      { label: "قصتنا منذ 25+ عامًا", href: "#" },
      { label: "المسؤولية المجتمعية", href: "#" },
      { label: "الفرص الوظيفية", href: "#" },
      { label: "المركز الإعلامي", href: "#" },
      { label: "تواصل معنا", href: "#" },
    ],
  },
];

const QUICK_CODES = [
  { code: "*111#", label: "استعلام الرصيد" },
  { code: "*121#", label: "باقات الإنترنت" },
  { code: "111", label: "خدمة العملاء" },
];

const SOCIAL_LINKS = [
  { name: "X", href: "#", icon: XLogo },
  { name: "Instagram", href: "#", icon: InstagramLogo },
  { name: "Facebook", href: "#", icon: FacebookLogo },
  { name: "LinkedIn", href: "#", icon: LinkedinLogo },
  { name: "YouTube", href: "#", icon: YoutubeLogo },
  { name: "WhatsApp", href: "#", icon: WhatsappLogo },
];

export default function FooterSection() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 1800);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      dir="rtl"
      className="relative w-full overflow-hidden bg-[#060606] text-white border-t border-white/10"
    >
      {/* Top Luminous Solar Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFCC00]/80 to-transparent"
      />

      {/* Ambient Radial Solar Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[72rem] h-[26rem] rounded-full bg-[#FFCC00]/[0.09] blur-[130px]"
      />

      {/* Subtle Architectural Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 footer-dot-grid opacity-60"
      />

      {/* ── Band 1: Monumental Editorial CTA & Live Network Status ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          {/* Live Network Status Pill */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFCC00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FFCC00]" />
            </span>
            <Broadcast className="w-4 h-4 text-[#FFCC00]" weight="duotone" />
            <span className="text-xs md:text-sm font-bold text-white/85">
              الشبكة تعمل بكفاءة 99.98%
            </span>
            <span className="text-white/25">•</span>
            <span className="text-xs font-semibold text-[#FFCC00]">
              تغطية 4G+ اليمن
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-white/40 font-semibold">
            <Sparkle className="w-3.5 h-3.5 text-[#FFCC00]" weight="fill" />
            <span>YOU TELECOM — YEMEN</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Editorial Headline */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-[4rem] font-black leading-[1.12] tracking-tight text-white">
              مستقبل الاتصال
              <br />
              يشرق مع{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FFCC00] via-[#FFF4B8] to-[#FFCC00] bg-[length:200%_auto] animate-[solarGradient_4s_linear_infinite]">
                شمس YOU
              </span>
            </h2>
            <p className="text-base md:text-lg text-white/60 max-w-xl leading-relaxed font-medium">
              أكثر من 25 عامًا من الثقة و7 ملايين مشترك في عموم اليمن. اختبر
              سرعة 4G+ الحقيقية وحلول الأعمال المصممة لاستمرارية لا تتوقف.
            </p>
          </div>

          {/* Sculptural Action Deck + USSD Quick-Copy */}
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl p-6 md:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] space-y-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  className="group relative flex-1 inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#FFCC00] text-[#0A0A0A] px-6 py-4 font-black text-sm md:text-base transition-all duration-300 hover:bg-[#FFD93D] hover:shadow-[0_0_35px_rgba(255,204,0,0.35)]"
                >
                  <span>استكشف الباقات</span>
                  <ArrowUpLeft
                    className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                    weight="bold"
                  />
                </a>
                <a
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-4 font-bold text-sm text-white/90 transition-all duration-300 hover:border-[#FFCC00]/60 hover:bg-white/[0.08] hover:text-white"
                >
                  <span>قطاع الأعمال</span>
                </a>
              </div>

              {/* Interactive Quick USSD Codes */}
              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs text-white/45 font-bold">
                  <span>أكواد الخدمة السريعة</span>
                  <span>اضغط للنسخ</span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {QUICK_CODES.map((item) => {
                    const isCopied = copiedCode === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleCopyCode(item.code)}
                        className={`group flex flex-col items-start gap-1 rounded-2xl border px-3.5 py-3 text-right transition-all duration-300 cursor-pointer ${
                          isCopied
                            ? "border-[#FFCC00] bg-[#FFCC00]/15"
                            : "border-white/10 bg-black/40 hover:border-[#FFCC00]/50 hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="w-full flex items-center justify-between gap-1">
                          <span
                            dir="ltr"
                            className="font-mono text-sm font-black text-[#FFCC00]"
                          >
                            {item.code}
                          </span>
                          {isCopied ? (
                            <Check
                              className="w-3.5 h-3.5 text-[#FFCC00]"
                              weight="bold"
                            />
                          ) : (
                            <Copy
                              className="w-3.5 h-3.5 text-white/35 group-hover:text-white/80 transition-colors"
                              weight="duotone"
                            />
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-white/65 truncate w-full">
                          {isCopied ? "تم النسخ ✓" : item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Band 2: Architectural Navigation & App Ecosystem Grid ── */}
      <div className="relative z-10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand, Newsletter & App Downloads */}
            <div className="lg:col-span-4 space-y-7">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFCC00] text-[#0A0A0A] flex items-center justify-center font-black text-2xl tracking-tighter shadow-[0_0_30px_rgba(255,204,0,0.25)]">
                  YOU
                </div>
                <div>
                  <div className="text-xl font-black text-white leading-none">
                    شركة YOU للاتصالات
                  </div>
                  <div className="text-xs font-bold text-[#FFCC00] mt-1.5 tracking-wide">
                    نبقيك أقرب — اليمن
                  </div>
                </div>
              </div>

              <p className="text-sm text-white/55 leading-relaxed font-medium">
                أدِر خطك، اشحن رصيدك، وفعّل أحدث باقات 4G+ بلمسة واحدة من خلال
                تطبيق YOU الرقمي المتكامل.
              </p>

              {/* App Store Badges */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#"
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-[#FFCC00]/60 hover:bg-white/[0.07]"
                >
                  <AppleLogo
                    className="w-7 h-7 text-white group-hover:text-[#FFCC00] transition-colors shrink-0"
                    weight="fill"
                  />
                  <div className="text-right leading-tight">
                    <div className="text-[10px] text-white/45 font-bold">
                      حمّله من
                    </div>
                    <div className="text-xs font-black text-white">
                      App Store
                    </div>
                  </div>
                </a>

                <a
                  href="#"
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-[#FFCC00]/60 hover:bg-white/[0.07]"
                >
                  <GooglePlayLogo
                    className="w-7 h-7 text-white group-hover:text-[#FFCC00] transition-colors shrink-0"
                    weight="duotone"
                  />
                  <div className="text-right leading-tight">
                    <div className="text-[10px] text-white/45 font-bold">
                      متوفر على
                    </div>
                    <div className="text-xs font-black text-white">
                      Google Play
                    </div>
                  </div>
                </a>
              </div>

              {/* Interactive Offers Newsletter */}
              <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1">
                <label
                  htmlFor="you-newsletter"
                  className="block text-xs font-bold text-white/70"
                >
                  اشترك لتصلك أحدث عروض وباقات YOU
                </label>
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 p-1.5 focus-within:border-[#FFCC00]/70 transition-colors">
                  <input
                    id="you-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="بريدك الإلكتروني..."
                    className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFCC00] text-[#0A0A0A] px-5 py-2.5 text-xs font-black hover:bg-[#FFD93D] transition-colors cursor-pointer shrink-0"
                  >
                    {subscribed ? (
                      <>
                        <Check className="w-4 h-4" weight="bold" />
                        <span>تم الاشتراك</span>
                      </>
                    ) : (
                      <span>اشترك</span>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* 4 Navigation Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pr-6">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="space-y-5">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00]" />
                    <span>{col.title}</span>
                  </h3>
                  <ul className="space-y-3.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/55 transition-all duration-300 hover:text-white"
                        >
                          <span className="transition-transform duration-300 group-hover:-translate-x-1">
                            {link.label}
                          </span>
                          <ArrowUpLeft
                            className="w-3.5 h-3.5 text-[#FFCC00] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                            weight="bold"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Band 3: Monumental Awwwards Signature Wordmark with Interactive Spotlight ── */}
      <div
        ref={wordmarkRef}
        onMouseMove={handleWordmarkMove}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-8 select-none"
      >
        <div className="relative flex items-center justify-between gap-6">
          {/* Giant Layered Typography */}
          <div className="relative flex-1 overflow-hidden py-2">
            {/* Base Outlined Architectural Text */}
            <div
              aria-hidden="true"
              className="footer-wordmark-outline text-[clamp(6.5rem,23vw,19rem)] font-black leading-[0.82] tracking-[-0.06em] uppercase"
            >
              YOU
            </div>

            {/* Interactive Mouse-Tracked Solar Spotlight Reveal */}
            <div
              aria-hidden="true"
              className="footer-wordmark-spotlight pointer-events-none absolute inset-0 py-2 text-[clamp(6.5rem,23vw,19rem)] font-black leading-[0.82] tracking-[-0.06em] uppercase text-transparent bg-clip-text bg-gradient-to-l from-[#FFCC00] via-[#FFF6C2] to-[#FFAE00]"
            >
              YOU
            </div>
          </div>

          {/* Sculptural Back-to-Top Magnetic Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="العودة للأعلى"
            className="group relative shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md flex flex-col items-center justify-center gap-1 transition-all duration-500 hover:border-[#FFCC00] hover:bg-[#FFCC00] hover:shadow-[0_0_50px_rgba(255,204,0,0.4)] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#FFCC00]/30 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:rotate-90"
            />
            <ArrowUp
              className="w-6 h-6 md:w-8 md:h-8 text-[#FFCC00] transition-all duration-300 group-hover:text-[#0A0A0A] group-hover:-translate-y-1"
              weight="bold"
            />
            <span className="hidden md:block text-[10px] font-black text-white/55 group-hover:text-[#0A0A0A] transition-colors">
              للأعلى
            </span>
          </button>
        </div>
      </div>

      {/* ── Band 4: Contact Chips, Socials & Editorial Legal Bar ── */}
      <div className="relative z-10 border-t border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-7 flex flex-col gap-6">
          {/* Contact & Social Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs md:text-sm text-white/60 font-semibold">
              <a
                href="tel:111"
                className="inline-flex items-center gap-2 hover:text-[#FFCC00] transition-colors"
              >
                <PhoneCall
                  className="w-4 h-4 text-[#FFCC00]"
                  weight="duotone"
                />
                <span>111 (مجانًا من شبكة YOU)</span>
              </a>
              <a
                href="mailto:care@you.com.ye"
                className="inline-flex items-center gap-2 hover:text-[#FFCC00] transition-colors"
              >
                <EnvelopeSimple
                  className="w-4 h-4 text-[#FFCC00]"
                  weight="duotone"
                />
                <span dir="ltr">care@you.com.ye</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFCC00]" weight="duotone" />
                <span>الجمهورية اليمنية</span>
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="group w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/70 transition-all duration-300 hover:border-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#0A0A0A] hover:-translate-y-0.5"
                  >
                    <Icon className="w-4.5 h-4.5" weight="duotone" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Legal & Trust Strip */}
          <div className="pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="w-4 h-4 text-[#FFCC00]/80 shrink-0"
                weight="duotone"
              />
              <span>© 2026 شركة YOU للاتصالات. جميع الحقوق محفوظة.</span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a href="#" className="hover:text-white transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="hover:text-white transition-colors">
                الشروط والأحكام
              </a>
              <a href="#" className="hover:text-white transition-colors">
                أمن المعلومات
              </a>
              <a href="#" className="hover:text-white transition-colors">
                خريطة الموقع
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
