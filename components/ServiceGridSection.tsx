"use client";

import React, { useRef } from "react";
import {
  UsersThree,
  Briefcase,
  HardDrives,
  CellSignalFull,
} from "@phosphor-icons/react";

export default function ServiceGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridItemsRef = useRef<HTMLDivElement[]>([]);

  const services = [
    {
      icon: <UsersThree className="w-8 h-8" weight="duotone" />,
      title: "فرق تنفيذ عن بعد",
      desc: "نوفّر لمؤسستك فرقًا تقنية وتشغيلية عن بُعد تعمل بكفاءة عالية، وتحقق نتائج احترافية دون أعباء التوظيف والإدارة المباشرة.",
      colSpan: "md:col-span-2",
    },
    {
      icon: <Briefcase className="w-8 h-8" weight="duotone" />,
      title: "شراكات العلامة البيضاء",
      desc: "حلول تقنية وتشغيلية قابلة للتوسع تعمل باسم علامتك التجارية وتحافظ على هويتك أمام عملائك.",
      colSpan: "md:col-span-1",
    },
    {
      icon: <HardDrives className="w-8 h-8" weight="duotone" />,
      title: "بنية تحتية تشغيلية",
      desc: "نركّز على استمرارية الأعمال ورفع كفاءة التشغيل، بدل الاكتفاء بالمزايا التقنية فقط.",
      colSpan: "md:col-span-1",
    },
    {
      icon: <CellSignalFull className="w-8 h-8" weight="duotone" />,
      title: "تغطية 4G+ للأعمال",
      desc: "شبكات عالية السرعة ومستقرة تساعد على ربط فروعك وفرقك في مختلف المحافظات اليمنية.",
      colSpan: "md:col-span-2",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-[#FFCC00] h-full w-full flex flex-col justify-center px-6 md:px-12 text-[#0A0A0A] py-10"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="text-center mb-8 space-y-2">
          <h2 className="text-3xl md:text-5xl font-black text-[#111111]">
            حلول مؤسسية متكاملة
          </h2>
          <p className="text-[#111111]/80 max-w-2xl mx-auto text-base font-bold">
            خدمات مصممة لرفع كفاءة الأعمال واستمرارية التشغيل
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
          {services.map((svc, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) gridItemsRef.current[i] = el;
              }}
              className={`group relative overflow-hidden rounded-3xl bg-[#0A0A0A]/5 border border-[#0A0A0A]/10 p-6 hover:bg-[#111111] hover:border-[#111111] transition-all duration-300 ${svc.colSpan} flex flex-col justify-between shadow-lg hover:shadow-2xl min-h-[180px]`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#111111] flex shrink-0 items-center justify-center text-[#FFCC00] group-hover:bg-[#FFCC00] group-hover:text-[#111111] transition-colors duration-300 shadow-md mb-6">
                {svc.icon}
              </div>

              <div className="space-y-2 z-10">
                <h3 className="text-2xl font-black text-[#111111] group-hover:text-[#FFCC00] transition-colors duration-300">
                  {svc.title}
                </h3>
                <p
                  className="text-[#111111]/80 font-medium leading-relaxed group-hover:text-white/90 transition-colors duration-300"
                  dir="rtl"
                >
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}