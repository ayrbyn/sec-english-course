"use client";

import { siteData } from "@/lib/data";
import { Globe, Video, MessageSquare, Music } from "lucide-react";

const socialIcons: Record<string, React.ElementType> = {
  Instagram: Globe,
  YouTube: Video,
  WhatsApp: MessageSquare,
  TikTok: Music,
};

export function Footer() {
  const { footer, brand, nav } = siteData;

  return (
    <footer id="footer" className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 py-10 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              S
            </div>
            <span className="text-base font-bold tracking-tight">{brand.shortName}</span>
          </div>

          <div className="flex flex-wrap gap-x-5 sm:gap-x-6 gap-y-2">
            {nav.links.map((link) => (
              <a key={link.href} href={link.href} className="text-xs sm:text-sm text-background/50 hover:text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex gap-2">
            {footer.social.map((social) => {
              const Icon = socialIcons[social.label] || Globe;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/10 text-background/60 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                  aria-label={social.label}
                >
                  <Icon className="size-3.5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] sm:text-xs text-background/35">{footer.copyright}</p>
          <div className="flex gap-4 sm:gap-6">
            <a href="#" className="text-[10px] sm:text-xs text-background/35 hover:text-primary transition-colors">Kebijakan Privasi</a>
            <a href="#" className="text-[10px] sm:text-xs text-background/35 hover:text-primary transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
