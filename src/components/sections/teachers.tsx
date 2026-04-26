"use client";

import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function TeachersSection() {
  const { teachers } = siteData;

  return (
    <section id="teachers" className="relative py-16 sm:py-20 lg:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-14 reveal">
          <div className="max-w-lg">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">Pengajar</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight text-foreground leading-[1.1]">
              {teachers.headline}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-sm md:text-right">
            {teachers.description}
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {teachers.list.map((teacher, i) => (
            <div
              key={teacher.name}
              className={`reveal-scale reveal-delay-${i + 1} group relative rounded-2xl overflow-hidden`}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Info + CTA overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <h3 className="text-base font-bold text-white">{teacher.name}</h3>
                  <p className="text-sm text-white/70 mt-0.5">{teacher.role}</p>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed line-clamp-2">
                    {teacher.bio}
                  </p>

                  {/* Profile button */}
                  <Link
                    href={`/teachers/${teacher.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm rounded-full px-4 py-2 transition-all duration-300 group/btn"
                    id={`teacher-profile-${teacher.slug}`}
                  >
                    Lihat Profil
                    <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
