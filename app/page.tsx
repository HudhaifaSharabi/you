"use client";
import { useRef, useEffect, useCallback, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import ServiceGridSection from "@/components/ServiceGridSection";
import InfrastructureSection from "@/components/InfrastructureSection";
import FooterSection from "@/components/FooterSection";
gsap.registerPlugin(ScrollTrigger);
const HeroSection = dynamic(() => import("@/components/HeroSection"), {
  ssr: false,
});
export default function Home() {
  const heroSectionRef = useRef<HTMLDivElement>(null);
  // Hero element refs
  const baseLayerRef    = useRef<HTMLImageElement>(null);
  const floodOverlayRef = useRef<HTMLDivElement>(null);
  const topHeaderRef    = useRef<HTMLDivElement>(null);
  const rightColumnRef  = useRef<HTMLDivElement>(null);
  const leftColumnRef   = useRef<HTMLDivElement>(null);
  const bottomBarRef    = useRef<HTMLDivElement>(null);
  const centerTextRef   = useRef<HTMLDivElement>(null);
  const canvasLayerRef  = useRef<any>(null);
  // The service-grid overlay that sits on top of the pinned hero
  const serviceGridRef  = useRef<HTMLDivElement>(null);
  const [heroReady, setHeroReady] = useState(false);
  const onHeroReady = useCallback(() => setHeroReady(true), []);
  useEffect(() => {
    if (!heroReady) return;
    if (
      !heroSectionRef.current  ||
      !baseLayerRef.current    ||
      !floodOverlayRef.current ||
      !topHeaderRef.current    ||
      !rightColumnRef.current  ||
      !leftColumnRef.current   ||
      !bottomBarRef.current    ||
      !centerTextRef.current   ||
      !serviceGridRef.current
    ) return;
    const ctx = gsap.context(() => {
      // ── Single timeline, single ScrollTrigger ──
      // The hero is PINNED for 200 vh of scroll.
      // During that 200 vh the cinematic sequence plays:
      //   0 → 0.4  : UI elements fly out + background zooms
      //   0.2→ 0.8 : yellow flood expands to fill the screen
      //   0.5→ 1.0 : service-grid overlay fades in ON TOP of the flood
      // After the pin, InfrastructureSection flows normally below.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });
      // 1 — Background image zoom
      tl.to(baseLayerRef.current,
        { scale: 12, transformOrigin: "50% 25%", ease: "power3.inOut", duration: 1 }, 0);
      // 1B — 3D sphere zoom (Three.js group scaled via proxy, same timing as background)
      const sphereProxy = { scale: 1 };
      tl.to(sphereProxy, {
        scale: 12,
        ease: "power3.inOut",
        duration: 1,
        onUpdate: () => {
          if (canvasLayerRef.current && canvasLayerRef.current.scale) {
            canvasLayerRef.current.scale.set(sphereProxy.scale, sphereProxy.scale, sphereProxy.scale);
          }
        },
      }, 0);
      // 2 — UI panels exit in all four directions
      const d = 0.4, e = "power2.in";
      tl.fromTo(topHeaderRef.current,   { y: 0,   opacity: 1 }, { y: "-20vh",  opacity: 0, ease: e, duration: d, immediateRender: false }, 0);
      tl.fromTo(bottomBarRef.current,   { y: 0,   opacity: 1 }, { y: "20vh",   opacity: 0, ease: e, duration: d, immediateRender: false }, 0);
      tl.fromTo(rightColumnRef.current, { x: 0,   opacity: 1 }, { x: "100vw",  opacity: 0, ease: e, duration: d, immediateRender: false }, 0);
      tl.fromTo(leftColumnRef.current,  { x: 0,   opacity: 1 }, { x: "-100vw", opacity: 0, ease: e, duration: d, immediateRender: false }, 0);
      tl.fromTo(centerTextRef.current,  { scale: 1, opacity: 1 }, { scale: 1.5, opacity: 0, ease: e, duration: d, immediateRender: false }, 0);
      // 3 — Yellow flood expands to fill screen
      tl.to(floodOverlayRef.current,
        { scale: 1.5, opacity: 1, ease: "power2.in", duration: 0.6 }, 0.2);
      // 4 — Service-grid slides up from below and becomes fully visible
      tl.fromTo(serviceGridRef.current,
        { autoAlpha: 0, y: 60 },
        { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.5 },
        0.55);
    }, heroSectionRef);
    ScrollTrigger.refresh();
    return () => { ctx.revert(); };
  }, [heroReady]);
  return (
    <div className="w-full bg-[#0A0A0A]">
      {/* ── Section 1 : Hero (pinned) ──────────────────────────── */}
      <div ref={heroSectionRef} className="h-screen w-full relative overflow-hidden">
        {/* The actual hero visuals & UI */}
        <HeroSection
          baseLayerRef={baseLayerRef}
          floodOverlayRef={floodOverlayRef}
          topHeaderRef={topHeaderRef}
          rightColumnRef={rightColumnRef}
          leftColumnRef={leftColumnRef}
          bottomBarRef={bottomBarRef}
          centerTextRef={centerTextRef}
          canvasLayerRef={canvasLayerRef}
          onReady={onHeroReady}
        />
        {/* Service-grid overlay — lives INSIDE the pinned hero,
            rendered on top of the yellow flood (z-50).
            No inner scroll; content is sized to fit one viewport. */}
        <div
          ref={serviceGridRef}
          className="absolute inset-0 z-50 w-full h-full overflow-hidden invisible opacity-0"
        >
          <ServiceGridSection />
        </div>
      </div>
      {/* ── Sections 3+ : normal window scroll ─────────────────── */}
      <InfrastructureSection />
      <FooterSection />
    </div>
  );
}
