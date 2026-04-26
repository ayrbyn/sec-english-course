"use client";

import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/data";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CtaSection() {
  const { cta } = siteData;

  return (
    <section id="cta" className="relative py-16 sm:py-20 lg:py-28 border-t border-border">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
          <div className="max-w-xl reveal-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              {cta.headline}
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {cta.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 reveal-right reveal-delay-1">
            <Button
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-6 sm:px-7 h-11 sm:h-12 text-sm sm:text-[15px] font-semibold cursor-pointer group w-full sm:w-auto"
              id="cta-primary"
            >
              {cta.button}
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-accent rounded-full px-5 sm:px-6 h-11 sm:h-12 text-sm sm:text-[15px] font-medium cursor-pointer w-full sm:w-auto"
              id="cta-secondary"
            >
              <MessageCircle className="mr-1.5 size-4" />
              {cta.secondaryButton}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
