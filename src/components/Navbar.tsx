"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, CalendarCheck, Phone } from "lucide-react";
import { RoyalMonogram } from "./RoyalMotifs";
import { VENUE_INFO } from "@/data/venueData";

const NAV_LINKS = [
  { label: "The Estate", href: "#the-estate" },
  { label: "Spaces & Stages", href: "#spaces" },
  { label: "Catering & Decor", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full transition-all duration-500 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 backdrop-blur-md border border-[#C59B27]/35 ${
            scrolled
              ? "bg-[#FFFCF7]/94 shadow-[0_18px_45px_-15px_rgba(74,14,28,0.18)]"
              : "bg-[#FFFCF7]/88 shadow-[0_12px_32px_-14px_rgba(44,24,16,0.22)]"
          }`}
        >
          {/* Left: Custom RPG Monogram + Serif Wordmark */}
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <RoyalMonogram size={40} light={false} />
            <div className="leading-tight whitespace-nowrap">
              <span className="block font-editorial text-lg sm:text-xl font-semibold tracking-wide text-[#2C1810] group-hover:text-[#4A0E1C] transition-colors">
                {VENUE_INFO.name}
              </span>
              <span className="hidden sm:block text-[10px] tracking-[0.22em] uppercase text-[#B8860B] font-medium">
                Sehore • Royal Hospitality
              </span>
            </div>
          </a>

          {/* Center: Clean Single-Line Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap text-xs uppercase tracking-[0.14em] font-medium text-[#2C1810]/90 hover:text-[#4A0E1C] transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#B8860B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Primary Antique Gold CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#book-date"
              className="btn-gold-shimmer hidden md:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#23120B] border border-[#E8D59B]/70 shadow-[0_6px_20px_-4px_rgba(197,155,39,0.55)] hover:brightness-105 transition-all"
            >
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Check Date Availability</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C59B27]/45 bg-[#F3ECE1]/80 text-[#2C1810] hover:border-[#B8860B] hover:text-[#4A0E1C] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Royal Ivory & Gold Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#340813]/55 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[84%] max-w-sm bg-[#FAF6F0] border-l border-[#C59B27]/45 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C59B27]/30">
                  <div className="flex items-center gap-2.5">
                    <RoyalMonogram size={38} light={false} />
                    <div>
                      <p className="font-editorial text-lg font-semibold text-[#2C1810]">
                        {VENUE_INFO.name}
                      </p>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#B8860B]">
                        Station Road, Sehore
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 rounded-full border border-[#C59B27]/45 flex items-center justify-center text-[#2C1810] bg-[#F3ECE1]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-editorial text-2xl text-[#2C1810] hover:text-[#4A0E1C] py-2.5 border-b border-[#C59B27]/20 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-[#C59B27]/30">
                <a
                  href="#book-date"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold-shimmer w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#23120B] shadow-md"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Check Date Availability
                </a>

                <a
                  href={`tel:${VENUE_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#4A0E1C] border border-[#C59B27]/45 bg-[#F3ECE1]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
                  Call {VENUE_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
