"use client";

import { useReveal } from "@/hooks/use-reveal";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { ApproachSection } from "@/components/sections/approach";
import { CoursesSection } from "@/components/sections/courses";
import { ConversationSection } from "@/components/sections/conversation";
import { TeachersSection } from "@/components/sections/teachers";
import { MethodSection } from "@/components/sections/method";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { PricingSection } from "@/components/sections/pricing";
import { CtaSection } from "@/components/sections/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef} className="flex flex-col flex-1">
      <Navbar />
      <main>
        <HeroSection />
        <ApproachSection />
        <CoursesSection />
        <ConversationSection />
        <TeachersSection />
        <MethodSection />
        <TestimonialsSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
