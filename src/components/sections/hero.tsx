"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const { hero } = siteData;

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-end overflow-hidden pb-16 sm:pb-20 lg:pb-0 lg:items-center">
      {/* Full bleed background image */}
      <div className="absolute inset-0 lg:left-[42%] lg:right-0">
        <Image
          src={hero.image}
          alt="Siswa belajar bahasa Inggris"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fffdf5] via-[#fffdf5]/85 to-[#fffdf5]/30 lg:bg-gradient-to-r lg:from-[#fffdf5] lg:via-[#fffdf5]/70 lg:to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 pt-28 lg:px-8 lg:pt-0 w-full">
        <div className="max-w-[90%] sm:max-w-xl lg:max-w-lg lg:py-32">
          <p
            className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4 opacity-0"
            style={{ animation: "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.2s forwards" }}
          >
            Southern English Course
          </p>

          <h1
            className="text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem] font-extrabold tracking-tight text-foreground leading-[1.08] opacity-0"
            style={{ animation: "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.4s forwards" }}
          >
            Belajar{" "}
            <span className="italic text-primary" style={{ fontFamily: "var(--font-heading)" }}>
              Bahasa Inggris
            </span>{" "}
            jadi Mudah.
          </h1>

          <p
            className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground opacity-0"
            style={{ animation: "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.6s forwards" }}
          >
            {hero.description}
          </p>

          <div
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 opacity-0"
            style={{ animation: "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.8s forwards" }}
          >
            <Button
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-6 sm:px-7 h-11 sm:h-12 text-sm sm:text-[15px] font-semibold cursor-pointer group w-full sm:w-auto"
              id="hero-cta"
            >
              {hero.cta}
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <a
              href="#courses"
              className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-foreground"
              id="hero-secondary-cta"
            >
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator — desktop only */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 animate-pulse-soft">
        <span className="text-[10px] tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
      </div>
    </section>
  );
}
