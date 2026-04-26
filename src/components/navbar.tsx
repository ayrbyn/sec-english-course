"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/data";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const { brand, nav } = siteData;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-sm border-b border-border/50" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 lg:px-8">
        <a href="#" className="flex items-center gap-2 sm:gap-2.5 group" id="logo-link">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm shadow-md transition-transform group-hover:scale-105">
            S
          </div>
          <span className="text-sm sm:text-base font-bold tracking-tight text-foreground hidden sm:inline">
            {brand.shortName}
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground rounded-lg hover:bg-accent/50"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button
            className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-5 h-9 text-sm font-semibold cursor-pointer shadow-md transition-transform hover:scale-[1.02]"
            id="nav-cta"
          >
            {nav.cta}
          </Button>
        </div>

        <button
          className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-accent/50 transition-colors focus:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
          id="mobile-menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <div className="flex flex-col justify-between w-5 h-[14px]">
            <span
              className={`bg-foreground h-[2px] w-full rounded-full transition-all duration-300 origin-center ${
                mobileOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`bg-foreground h-[2px] w-full rounded-full transition-all duration-300 ${
                mobileOpen ? "opacity-0 translate-x-3" : ""
              }`}
            />
            <span
              className={`bg-foreground h-[2px] w-full rounded-full transition-all duration-300 origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu — slide down */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out origin-top ${
          mobileOpen ? "max-h-[400px] opacity-100 shadow-xl shadow-foreground/5" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass border-t border-border/50 px-5 sm:px-6 py-5 space-y-1 rounded-b-2xl">
          {nav.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`block px-4 py-3 text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-accent/40 rounded-xl transition-all duration-300 ${
                mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div 
            className={`pt-4 border-t border-border/50 mt-4 transition-all duration-300 ${
              mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: mobileOpen ? `${nav.links.length * 50}ms` : "0ms" }}
          >
            <Button className="w-full bg-foreground hover:bg-foreground/90 text-background rounded-full h-12 text-base font-semibold cursor-pointer shadow-md transition-transform active:scale-95" id="mobile-cta">
              {nav.cta}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
