"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Maximize2,
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { VENUE_SPACES } from "@/data/venueData";
import { MandalaWatermark } from "./RoyalMotifs";

export function VenueSpacesSection() {
  const [activeId, setActiveId] = useState(VENUE_SPACES[0].id);
  const activeSpace =
    VENUE_SPACES.find((s) => s.id === activeId) ?? VENUE_SPACES[0];

  return (
    <section
      id="spaces"
      className="relative py-24 sm:py-32 bg-[#EFE5D5] text-[#2C1810] overflow-hidden"
    >
      {/* Top & bottom gold hairline borders */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/55 to-transparent" />
      <MandalaWatermark
        className="w-[560px] h-[560px] -top-24 left-1/2 -translate-x-1/2 absolute"
        color="#B8860B"
        opacity={0.055}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8860B] font-semibold">
            Spaces &amp; Ceremonial Stages
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium text-[#2C1810]">
            Architectural Venues for Every{" "}
            <span className="italic text-[#4A0E1C]">Sacred Ritual</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#66554C] leading-relaxed">
            Explore our seamlessly connected open-air marriage lawn, 9,000 sq.
            ft. indoor banquet hall, multi-stage covered dining pavilion, and
            on-site family guest suites.
          </p>
        </motion.div>

        {/* Framer Motion Shared-Layout Tabs */}
        <div className="mt-11 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-2 p-2 rounded-3xl sm:rounded-full bg-[#FAF6F0]/90 border border-[#C59B27]/40 backdrop-blur-md shadow-sm">
            {VENUE_SPACES.map((space) => {
              const isActive = space.id === activeId;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveId(space.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-[13px] tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#FAF6F0] font-semibold"
                      : "text-[#66554C] hover:text-[#4A0E1C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSpaceTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4A0E1C] via-[#5C1424] to-[#4A0E1C] border border-[#D4AF37]/50 shadow-[0_6px_20px_-4px_rgba(74,14,28,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{space.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Venue Space Showcase Card */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpace.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-3xl bg-[#FAF6F0] p-5 sm:p-8 lg:p-10 royal-double-border shadow-[0_24px_60px_-24px_rgba(74,14,28,0.18)]"
            >
              {/* Space Photograph */}
              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#C59B27]/45 bg-[#4A0E1C]">
                  <img
                    src={activeSpace.image}
                    alt={activeSpace.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#340813]/75 via-transparent to-transparent" />

                  {/* Bottom Left Overlay Tag */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A0E1C]/88 backdrop-blur-md border border-[#D4AF37]/55 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#F3DE9D]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {activeSpace.bestFor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Space Architectural Details & Specs */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
                    {activeSpace.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#2C1810]">
                    {activeSpace.name}
                  </h3>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#66554C]">
                    {activeSpace.description}
                  </p>

                  {/* 3 Spec Boxes */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#F3ECE1] border border-[#C59B27]/35 p-3.5">
                      <Users className="w-4 h-4 text-[#B8860B] mb-1.5" />
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#66554C]">
                        Capacity
                      </p>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#2C1810] mt-0.5">
                        {activeSpace.capacity}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F3ECE1] border border-[#C59B27]/35 p-3.5">
                      <Maximize2 className="w-4 h-4 text-[#B8860B] mb-1.5" />
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#66554C]">
                        Dimensions
                      </p>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#2C1810] mt-0.5">
                        {activeSpace.area}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F3ECE1] border border-[#C59B27]/35 p-3.5">
                      <Compass className="w-4 h-4 text-[#B8860B] mb-1.5" />
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#66554C]">
                        Setting
                      </p>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#2C1810] mt-0.5">
                        {activeSpace.setting}
                      </p>
                    </div>
                  </div>

                  {/* Amenities Badges */}
                  <div className="mt-6">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8860B] font-semibold mb-3">
                      Key Highlights &amp; Amenities
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeSpace.amenities.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs sm:text-[13px] text-[#2C1810]/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Quick Action */}
                <div className="mt-8 pt-6 border-t border-[#C59B27]/30 flex items-center justify-between gap-4">
                  <a
                    href="#book-date"
                    className="btn-gold-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#23120B] shadow-lg"
                  >
                    <span>Reserve This Space</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <span className="text-[11px] text-[#66554C] hidden sm:inline">
                    Combined estate bookings available
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C59B27]/55 to-transparent" />
    </section>
  );
}
