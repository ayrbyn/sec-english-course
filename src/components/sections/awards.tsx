"use client";

import { siteData } from "@/lib/data";
import { Award } from "lucide-react";

export function AwardsSection() {
  const { awards } = siteData;

  return (
    <section id="awards" className="relative py-12 sm:py-16 lg:py-20 border-y border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 sm:gap-8">
          <div className="shrink-0 reveal">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary">Penghargaan</p>
          </div>

          <div className="flex-1 grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-4 reveal reveal-delay-1">
            {awards.items.map((award) => (
              <div key={award.title} className="flex items-start gap-2.5 sm:gap-3 group">
                <Award className="size-3.5 sm:size-4 text-primary mt-0.5 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">{award.title}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">{award.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Press logos */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border reveal reveal-delay-2">
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            <div className="flex animate-marquee whitespace-nowrap">
              {[...awards.press, ...awards.press, ...awards.press].map((name, i) => (
                <span
                  key={i}
                  className="mx-6 sm:mx-10 text-lg sm:text-xl font-bold text-muted-foreground/20 hover:text-primary/50 transition-colors cursor-default select-none"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
