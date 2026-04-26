"use client";

import Image from "next/image";
import { siteData } from "@/lib/data";
import { Film, Mic, Brain, Globe } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  film: Film,
  mic: Mic,
  brain: Brain,
  globe: Globe,
};

export function ApproachSection() {
  const { approach } = siteData;

  return (
    <section id="approach" className="relative py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">Pendekatan Kami</p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
            {approach.headline}
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-8 sm:gap-10 lg:grid-cols-5 items-start">
          {/* Image — takes 3 cols */}
          <div className="lg:col-span-3 reveal-scale">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src={approach.image}
                alt="Kelas bahasa Inggris online"
                width={800}
                height={600}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Features stacked — 2 cols */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed reveal-right">
              {approach.description}
            </p>

            {approach.features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Globe;
              return (
                <div key={feature.title} className={`reveal-right reveal-delay-${i + 1}`}>
                  <div className="flex items-center gap-3 mb-1.5">
                    <Icon className="size-4 text-primary shrink-0" />
                    <h3 className="text-sm font-bold text-foreground">{feature.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
