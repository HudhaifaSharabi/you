"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpLeft,
  Broadcast,
  CellTower,
  CheckCircle,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  HardDrives,
  Lightning,
  LockKey,
  Pulse,
  ShieldCheck,
  Sparkle,
  Waveform,
} from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger);

interface Pillar {
  id: string;
  index: string;
  title: string;
  enSubtitle: string;
  desc: string;
  metricValue: string;
  metricLabel: string;
  badge: string;
  secondaryTag: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string; weight?: "duotone" | "bold" | "fill" | "regular" }>;
  hubFocus: string;
  latency: string;
  throughput: string;
}

const PILLARS: Pillar[] = [
  {
    id: "fiber",
    index: "01",
    title: "العمود الفقري للألياف الضوئية",
    enSubtitle: "REDUNDANT FIBER BACKBONE",
    desc: "شبكة ألياف ضوئية عالية السعة تربط المحافظات اليمنية بمسارات احتياطية مزدوجة، لتضمن تدفق البيانات بثبات تام واستمرارية لا تتوقف.",
    metricValue: "100+ Gbps",
    metricLabel: "سعة الربط المحوري",
    badge: "مسارات احتياطية مزدوجة",
    secondaryTag: "Multi-Path Optical Ring",
    highlights: [
      "تحويل تلقائي للمسار خلال أقل من 50ms",
      "ربط مباشر بين المراكز الرئيسية والمحافظات",
      "جاهزية عالية لخدمات الشركات والربط السحابي",
    ],
    icon: GitBranch,
    hubFocus: "صنعاء ↔ عدن ↔ حضرموت",
    latency: "14ms",
    throughput: "98.4%",
  },
  {
    id: "radio",
    index: "02",
    title: "أبراج 4G+ الذكية عالية التغطية",
    enSubtitle: "SMART 4G+ LTE-ADVANCED",
    desc: "أكثر من 2,400 برج ومحطة إرسال حديثة مزوّدة بتوزيع ذكي للأحمال ومعالجة متقدمة للإشارة لسرعة مستقرة حتى في أوقات الذروة.",
    metricValue: "2,400+",
    metricLabel: "برج ومحطة إرسال",
    badge: "توزيع ذكي للحمل",
    secondaryTag: "Carrier Aggregation",
    highlights: [
      "تغطية واسعة تشمل المدن والطرق والمناطق الحيوية",
      "جودة صوت عالية الوضوح واتصال بيانات فائق السرعة",
      "طاقة هجينة مستدامة لضمان العمل المتواصل",
    ],
    icon: CellTower,
    hubFocus: "تغطية 22 محافظة يمنية",
    latency: "18ms",
    throughput: "99.1%",
  },
  {
    id: "datacenter",
    index: "03",
    title: "مراكز بيانات محلية مؤمّنة",
    enSubtitle: "TIER-3 CORE DATA CENTERS",
    desc: "بنية خوادم محلية بمعايير Tier-3 مع أنظمة طاقة احتياطية متعددة وتبريد صناعي وتشفير متقدم لحماية بيانات المشتركين والمؤسسات.",
    metricValue: "Tier-3",
    metricLabel: "معيار الاعتمادية والأمان",
    badge: "تشفير وحماية AES-256",
    secondaryTag: "Geo-Redundant Core",
    highlights: [
      "نسخ احتياطي جغرافي فوري لضمان سلامة البيانات",
      "عزل شبكي وحماية استباقية ضد الهجمات السيبرانية",
      "استضافة وحلول مخصصة لقطاع الأعمال والمصارف",
    ],
    icon: HardDrives,
    hubFocus: "نواة البيانات المركزية",
    latency: "11ms",
    throughput: "99.9%",
  },
  {
    id: "noc",
    index: "04",
    title: "مركز عمليات الشبكة الاستباقي",
    enSubtitle: "24/7 AUTONOMOUS NOC",
    desc: "مراقبة لحظية شاملة لكل برج وعقدة شبكة على مدار الساعة عبر أنظمة تحليل ذكية ترصد التغيرات وتعالجها قبل أن يتأثر المستخدم.",
    metricValue: "99.98%",
    metricLabel: "نسبة جاهزية الشبكة",
    badge: "رصد استباقي 24/7",
    secondaryTag: "Real-Time Telemetry",
    highlights: [
      "فرق هندسية متخصصة في حالة تأهب على مدار الساعة",
      "تنبيهات تنبؤية فورية للصيانة الوقائية",
      "لوحات قياس حية لجودة التجربة في كل محافظة",
    ],
    icon: Pulse,
    hubFocus: "مركز التحكم والعمليات",
    latency: "09ms",
    throughput: "99.98%",
  },
];

const TELEMETRY_STATS = [
  { value: 99.98, decimals: 2, suffix: "%", label: "جاهزية الشبكة", sub: "SLA متواصل" },
  { value: 22, decimals: 0, suffix: "", label: "محافظة متصلة", sub: "تغطية وطنية شاملة" },
  { value: 18, decimals: 0, prefix: "<", suffix: "ms", label: "زمن الاستجابة", sub: "أداء فائق الثبات" },
  { value: 2400, decimals: 0, suffix: "+", label: "محطة إرسال", sub: "أبراج 4G+ حديثة" },
];

const YEMEN_HUBS = [
  { id: "sanaa", name: "صنعاء", x: 180, y: 120, r: 7, primary: true },
  { id: "hodeidah", name: "الحديدة", x: 96, y: 158, r: 5, primary: false },
  { id: "ibb", name: "إب", x: 162, y: 196, r: 5, primary: false },
  { id: "taiz", name: "تعز", x: 146, y: 244, r: 6, primary: true },
  { id: "aden", name: "عدن", x: 228, y: 274, r: 7, primary: true },
  { id: "marib", name: "مأرب", x: 270, y: 126, r: 5, primary: false },
  { id: "hadramout", name: "حضرموت", x: 392, y: 162, r: 7, primary: true },
  { id: "mahrah", name: "المهرة", x: 472, y: 128, r: 5, primary: false },
];

const FIBER_LINKS = [
  { id: "l1", d: "M 180 120 Q 132 126 96 158" },
  { id: "l2", d: "M 180 120 Q 168 158 162 196" },
  { id: "l3", d: "M 162 196 Q 150 220 146 244" },
  { id: "l4", d: "M 146 244 Q 186 268 228 274" },
  { id: "l5", d: "M 180 120 Q 225 104 270 126" },
  { id: "l6", d: "M 270 126 Q 332 134 392 162" },
  { id: "l7", d: "M 228 274 Q 320 236 392 162" },
  { id: "l8", d: "M 392 162 Q 436 144 472 128" },
  { id: "l9", d: "M 180 120 Q 230 198 228 274" },
];

const MARQUEE_ITEMS = [
  { text: "4G+ LTE-ADVANCED", icon: Lightning },
  { text: "بنية ألياف ضوئية وطنية", icon: GitBranch },
  { text: "99.98% استمرارية تشغيل", icon: ShieldCheck },
  { text: "تغطية شاملة في اليمن", icon: Broadcast },
  { text: "TIER-3 CORE DATA CENTERS", icon: Database },
  { text: "مراقبة شبكة لحظية 24/7", icon: Waveform },
  { text: "تشفير وحماية متقدمة", icon: LockKey },
  { text: "معالجة ذكية للحمل", icon: Cpu },
];

export default function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const visualCardRef = useRef<HTMLDivElement>(null);
  const statNumberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const activePillar = PILLARS[activeIndex];
  const ActiveIcon = activePillar.icon;

  // GSAP ScrollTrigger — Awwwards Curtain Morph + Staggered Editorial Reveal + Telemetry Count-up
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      // 1. Iconic Awwwards Curtain Morph:
      // Starts as a sculptural inset obsidian card inside the #FFCC00 yellow flood,
      // and expands smoothly into a full-bleed dark architectural stage as you scroll in.
      gsap.fromTo(
        stage,
        {
          scale: 0.93,
          borderTopLeftRadius: "48px",
          borderTopRightRadius: "48px",
        },
        {
          scale: 1,
          borderTopLeftRadius: "0px",
          borderTopRightRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            end: "top 18%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        }
      );

      // 2. Editorial Reveal for headline & intro
      gsap.fromTo(
        ".infra-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 72%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        }
      );

      // 3. Telemetry KPI Count-up Animation
      TELEMETRY_STATS.forEach((stat, idx) => {
        const el = statNumberRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const formatted =
              stat.decimals > 0
                ? counter.val.toFixed(stat.decimals)
                : Math.round(counter.val).toLocaleString("en-US");
            el.textContent = `${stat.prefix ?? ""}${formatted}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse spotlight tracking on the live topology card (0 React re-renders)
  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = visualCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--card-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--card-my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className="relative w-full bg-[#FFCC00] pt-4 md:pt-8 overflow-x-clip"
    >
      {/* ── Architectural Obsidian Stage (Morphs from inset card -> full-bleed) ── */}
      <div
        ref={stageRef}
        className="relative w-full bg-[#0A0A0A] text-white overflow-hidden shadow-[0_-30px_90px_rgba(0,0,0,0.45)] will-change-transform"
      >
        {/* Top Luminous Horizon Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFCC00]/75 to-transparent"
        />

        {/* Ambient Solar Radial Bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-1/4 w-[48rem] h-[24rem] rounded-full bg-[#FFCC00]/[0.08] blur-[140px]"
        />

        {/* Architectural Fine Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 infra-arch-grid opacity-55"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-20">
          {/* ── Editorial Header Row ── */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 infra-reveal">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#FFCC00]/25 bg-[#FFCC00]/[0.07] px-4 py-2">
              <span className="font-mono text-xs font-black text-[#FFCC00]">
                03
              </span>
              <span className="h-3 w-[1px] bg-[#FFCC00]/30" />
              <span className="text-xs md:text-sm font-bold text-white/90">
                البنية التحتية والشبكة الوطنية
              </span>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-white/40">
              <Sparkle className="w-3.5 h-3.5 text-[#FFCC00]" weight="fill" />
              <span>YEMEN CORE ARCHITECTURE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8 infra-reveal">
              <h2 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-black leading-[1.1] tracking-tight text-white">
                هندسة اتصال
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FFCC00] via-[#FFF4B8] to-[#FFCC00] bg-[length:200%_auto] animate-[solarGradient_4s_linear_infinite]">
                  تنبض بالسرعة والاستقرار
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 infra-reveal">
              <p className="text-base text-white/60 leading-relaxed font-medium">
                خلف كل مكالمة وكل لحظة تصفح، تعمل منظومة هندسية متكاملة من
                الألياف الضوئية والأبراج الذكية ومراكز البيانات لتبقيك متصلًا
                بأعلى كفاءة في كل أنحاء اليمن.
              </p>
            </div>
          </div>

          {/* ── 4-Column Architectural Telemetry KPI Strip ── */}
          <div className="infra-reveal grid grid-cols-2 lg:grid-cols-4 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md overflow-hidden mb-16">
            {TELEMETRY_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="group relative p-6 md:p-7 border-b lg:border-b-0 border-l border-white/10 last:border-l-0 transition-colors duration-300 hover:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold tracking-wide text-[#FFCC00]/80">
                    {stat.sub}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00]/50 group-hover:bg-[#FFCC00] transition-colors" />
                </div>
                <div
                  dir="ltr"
                  className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight text-white text-right font-mono"
                >
                  <span
                    ref={(el) => {
                      statNumberRefs.current[idx] = el;
                    }}
                  >
                    {stat.prefix ?? ""}
                    {stat.decimals > 0
                      ? stat.value.toFixed(stat.decimals)
                      : stat.value.toLocaleString("en-US")}
                    {stat.suffix}
                  </span>
                </div>
                <div className="mt-2 text-sm font-bold text-white/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* ── Interactive 4-Layer Architecture Showcase ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Right (RTL Start): 4 Interactive Pillars Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative w-full text-right rounded-3xl border p-5 md:p-6 transition-all duration-400 cursor-pointer overflow-hidden ${
                      isActive
                        ? "border-[#FFCC00]/70 bg-gradient-to-l from-[#FFCC00]/[0.12] via-white/[0.04] to-transparent shadow-[0_12px_40px_rgba(255,204,0,0.08)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* Active Solar Edge Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-4 bottom-4 right-0 w-1 rounded-l-full transition-all duration-400 ${
                        isActive ? "bg-[#FFCC00] opacity-100" : "bg-transparent opacity-0"
                      }`}
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive
                              ? "bg-[#FFCC00] text-[#0A0A0A] shadow-[0_0_25px_rgba(255,204,0,0.35)]"
                              : "bg-white/[0.06] text-white/75 group-hover:text-[#FFCC00]"
                          }`}
                        >
                          <Icon className="w-6 h-6" weight="duotone" />
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-mono text-xs font-black ${
                                isActive ? "text-[#FFCC00]" : "text-white/35"
                              }`}
                            >
                              {pillar.index}
                            </span>
                            <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-white/35">
                              {pillar.enSubtitle}
                            </span>
                          </div>
                          <h3
                            className={`text-lg md:text-xl font-black transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-white/80 group-hover:text-white"
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                      </div>

                      <ArrowUpLeft
                        className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "text-[#FFCC00] -translate-x-0.5 -translate-y-0.5"
                            : "text-white/25 group-hover:text-white/60"
                        }`}
                        weight="bold"
                      />
                    </div>

                    {/* Smooth Expandable Details */}
                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100 mt-4"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm text-white/65 leading-relaxed font-medium pr-16">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Left (RTL End): Sculptural Interactive Live Network Topology Stage */}
            <div className="lg:col-span-7">
              <div
                ref={visualCardRef}
                onMouseMove={handleCardMove}
                className="infra-spotlight-card relative h-full min-h-[460px] rounded-[2rem] border border-white/10 bg-[#0D0D0D] p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.75)]"
              >
                {/* Mouse-Tracked Radial Spotlight */}
                <div
                  aria-hidden="true"
                  className="infra-card-glow pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500"
                />

                {/* Top Telemetry Bar */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-black/50 backdrop-blur-md px-3.5 py-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFCC00] opacity-80" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFCC00]" />
                    </span>
                    <span className="text-xs font-bold text-white/85">
                      {activePillar.hubFocus}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-white/50">
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                      PING{" "}
                      <strong className="text-[#FFCC00]">
                        {activePillar.latency}
                      </strong>
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                      UPTIME{" "}
                      <strong className="text-white">
                        {activePillar.throughput}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Bespoke Animated SVG Yemen Network Topology Schematic */}
                <div className="relative z-10 my-4 flex-1 flex items-center justify-center">
                  <svg
                    viewBox="0 0 560 330"
                    className="w-full h-auto max-h-[300px] overflow-visible"
                    role="img"
                    aria-label="مخطط شبكة YOU التفاعلي عبر المحافظات اليمنية"
                  >
                    <defs>
                      <linearGradient
                        id="youFiberGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#FFCC00" stopOpacity="0.15" />
                        <stop offset="50%" stopColor="#FFCC00" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#FFF4B8" stopOpacity="0.2" />
                      </linearGradient>
                      <radialGradient id="youHubGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFCC00" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#FFCC00" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Subtle Radar Concentric Rings */}
                    <g opacity="0.22" stroke="#FFCC00" fill="none" strokeDasharray="3 6">
                      <circle cx="245" cy="175" r="78" strokeWidth="0.8" />
                      <circle cx="245" cy="175" r="142" strokeWidth="0.7" />
                      <circle cx="245" cy="175" r="208" strokeWidth="0.6" />
                    </g>

                    {/* Base Fiber Connections */}
                    {FIBER_LINKS.map((link, idx) => (
                      <g key={link.id}>
                        <path
                          d={link.d}
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1.4"
                        />
                        <path
                          d={link.d}
                          fill="none"
                          stroke="url(#youFiberGrad)"
                          strokeWidth={
                            activeIndex === 0 || idx % 2 === activeIndex % 2
                              ? "2.2"
                              : "1.2"
                          }
                          strokeDasharray="10 18"
                          className="infra-fiber-flow"
                          style={{
                            animationDuration: `${2.2 + (idx % 3) * 0.7}s`,
                          }}
                        />
                      </g>
                    ))}

                    {/* Hub Nodes across Yemen */}
                    {YEMEN_HUBS.map((hub, idx) => {
                      const isEmphasized =
                        hub.primary ||
                        (activeIndex === 1 && idx % 2 === 1) ||
                        activeIndex === 3;
                      return (
                        <g key={hub.id}>
                          {/* Ambient pulse aura */}
                          <circle
                            cx={hub.x}
                            cy={hub.y}
                            r={isEmphasized ? 26 : 16}
                            fill="url(#youHubGlow)"
                            className={isEmphasized ? "infra-hub-pulse" : ""}
                          />
                          {/* Outer crisp ring */}
                          <circle
                            cx={hub.x}
                            cy={hub.y}
                            r={hub.r + 3.5}
                            fill="none"
                            stroke="#FFCC00"
                            strokeOpacity={isEmphasized ? 0.65 : 0.25}
                            strokeWidth="1"
                          />
                          {/* Core node */}
                          <circle
                            cx={hub.x}
                            cy={hub.y}
                            r={hub.r - 1.5}
                            fill={isEmphasized ? "#FFCC00" : "#FFFFFF"}
                          />
                          {/* Arabic City Label */}
                          <text
                            x={hub.x}
                            y={hub.y - hub.r - 10}
                            textAnchor="middle"
                            fill={
                              isEmphasized
                                ? "rgba(255,255,255,0.92)"
                                : "rgba(255,255,255,0.52)"
                            }
                            fontSize="11"
                            fontWeight="700"
                          >
                            {hub.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Bottom Active Pillar Detail Card */}
                <div className="relative z-10 rounded-2xl border border-white/10 bg-black/55 backdrop-blur-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#FFCC00]/15 border border-[#FFCC00]/35 flex items-center justify-center text-[#FFCC00]">
                        <ActiveIcon className="w-5 h-5" weight="duotone" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#FFCC00]">
                          {activePillar.badge}
                        </div>
                        <div className="text-sm font-mono text-white/50">
                          {activePillar.secondaryTag}
                        </div>
                      </div>
                    </div>

                    <div className="text-left" dir="ltr">
                      <div className="text-2xl md:text-3xl font-black font-mono text-[#FFCC00] leading-none">
                        {activePillar.metricValue}
                      </div>
                      <div className="text-[11px] font-bold text-white/55 mt-1 text-right">
                        {activePillar.metricLabel}
                      </div>
                    </div>
                  </div>

                  {/* 3 Architectural Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3.5 border-t border-white/10">
                    {activePillar.highlights.map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2 text-xs text-white/75 font-medium leading-snug"
                      >
                        <CheckCircle
                          className="w-4 h-4 text-[#FFCC00] shrink-0 mt-0.5"
                          weight="duotone"
                        />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Kinetic Spec Marquee Ribbon (Bridges smoothly into the Footer) ── */}
        <div
          dir="ltr"
          className="relative z-10 border-t border-white/10 bg-black/50 py-5 overflow-hidden"
        >
          <div className="infra-marquee-track flex items-center gap-8 whitespace-nowrap w-max">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.text}-${idx}`}
                  className="inline-flex items-center gap-3 text-xs md:text-sm font-bold tracking-wide text-white/65"
                >
                  <Icon className="w-4 h-4 text-[#FFCC00]" weight="duotone" />
                  <span>{item.text}</span>
                  <Gauge
                    className="w-3.5 h-3.5 text-white/15 mr-3"
                    weight="bold"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
