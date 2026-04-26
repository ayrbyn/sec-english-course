"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import {
  ArrowLeft,
  GraduationCap,
  Award,
  Briefcase,
  Globe,
  Lightbulb,
  MessageCircle,
} from "lucide-react";

interface TeacherData {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  fullBio: string;
  education: string;
  certifications: string[];
  specializations: string[];
  experience: number;
  languages: string[];
  funFact: string;
}

export function TeacherProfilePage({ teacher }: { teacher: TeacherData }) {
  const revealRef = useReveal();

  return (
    <div ref={revealRef} className="min-h-screen bg-background">
      {/* Sticky back nav */}
      <nav className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <Link
            href="/#teachers"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Kembali
          </Link>
        </div>
      </nav>

      {/* Hero section */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Photo */}
            <div
              className="lg:col-span-4 opacity-0"
              style={{
                animation:
                  "scale-in 0.8s cubic-bezier(0.22,1,0.36,1) 0.2s forwards",
              }}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-8">
              <div
                className="opacity-0"
                style={{
                  animation:
                    "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.3s forwards",
                }}
              >
                <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-2">
                  Pengajar SEC
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                  {teacher.name}
                </h1>
                <p className="mt-2 text-base sm:text-lg text-muted-foreground">
                  {teacher.role}
                </p>
              </div>

              {/* Quick stats */}
              <div
                className="mt-6 sm:mt-8 flex flex-wrap gap-4 sm:gap-6 opacity-0"
                style={{
                  animation:
                    "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.5s forwards",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Briefcase className="size-4" />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-foreground">
                      {teacher.experience}+
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      Tahun pengalaman
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Award className="size-4" />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-foreground">
                      {teacher.certifications.length}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      Sertifikasi
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Globe className="size-4" />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-foreground">
                      {teacher.languages.length}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      Bahasa
                    </p>
                  </div>
                </div>
              </div>

              {/* Full bio */}
              <div
                className="mt-8 sm:mt-10 opacity-0"
                style={{
                  animation:
                    "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.6s forwards",
                }}
              >
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {teacher.fullBio}
                </p>
              </div>

              {/* CTA */}
              <div
                className="mt-8 flex flex-col sm:flex-row gap-3 opacity-0"
                style={{
                  animation:
                    "slide-up-fade 0.8s cubic-bezier(0.22,1,0.36,1) 0.7s forwards",
                }}
              >
                <Button className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-6 h-10 text-sm font-semibold cursor-pointer group w-full sm:w-auto">
                  <MessageCircle className="mr-2 size-4" />
                  Jadwalkan Kelas dengan {teacher.name.split(" ")[0]}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-3">
            {/* Education & Certs */}
            <div className="reveal">
              <div className="flex items-center gap-2.5 mb-5">
                <GraduationCap className="size-5 text-primary" />
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  Pendidikan & Sertifikasi
                </h2>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-secondary border border-border">
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-1">
                    Pendidikan
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {teacher.education}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-2.5 px-1">
                    Sertifikasi
                  </p>
                  <div className="space-y-2">
                    {teacher.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-muted"
                      >
                        <Award className="size-3.5 text-primary shrink-0" />
                        <span className="text-sm text-foreground">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Specializations */}
            <div className="reveal reveal-delay-1">
              <div className="flex items-center gap-2.5 mb-5">
                <Briefcase className="size-5 text-primary" />
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  Spesialisasi
                </h2>
              </div>

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
                {teacher.specializations.map((spec) => (
                  <div
                    key={spec}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 cursor-default"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                      <Briefcase className="size-3.5" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages + Fun fact */}
            <div className="reveal reveal-delay-2">
              <div className="flex items-center gap-2.5 mb-5">
                <Globe className="size-5 text-primary" />
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  Bahasa
                </h2>
              </div>

              <div className="space-y-2.5 mb-8">
                {teacher.languages.map((lang) => (
                  <div
                    key={lang}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-muted"
                  >
                    <Globe className="size-3.5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{lang}</span>
                  </div>
                ))}
              </div>

              {/* Fun fact */}
              <div className="p-5 rounded-2xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2 mb-2.5">
                  <Lightbulb className="size-4 text-primary" />
                  <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary">
                    Fun Fact
                  </p>
                </div>
                <p className="text-sm text-foreground leading-relaxed italic">
                  &ldquo;{teacher.funFact}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other teachers */}
      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="text-lg sm:text-xl font-bold text-foreground mb-6 sm:mb-8 reveal">
            Pengajar lainnya
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* dynamically imported from data */}
            <OtherTeachers currentSlug={teacher.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}

function OtherTeachers({ currentSlug }: { currentSlug: string }) {
  const { siteData } = require("@/lib/data");
  const others = siteData.teachers.list.filter(
    (t: TeacherData) => t.slug !== currentSlug
  );

  return (
    <>
      {others.map((t: TeacherData, i: number) => (
        <Link
          key={t.slug}
          href={`/teachers/${t.slug}`}
          className={`reveal reveal-delay-${i + 1} group flex items-center gap-4 p-4 rounded-xl bg-background border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300`}
        >
          <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden shrink-0">
            <Image
              src={t.image}
              alt={t.name}
              fill
              sizes="64px"
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
              {t.name}
            </h3>
            <p className="text-xs text-muted-foreground truncate">{t.role}</p>
          </div>
        </Link>
      ))}
    </>
  );
}
