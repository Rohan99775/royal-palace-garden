"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Lock,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { RoyalMonogram } from "./RoyalMotifs";
import { VENUE_INFO } from "@/data/venueData";

export function Footer({ onOpenOwner }: { onOpenOwner: () => void }) {
  return (
    <footer className="relative bg-[#4A0E1C] text-[#FAF6F0] overflow-hidden">
      {/* Ornate Gold Filigree Top Border */}
      <div className="w-full h-1 bg-gradient-to-r from-[#4A0E1C] via-[#D4AF37] to-[#4A0E1C]" />
      <div className="w-full h-px mt-1 bg-gradient-to-r from-transparent via-[#C59B27]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <RoyalMonogram size={48} light />
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
                  {VENUE_INFO.name}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  Sehore, Madhya Pradesh
                </p>
              </div>
            </div>

            <p className="mt-4 font-editorial italic text-lg text-[#E8D59B]/90">
              &ldquo;{VENUE_INFO.tagline}&rdquo;
            </p>

            <p className="mt-3 text-sm text-[#FAF6F0]/72 leading-relaxed max-w-md">
              Spacious open marriage lawns, a ~9,000 sq. ft. indoor banquet
              hall, multiple ceremonial stages, covered dining sheds, and
              on-site guest suites — 2 minutes from Sehore Railway Station.
            </p>

            {/* House Guidelines Pill */}
            <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl bg-[#340813]/80 border border-[#C59B27]/35 px-4 py-3 max-w-md">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <p className="text-xs text-[#E8D59B]/88 leading-relaxed">
                <strong className="text-[#F3DE9D] font-semibold">
                  House Guidelines:
                </strong>{" "}
                {VENUE_INFO.premisesNote}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold mb-4">
              Explore The Estate
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/80">
              {[
                { label: "The Royal Experience", href: "#the-estate" },
                { label: "Spaces & Ceremonial Stages", href: "#spaces" },
                { label: "Catering & Decor Packages", href: "#catering" },
                { label: "Celebration Gallery", href: "#gallery" },
                { label: "Location & Reviews", href: "#location" },
                { label: "Check Date Availability", href: "#book-date" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#E8D59B] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#C59B27]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Direct Links */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold mb-4">
              Visit &amp; Contact Desk
            </h4>
            <div className="space-y-3.5 text-sm text-[#FAF6F0]/82">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <p className="leading-relaxed">{VENUE_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <p>{VENUE_INFO.hours}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:${VENUE_INFO.phoneRaw}`}
                  className="font-semibold text-[#F3DE9D] hover:underline"
                >
                  {VENUE_INFO.phoneLocal} ({VENUE_INFO.phoneDisplay})
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${VENUE_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/18 border border-[#D4AF37]/40 px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#FAF6F0] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${VENUE_INFO.phoneRaw}?text=${encodeURIComponent(
                  "Namaste! I would like to inquire about booking The Royal Palace Garden, Sehore."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] hover:brightness-105 border border-[#F0D98A]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#23120B] transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Subtle Owner Portal Access */}
        <div className="mt-14 pt-6 border-t border-[#C59B27]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/60">
          <p>
            © 2026 {VENUE_INFO.name}, Sehore, MP. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwner}
              className="inline-flex items-center gap-1.5 text-[#E8D59B]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Owner Portal (Quick View)</span>
            </button>
            <span className="text-[#C59B27]/40">•</span>
            <Link
              href="/owner"
              className="inline-flex items-center gap-1 text-[#E8D59B]/80 hover:text-[#D4AF37] transition-colors"
            >
              <span>Full Owner Dashboard</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
