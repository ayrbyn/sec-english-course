"use client";

import { siteData } from "@/lib/data";

export function MethodSection() {
  const { method } = siteData;

  return (
    <section id="method" className="relative py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16 reveal">
          <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
            {method.headline}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground">
            {method.description}
          </p>
        </div>

        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px bg-border" />

          <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {method.steps.map((step, i) => (
              <div key={step.number} className={`reveal reveal-delay-${i + 2} relative text-center lg:text-left group`}>
                <div className="relative z-10 inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-background border-2 border-border text-xl sm:text-2xl font-extrabold text-foreground mb-4 sm:mb-5 mx-auto lg:mx-0 transition-all duration-300 group-hover:border-primary group-hover:text-primary group-hover:shadow-lg group-hover:shadow-primary/15">
                  {step.number}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5 sm:mb-2 group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
