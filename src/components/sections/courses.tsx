"use client";

import { siteData } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export function CoursesSection() {
  const { courses } = siteData;

  return (
    <section id="courses" className="relative py-16 sm:py-20 lg:py-28 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10 sm:mb-14">
          <div className="reveal">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-3">Program Kursus</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-tight leading-[1.1]">
              {courses.headline}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-background/60 max-w-sm lg:text-right reveal reveal-delay-1">
            {courses.description}
          </p>
        </div>

        {/* Courses as a clean list */}
        <div className="divide-y divide-background/10">
          {courses.items.map((course, i) => (
            <a
              key={course.title}
              href="#pricing"
              className={`reveal reveal-delay-${i + 1} group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-6 sm:py-7 transition-all cursor-pointer`}
            >
              {/* Number */}
              <span className="text-3xl sm:text-5xl font-extrabold text-background/10 group-hover:text-primary transition-colors duration-300 shrink-0 sm:w-20">
                0{i + 1}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors duration-300 relative">
                    {course.title}
                    {/* Animated underline */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </h3>
                  <span className="text-[10px] sm:text-xs font-medium text-background/40 border border-background/15 rounded-full px-2.5 py-0.5">
                    {course.level}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-background/50 max-w-lg line-clamp-2 sm:line-clamp-none">
                  {course.description}
                </p>
              </div>

              {/* Meta + Arrow */}
              <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-background/40">
                  <span>{course.lessons} sesi</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline">{course.duration}</span>
                </div>
                <ArrowRight className="size-4 sm:size-5 text-background/20 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
