"use client";

import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/data";
import { Check } from "lucide-react";

export function PricingSection() {
  const { pricing } = siteData;

  return (
    <section id="pricing" className="relative py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14 reveal">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">Harga</p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
            {pricing.headline}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground">{pricing.description}</p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3 items-start">
          {pricing.plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal-scale reveal-delay-${i + 1} relative rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "bg-foreground text-background ring-2 ring-foreground shadow-2xl shadow-foreground/10"
                  : "bg-background border border-border hover:shadow-lg hover:border-primary/30"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-5 sm:left-6 text-[10px] sm:text-xs font-bold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  Rekomendasi
                </span>
              )}

              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-primary mb-1">
                {plan.subtitle}
              </p>
              <h3 className={`text-lg sm:text-xl font-bold ${plan.popular ? "text-background" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <p className={`mt-1 text-xs sm:text-sm ${plan.popular ? "text-background/60" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              <div className="mt-4 sm:mt-5 flex items-baseline gap-1.5">
                <span className={`text-2xl sm:text-3xl font-extrabold ${plan.popular ? "text-background" : "text-foreground"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={`text-xs sm:text-sm ${plan.popular ? "text-background/50" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                )}
              </div>

              <Button
                className={`w-full mt-5 sm:mt-6 rounded-full h-10 text-sm font-semibold cursor-pointer transition-all duration-300 ${
                  plan.popular
                    ? "bg-background text-foreground hover:bg-background/90 hover:shadow-md"
                    : "bg-foreground text-background hover:bg-foreground/90 hover:shadow-md"
                }`}
                id={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Button>

              <ul className="mt-5 sm:mt-6 space-y-2 sm:space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 sm:gap-2.5">
                    <Check className={`size-3.5 sm:size-4 mt-0.5 shrink-0 ${plan.popular ? "text-primary" : "text-primary"}`} strokeWidth={2.5} />
                    <span className={`text-xs sm:text-sm ${plan.popular ? "text-background/70" : "text-muted-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
