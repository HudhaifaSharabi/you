"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { useGSAP } from "@gsap/react";
import { Canvas, useFrame } from "@react-three/fiber";

function RandomSignalRays() {
  const linesRef = useRef<any[]>([]);
  const pulsesRef = useRef<any[]>([]);

  // Generate 15 random target points corresponding to the Yemeni map below
  const targets = React.useMemo(() => {
    const pts = [];
    for (let i = 0; i < 15; i++) {
      const x = (Math.random() - 0.5) * 8.5; // Spread across map width (-4.25 to +4.25)
      const y = -2.2 - Math.random() * 2.3;  // Reach map cities (-2.2 to -4.5)
      const z = (Math.random() - 0.5) * 1.5; // Depth variation
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    // Slightly faster animation of signal data packets traveling from the sun down to map targets
    pulsesRef.current.forEach((pulse, i) => {
      if (!pulse) return;
      pulse.userData.progress += delta * (0.15 + pulse.userData.speed * 0.2);
      if (pulse.userData.progress > 1) {
        pulse.userData.progress = 0;
        pulse.userData.speed = Math.random() * 0.4 + 0.1;
      }
      const target = targets[i];
      pulse.position.lerpVectors(new THREE.Vector3(0, 0, 0), target, pulse.userData.progress);
      // Fade opacity as packet lands on the map
      if (pulse.material) {
        pulse.material.opacity = Math.sin(pulse.userData.progress * Math.PI) * 0.85;
      }
    });

    // Randomly flash ray opacities gently
    linesRef.current.forEach((line) => {
      if (!line) return;
      if (Math.random() < 0.04) {
        line.material.opacity = 0.1 + Math.random() * 0.3;
      }
    });
  });

  return (
    <group>
      {targets.map((target, i) => {
        const points = [new THREE.Vector3(0, 0, 0), target];
        const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const colors = ["#FFFF00", "#FFD700", "#FFCC00", "#FFEA00"];
        const color = colors[i % colors.length];

        return (
          <group key={i}>
            {/* Wireless Transmission Ray Line */}
            <primitive
              object={new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.25 }))}
              ref={(el: any) => { if (el) linesRef.current[i] = el; }}
            />

            {/* Traveling Data Signal Packet (No Ground Landing Ring) */}
            <mesh
              ref={(el: any) => {
                if (el) {
                  el.userData = { progress: Math.random(), speed: Math.random() * 0.4 + 0.1 };
                  pulsesRef.current[i] = el;
                }
              }}
            >
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshBasicMaterial
                color={color}
                transparent
                opacity={0.9}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function NetworkSunSphere({ canvasLayerRef }: { canvasLayerRef?: React.RefObject<any> }) {
  const groupRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Slightly faster, smooth rotation and mouse tilt
      const targetX = state.pointer.y * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.03);
      groupRef.current.rotation.y += 0.0016 + (state.pointer.x * 0.004);
    }
  });

  return (
    <group ref={canvasLayerRef} position={[0, 1.55, 0]}>
      {/* Rotating & Mouse-Interacting Core Sphere - Pure Yellow Shades (No Orange) */}
      <group ref={groupRef}>
        {/* Layer 1: Bright Yellow Inner Sphere */}
        <mesh>
          <sphereGeometry args={[0.98, 32, 32]} />
          <meshBasicMaterial
            color="#FFD700"
            wireframe={true}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Layer 2: Deep Gold Yellow Outer Network Mesh */}
        <mesh rotation={[0.5, 0.5, 0]}>
          <sphereGeometry args={[1.03, 32, 32]} />
          <meshBasicMaterial
            color="#FFCC00"
            wireframe={true}
            transparent
            opacity={0.7}
          />
        </mesh>
        {/* Glowing Distinct Amber-Yellow Network Nodes (True Yellow, No White Washout) */}
        <points>
          <sphereGeometry args={[1.05, 32, 32]} />
          <pointsMaterial
            color="#FFB300"
            size={0.042}
            transparent
            opacity={0.95}
          />
        </points>
      </group>

      {/* Increased (15) Wireless Transmission Rays emitting to the Map below */}
      <RandomSignalRays />
    </group>
  );
}
import gsap from "gsap";
import {
  DownloadSimple,
  GlobeHemisphereEast,
  UsersThree,
  MagnifyingGlass,
  Broadcast,
  Gauge,
  Trophy,
  Wallet,
  ShoppingBagOpen,
  ArrowsLeftRight,
  SealPercent,
  Headset,
  MouseSimple,
  CaretDown,
  CaretDoubleDown,
} from "@phosphor-icons/react";

interface HeroSectionProps {
  baseLayerRef: React.RefObject<any>;
  floodOverlayRef: React.RefObject<any>;
  topHeaderRef: React.RefObject<any>;
  rightColumnRef: React.RefObject<any>;
  leftColumnRef: React.RefObject<any>;
  bottomBarRef: React.RefObject<any>;
  centerTextRef: React.RefObject<any>;
  canvasLayerRef: React.RefObject<any>;
  onReady?: () => void;
}

export default function HeroSection({
  baseLayerRef,
  floodOverlayRef,
  topHeaderRef,
  rightColumnRef,
  leftColumnRef,
  bottomBarRef,
  centerTextRef,
  canvasLayerRef,
  onReady,
}: HeroSectionProps) {
  // Notify parent that this component has mounted and refs are populated
  useEffect(() => {
    if (onReady) onReady();
  }, [onReady]);

  useGSAP(() => {
    // Slower, Directional Initial Load Animation
    const duration = 1.5;
    const ease = "power3.out";
    
    // Top Navbar from top
    if (topHeaderRef.current) {
      gsap.fromTo(topHeaderRef.current, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration, ease, delay: 0.2 });
    }
    
    // Huge YOU Text Typing Effect
    if (centerTextRef.current) {
      // First scale up the container smoothly
      gsap.fromTo(centerTextRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 0.8, duration, ease, delay: 0.4 });
      
      // Then stagger the typing of the letters
      const letters = centerTextRef.current.querySelectorAll('.you-letter');
      gsap.fromTo(letters, 
        { opacity: 0, x: -20 }, 
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.2, ease: "back.out(1.7)", delay: 0.8 }
      );
    }

    // Right Column from the right
    if (rightColumnRef.current) {
      gsap.fromTo(rightColumnRef.current, { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration, ease, delay: 0.6 });
    }

    // Left Column from the left
    if (leftColumnRef.current) {
      gsap.fromTo(leftColumnRef.current, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration, ease, delay: 0.8 });
    }

    // Bottom Bar from the bottom
    if (bottomBarRef.current) {
      gsap.fromTo(bottomBarRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration, ease, delay: 1.0 });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0A0A0A]">
      {/* Layer 1 (Deepest Background - z-0) */}
      <img
        ref={baseLayerRef}
        src="/extended_background.webp"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover z-0"
        alt="Hero Background"
      />

      {/* Massive Background Watermark */}
      <div className="absolute bottom-0 left-0 w-full flex justify-center z-0 pointer-events-none overflow-hidden translate-y-[35%] select-none">
        <h1 className="text-[30vw] font-black uppercase leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-t from-[#FFCC00]/20 via-[#FFCC00]/5 to-transparent mix-blend-screen blur-[1px]">
          YOU
        </h1>
      </div>

      {/* The Canvas Layer (z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <NetworkSunSphere canvasLayerRef={canvasLayerRef} />
        </Canvas>
      </div>

      {/* Huge YOU Text — hidden (ref kept for GSAP compatibility) */}
      <div
        ref={centerTextRef}
        className="hidden"
      />

      {/* Layer 2 (The Color Flood Overlay - z-10) */}
      <div
        ref={floodOverlayRef}
        className="absolute inset-0 z-10 w-full h-full bg-[#FFCC00] opacity-0 pointer-events-none transform origin-center"
      />

      {/* Layer 3 (UI Overlay - z-20) */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between px-6 md:px-10 pb-6 md:pb-10 pt-0">
        {/* Navbar */}
        <nav
          ref={topHeaderRef}
          className="w-full flex justify-between items-center px-4 md:px-6 py-4 pointer-events-auto z-50"
        >
          {/* Logo */}
          <div className="flex flex-col items-center">
            <div className="text-4xl font-black text-[#111111] tracking-tighter leading-none">
              YOU
            </div>
            <div className="text-[#111111] text-[0.65rem] font-bold mt-1 tracking-widest">
              نبقيك أقرب
            </div>
          </div>

          {/* Center Links */}
          <div className="hidden lg:flex items-center gap-8 text-[#111111] font-bold text-[0.95rem]">
            <a href="#" className="hover:opacity-70 transition-opacity">
              الأفراد
            </a>
            <a
              href="#"
              className="flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              الأعمال <CaretDown className="w-4 h-4" weight="bold" />
            </a>
            <a
              href="#"
              className="flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              الخدمات <CaretDown className="w-4 h-4" weight="bold" />
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              باقات الإنترنت
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              عروض
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              الدعم والمساعدة
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              عن YOU
            </a>
          </div>

          {/* Left Actions */}
          <div className="flex gap-6 items-center">
            <button className="flex items-center gap-1.5 text-[#111111] hover:opacity-70 transition-opacity text-sm font-bold">
              <GlobeHemisphereEast className="w-5 h-5" weight="duotone" />
              <span className="font-sans mt-0.5">EN</span>
              <CaretDown className="w-3.5 h-3.5" weight="bold" />
            </button>

            <button
              aria-label="بحث"
              className="text-[#111111] hover:opacity-70 transition-opacity"
            >
              <MagnifyingGlass className="w-5 h-5" weight="bold" />
            </button>

            <button className="bg-[#111111] text-[#FFFFFF] px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-[#333333] transition-colors shadow-lg text-sm">
              <span>تطبيق YOU</span>
              <DownloadSimple className="w-4 h-4" weight="bold" />
            </button>
          </div>
        </nav>

        {/* Middle Content */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full flex-1 mt-10 pointer-events-none">
          {/* Main Hero Typography (Now First in DOM -> Visual Right in RTL) */}
          <div
            ref={rightColumnRef}
            className="pointer-events-auto flex flex-col gap-6 max-w-xl text-start mt-10 md:mt-0"
          >
            <h1 className="text-5xl md:text-7xl font-black text-[#111111] leading-tight drop-shadow-sm">
              شمس{" "}
              <span className="relative inline-block font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FFCC00] via-[#FFFBE6] to-[#FFCC00] bg-[length:200%_auto] animate-[solarGradient_3s_linear_infinite] drop-shadow-[0_0_25px_rgba(255,204,0,0.8)] mx-2 solar-you-text">
                YOU
              </span>
              <br /> تضيء كل اتصال
            </h1>
            <p className="text-lg md:text-xl text-[#111111] font-bold leading-relaxed">
              التغطية الأوسع والسرعة الأحدث في جميع أنحاء اليمن. نحن هنا لنقرب
              المسافات ونبني مستقبلاً متصلاً.
            </p>
            <div className="flex gap-4 mt-2">
              <button className="bg-[#111111] border border-[#111111] text-[#FFFFFF] px-8 py-4 rounded-full font-bold hover:bg-[#333333] transition-all shadow-xl">
                استكشاف الباقات
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-[#111111] px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all shadow-xl">
                تحميل تطبيق YOU
              </button>
            </div>
          </div>

          {/* Glassmorphism Sidebar (Now Second in DOM -> Visual Left in RTL) */}
          <div
            ref={leftColumnRef}
            className="pointer-events-auto w-full md:w-[18rem] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] p-6 shadow-2xl flex flex-col relative overflow-hidden"
          >
            {/* Subtle inner glow to match the yellowish tint */}
            <div className="absolute inset-0 bg-[#FFCC00]/10 pointer-events-none"></div>

            {/* Item 1 */}
            <div className="flex items-center justify-between py-6 border-b border-[#111111]/10 relative z-10">
              <div className="text-right flex flex-col gap-1">
                <div className="font-black text-xl text-[#111111]">
                  أقوى تغطية
                </div>
                <div className="font-bold text-sm text-[#111111]/90">
                  في كل اليمن
                </div>
              </div>
              <Broadcast className="w-9 h-9 text-[#111111]" weight="duotone" />
            </div>

            {/* Item 2 */}
            <div className="flex items-center justify-between py-6 border-b border-[#111111]/10 relative z-10">
              <div className="text-right flex flex-col gap-1">
                <div className="font-black text-xl text-[#111111]">4G+</div>
                <div className="font-bold text-sm text-[#111111]/90">
                  إنترنت أسرع
                </div>
              </div>
              <Gauge className="w-9 h-9 text-[#111111]" weight="duotone" />
            </div>

            {/* Item 3 */}
            <div className="flex items-center justify-between py-6 border-b border-[#111111]/10 relative z-10">
              <div className="text-right flex flex-col gap-1">
                <div className="font-black text-xl text-[#111111]">7M+</div>
                <div className="font-bold text-sm text-[#111111]/90">مشترك</div>
              </div>
              <UsersThree className="w-9 h-9 text-[#111111]" weight="duotone" />
            </div>

            {/* Item 4 */}
            <div className="flex items-center justify-between py-6 relative z-10">
              <div className="text-right flex flex-col gap-1">
                <div className="font-black text-xl text-[#111111]">25+</div>
                <div className="font-bold text-sm text-[#111111]/90">
                  سنة من الثقة
                </div>
              </div>
              <Trophy className="w-9 h-9 text-[#111111]" weight="duotone" />
            </div>
          </div>
        </div>

        {/* Bottom Floating Bar & Scroll Indicator */}
        <div
          ref={bottomBarRef}
          className="w-full flex flex-col items-center gap-6 pointer-events-auto mt-8 pb-4 relative z-50"
        >
          {/* Main Bar */}
          <div className="bg-[#DBCB9E]/90 backdrop-blur-md rounded-3xl md:rounded-[2rem] px-4 md:px-8 py-5 flex items-stretch shadow-2xl justify-between w-[95%] max-w-5xl border border-white/20">
            {/* Item 1: Recharge */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <Wallet className="w-7 h-7 text-[#111111]" weight="duotone" />
              <span className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap">
                شحن الرصيد
              </span>
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-[#111111]/15 self-stretch my-2"></div>

            {/* Item 2: Buy Package */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <ShoppingBagOpen
                className="w-7 h-7 text-[#111111]"
                weight="duotone"
              />
              <span className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap">
                شراء باقة
              </span>
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-[#111111]/15 self-stretch my-2"></div>

            {/* Item 3: Network Coverage */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <Broadcast className="w-7 h-7 text-[#111111]" weight="duotone" />
              <span className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap">
                تغطية الشبكة
              </span>
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-[#111111]/15 self-stretch my-2"></div>

            {/* Item 4: Transfer Balance */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <ArrowsLeftRight
                className="w-7 h-7 text-[#111111]"
                weight="duotone"
              />
              <span className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap">
                تحويل الرصيد
              </span>
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-[#111111]/15 self-stretch my-2"></div>

            {/* Item 5: Current Offers */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <SealPercent
                className="w-7 h-7 text-[#111111]"
                weight="duotone"
              />
              <span className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap">
                العروض الحالية
              </span>
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-[#111111]/15 self-stretch my-2"></div>

            {/* Item 6: Tech Support */}
            <button className="flex-1 flex flex-col items-center gap-3 group px-2 hover:opacity-70 transition-opacity">
              <Headset className="w-7 h-7 text-[#111111]" weight="duotone" />
              <span
                className="text-[#111111] text-xs md:text-sm font-bold whitespace-nowrap"
                dir="ltr"
              >
                دعم فني 24/7
              </span>
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <div className="flex items-center gap-3 text-[#FFFFFF]/80 hover:text-white cursor-pointer transition-colors mt-2">
            <CaretDoubleDown className="w-5 h-5 animate-bounce" weight="bold" />
            <span className="text-sm font-bold tracking-wide">
              اكتشف المزيد
            </span>
            <MouseSimple className="w-5 h-5 opacity-80" weight="duotone" />
          </div>
        </div>
      </div>
    </div>
  );
}
