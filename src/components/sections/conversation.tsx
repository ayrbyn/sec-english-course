"use client";

import Image from "next/image";
import { siteData } from "@/lib/data";
import { Check } from "lucide-react";

export function ConversationSection() {
  const { conversation } = siteData;

  return (
    <section id="conversation" className="relative py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-0 lg:grid-cols-2 items-stretch rounded-2xl overflow-hidden shadow-xl shadow-foreground/5">
          {/* Left — Image */}
          <div className="relative min-h-[280px] sm:min-h-[350px] lg:min-h-[500px] reveal-left">
            <Image
              src={conversation.image}
              alt="Kelas percakapan bahasa Inggris"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right — Content */}
          <div className="bg-secondary p-6 sm:p-8 lg:p-12 flex flex-col justify-center reveal-right">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground leading-[1.15]">
              {conversation.headline}
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {conversation.description}
            </p>

            <ul className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3">
              {conversation.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="size-4 text-primary mt-0.5 shrink-0" strokeWidth={3} />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
