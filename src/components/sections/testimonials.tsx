"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { siteData } from "@/lib/data";
import { Star, Quote, Sparkles } from "lucide-react";

function Stars({ count, isDark = false }: { count: number; isDark?: boolean }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 sm:size-4 ${
            i < count
              ? isDark
                ? "text-accent fill-accent"
                : "text-primary fill-primary"
              : isDark
              ? "text-background/20"
              : "text-border"
          }`}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { testimonials } = siteData;
  // We expect 5 items now. Let's explicitly grab them for the bento layout.
  const [item1, item2, item3, item4, item5] = testimonials.items;

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-20 lg:py-28 bg-secondary overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16 reveal">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
              {testimonials.headline}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-sm sm:text-right">
            {testimonials.description}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Large Featured (Dark) - Spans 2 cols */}
          {item1 && (
            <div className="md:col-span-2 group relative bg-foreground text-background rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xl reveal-scale">
              <Quote className="absolute -bottom-8 -right-4 size-48 text-background/[0.04] rotate-12 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12" />
              <div className="relative z-10 h-full flex flex-col justify-between gap-8">
                <div>
                  <Stars count={item1.rating} isDark />
                  <p className="mt-6 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug tracking-tight text-background/90">
                    &ldquo;{item1.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3.5">
                  <Avatar className="h-12 w-12 border-2 border-background/20 ring-2 ring-primary/50 ring-offset-2 ring-offset-foreground">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {item1.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-background">{item1.name}</p>
                    <p className="text-sm text-background/60">{item1.role}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card 2: Square (Light) */}
          {item2 && (
            <div className="md:col-span-1 group relative bg-background rounded-3xl p-6 sm:p-8 border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-lg reveal-scale reveal-delay-1 flex flex-col justify-between gap-6">
              <div>
                <Stars count={item2.rating} />
                <p className="mt-5 text-base text-foreground/80 leading-relaxed">
                  &ldquo;{item2.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-primary/10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item2.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground text-sm">{item2.name}</p>
                  <p className="text-xs text-muted-foreground">{item2.role}</p>
                </div>
              </div>
            </div>
          )}

          {/* Card 3: Square (Light) */}
          {item3 && (
            <div className="md:col-span-1 group relative bg-background rounded-3xl p-6 sm:p-8 border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-lg reveal-scale reveal-delay-2 flex flex-col justify-between gap-6">
              <div>
                <Stars count={item3.rating} />
                <p className="mt-5 text-base text-foreground/80 leading-relaxed">
                  &ldquo;{item3.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-primary/10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item3.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground text-sm">{item3.name}</p>
                  <p className="text-xs text-muted-foreground">{item3.role}</p>
                </div>
              </div>
            </div>
          )}

          {/* Card 4: Square (Light) - Ahmad Fauzi */}
          {item4 && (
            <div className="md:col-span-1 group relative bg-background rounded-3xl p-6 sm:p-8 border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-lg reveal-scale reveal-delay-3 flex flex-col justify-between gap-6">
              <div>
                <Stars count={item4.rating} />
                <p className="mt-5 text-base text-foreground/80 leading-relaxed">
                  &ldquo;{item4.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-primary/10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item4.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground text-sm">{item4.name}</p>
                  <p className="text-xs text-muted-foreground">{item4.role}</p>
                </div>
              </div>
            </div>
          )}

          {/* Card 5: Square (Light) - New Testimonial */}
          {item5 && (
            <div className="md:col-span-1 group relative bg-background rounded-3xl p-6 sm:p-8 border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-lg reveal-scale reveal-delay-4 flex flex-col justify-between gap-6">
              <div>
                <Stars count={item5.rating} />
                <p className="mt-5 text-base text-foreground/80 leading-relaxed">
                  &ldquo;{item5.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-primary/10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item5.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-foreground text-sm">{item5.name}</p>
                  <p className="text-xs text-muted-foreground">{item5.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
