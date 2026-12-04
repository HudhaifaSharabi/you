"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Broadcast, GitBranch, ShieldCheck } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Broadcast,
    title: "تغطية 4G+ واسعة",
    desc: "انتشار مدروس يغطي المدن والمحافظات اليمنية بسرعة وثبات عالٍ.",
  },
  {
    icon: GitBranch,
    title: "ألياف ضوئية عالية السعة",
    desc: "ربط محوري بمسارات احتياطية يضمن استمرار اتصالك دون انقطاع.",
  },
  {
    icon: ShieldCheck,
    title: "أمان وموثوقية متواصلة",
    desc: "مراكز بيانات محلية وبنية تشغيلية حديثة تعمل على مدار الساعة.",
  },
];

export default function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const coverageImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      // Smooth curtain transition from yellow ServiceGrid -> obsidian Infrastructure
      gsap.fromTo(
        stage,
        {
          scale: 0.94,
          borderTopLeftRadius: "44px",
          borderTopRightRadius: "44px",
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

      // Calm editorial entrance for headlines and items
      gsap.fromTo(
        ".infra-fade",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 72%",
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          },
        }
      );

      // Subtle parallax on the wide fiber visual
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 6,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: heroImgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Subtle parallax on the Yemeni horizon visual
      if (coverageImgRef.current) {
        gsap.fromTo(
          coverageImgRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: coverageImgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className="relative w-full bg-[#FFCC00] pt-4 md:pt-8 overflow-x-clip"
    >
      <div
        ref={stageRef}
        className="relative w-full bg-[#0A0A0A] text-white overflow-hidden will-change-transform"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-36">
          {/* ── Editorial Opening ── */}
          <div className="max-w-3xl space-y-5 mb-14 md:mb-20 infra-fade">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight text-white">
              بنية تحتية{" "}
              <span className="text-[#FFCC00]">بامتداد اليمن</span>
            </h2>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed font-medium">
              شبكة ألياف ضوئية وأبراج 4G+ مصممة لتمنحك اتصالاً ثابتاً وسريعاً في
              كل وقت.
            </p>
          </div>

          {/* ── Full-Width Cinematic Visual ── */}
          <div className="infra-fade relative w-full aspect-[16/9] md:aspect-[21/10] rounded-3xl md:rounded-[2rem] overflow-hidden bg-[#111111]">
            <img
              ref={heroImgRef}
              src="/infra-backbone.webp"
              alt="بنية الألياف الضوئية لشبكة YOU"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent"
            />
          </div>

          {/* ── Minimal 2-Column Editorial Split: Photography + 3 Quiet Pillars ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-20 md:mt-32">
            {/* Editorial Yemeni Horizon Photo */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] rounded-3xl overflow-hidden bg-[#111111]">
                <img
                  ref={coverageImgRef}
                  src="/infra-coverage.webp"
                  alt="تغطية شبكة YOU في المرتفعات اليمنية"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/45 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* 3 Calm, Focused Pillars */}
            <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group py-8 first:pt-7 last:pb-7 flex items-start gap-5 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FFCC00] shrink-0 transition-all duration-300 group-hover:bg-[#FFCC00] group-hover:text-[#0A0A0A] group-hover:border-[#FFCC00]">
                      <Icon className="w-6 h-6" weight="duotone" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-black text-white">
                        {item.title}
                      </h3>
                      <p className="text-base text-white/55 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
