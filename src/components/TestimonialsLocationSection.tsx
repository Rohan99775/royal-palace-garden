"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  MapPin,
  Train,
  Clock,
  Phone,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Navigation,
  ShieldCheck,
} from "lucide-react";
import { TESTIMONIALS, VENUE_INFO } from "@/data/venueData";
import { MandalaWatermark } from "./RoyalMotifs";

export function TestimonialsLocationSection() {
  const [activeReview, setActiveReview] = useState(0);

  const prevReview = () =>
    setActiveReview(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  const nextReview = () =>
    setActiveReview((prev) => (prev + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeReview];

  return (
    <section
      id="location"
      className="relative py-24 sm:py-32 bg-[#F3ECE1] overflow-hidden"
    >
      <MandalaWatermark
        className="w-[460px] h-[460px] -bottom-28 -right-32 absolute"
        opacity={0.05}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Family Reviews & Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#FAF6F0] border border-[#C59B27]/40 p-7 sm:p-10 shadow-[0_20px_50px_-24px_rgba(28,25,23,0.2)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[#B8860B] font-semibold">
                    Words from Sehore Families
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#2C1810]">
                    Cherished by{" "}
                    <span className="italic text-[#4A0E1C]">180+ Families</span>
                  </h2>
                </div>

                {/* 4.4 Rating Crest */}
                <div className="rounded-2xl bg-[#F3ECE1] border border-[#C59B27]/45 px-4 py-2.5 text-center">
                  <div className="flex items-center justify-center gap-1 text-[#C59B27]">
                    <Star className="w-4 h-4 fill-[#C59B27]" />
                    <span className="font-editorial text-2xl font-bold text-[#1C1917]">
                      {VENUE_INFO.rating}
                    </span>
                    <span className="text-xs text-[#57534E]">/ 5</span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#57534E]">
                    Verified Guest Rating
                  </p>
                </div>
              </div>

              {/* Active Testimonial Card */}
              <div className="mt-8 relative min-h-[250px] flex flex-col justify-between rounded-2xl bg-[#F3ECE1]/65 border border-[#C59B27]/25 p-6 sm:p-7">
                <Quote className="w-9 h-9 text-[#C59B27]/35 mb-3" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.32 }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-[#C59B27]">
                        {Array.from({ length: current.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#C59B27]" />
                        ))}
                      </div>
                      <span className="rounded-full bg-[#4A0E1C] text-[#F3DE9D] px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                        {current.highlightTag}
                      </span>
                    </div>

                    <p className="font-editorial italic text-xl sm:text-2xl text-[#1C1917] leading-relaxed">
                      &ldquo;{current.quote}&rdquo;
                    </p>

                    <div className="mt-6 pt-4 border-t border-[#C59B27]/25 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-[#1C1917]">
                          {current.familyName}
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {current.eventType} • {current.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Carousel Controls + Quick Praise Pills */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveReview(idx)}
                    aria-label={`Read review by ${t.familyName}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeReview
                        ? "w-8 bg-[#C59B27]"
                        : "w-2 bg-[#C59B27]/35 hover:bg-[#C59B27]/65"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-[#C59B27]/45 bg-[#FAF6F0] hover:bg-[#4A0E1C] hover:text-[#FAF6F0] text-[#2C1810] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-[#C59B27]/45 bg-[#FAF6F0] hover:bg-[#4A0E1C] hover:text-[#FAF6F0] text-[#2C1810] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Royal Location & Station Road Connectivity Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="lg:col-span-6 relative rounded-3xl bg-gradient-to-br from-[#4A0E1C] via-[#5C1424] to-[#3A0A16] text-[#FAF6F0] p-7 sm:p-10 royal-double-border overflow-hidden flex flex-col justify-between shadow-[0_25px_60px_-20px_rgba(74,14,28,0.45)]"
          >
            <MandalaWatermark
              className="w-80 h-80 -top-24 -right-24 absolute"
              color="#D4AF37"
              opacity={0.07}
            />

            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] font-semibold">
                Location &amp; Connectivity Advantage
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#FAF6F0]">
                Heart of Station Road,{" "}
                <span className="italic text-[#E8D59B]">Sehore</span>
              </h2>

              {/* Distance Highlight Callout */}
              <div className="mt-6 rounded-2xl bg-[#340813]/75 border border-[#D4AF37]/40 p-4 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C59B27] to-[#D4AF37] text-[#23120B] flex items-center justify-center shrink-0 shadow-md">
                  <Train className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] font-semibold">
                    Unmatched Outstation Guest Arrival
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#FAF6F0] mt-0.5">
                    {VENUE_INFO.landmark}
                  </p>
                </div>
              </div>

              {/* Address, Hours, Phone List */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#E8D59B]/75">
                      Estate Address
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#FAF6F0]/92 mt-0.5 leading-relaxed">
                      {VENUE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#E8D59B]/75">
                        Visiting Hours
                      </p>
                      <p className="text-sm text-[#FAF6F0]/92 mt-0.5">
                        {VENUE_INFO.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#E8D59B]/75">
                        Direct Inquiry Desk
                      </p>
                      <a
                        href={`tel:${VENUE_INFO.phoneRaw}`}
                        className="text-sm font-semibold text-[#F3DE9D] hover:underline mt-0.5 block"
                      >
                        {VENUE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Landmark Distance Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "2 Mins • Sehore Railway Station",
                  "Near Moti Baba Mandir",
                  "Free On-Site Parking",
                  "Wheelchair Accessible",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0]/8 border border-[#D4AF37]/30 px-3 py-1 text-[11px] text-[#E8D59B]"
                  >
                    <Navigation className="w-3 h-3 text-[#D4AF37]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="relative z-10 mt-8 pt-6 border-t border-[#D4AF37]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <a
                href={VENUE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B88D1D] via-[#D4AF37] to-[#C59B27] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#17120A] shadow-lg"
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <span className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#E8D59B]/80">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                Alcohol-Free Family Estate
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
