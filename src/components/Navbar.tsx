"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/data/catalog";

const NAV_LINKS = [
  { href: "#home", label: "මුල් පිටුව" },
  { href: "#catalog", label: "භාණ්ඩ වර්ග" },
  { href: "#packages", label: "විශේෂ පැකේජ්" },
  { href: "#contact", label: "අප හා සම්බන්ධ වන්න" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    "ආයුබෝවන් Baby World! මට භාණ්ඩ පිළිබඳ විස්තර දැනගන්න පුළුවන්ද?"
  );

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#EC4899] text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>
            🎉 දිවයින පුරා ඩිලිවරි සම්පූර්ණයෙන්ම නොමිලේ! | අමතන්න හෝ WhatsApp:{" "}
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/70 underline-offset-2 font-semibold hover:text-[#E0F2FE] transition-colors"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </span>
        </div>
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Brand Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            >
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-[#FCE7F3] group-hover:ring-[#EC4899]/50 transition-all shadow-xs bg-white">
                <Image
                  src="/images/baby-world-logo.jpg"
                  alt="Baby World"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  <span className="text-[#2563EB]">Baby</span>{" "}
                  <span className="text-[#EC4899]">World</span>
                </span>
                <span className="text-[11px] font-medium text-slate-500 mt-0.5 hidden sm:block">
                  පැටියාගේ සෙනෙහෙවන්ත තෝතැන්න
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label="ප්‍රධාන මෙනුව"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-[#1E293B] hover:text-[#2563EB] transition-colors whitespace-nowrap relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#2563EB] after:to-[#EC4899] hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-2.5">
              <a
                href="tel:+94769482011"
                aria-label="දුරකථන ඇමතුම"
                className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E293B] hover:text-[#2563EB] px-3 py-2 rounded-full bg-[#E0F2FE]/60 hover:bg-[#E0F2FE] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#2563EB]" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#EC4899] hover:opacity-95 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 shadow-sm hover:shadow-md transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp කරන්න</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "මෙනුව වසන්න" : "මෙනුව විවෘත කරන්න"}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-[#1E293B] bg-[#E0F2FE]/60 hover:bg-[#E0F2FE] transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-sky-100 bg-white px-4 pt-3 pb-5 shadow-md">
            <nav aria-label="ජංගම මෙනුව" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-[#1E293B] hover:bg-[#E0F2FE]/60 hover:text-[#2563EB] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+94769482011"
                className="mt-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#2563EB] bg-[#E0F2FE]/50 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>අමතන්න: {WHATSAPP_DISPLAY}</span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
