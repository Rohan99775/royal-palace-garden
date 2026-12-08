"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Sparkles,
  Check,
  Clock,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { CATERING_TIERS } from "@/data/venueData";
import { MandalaWatermark, OrnamentalDivider } from "./RoyalMotifs";

export function CateringSection() {
  const [activeTierId, setActiveTierId] = useState(CATERING_TIERS[1].id);
  const activeTier =
    CATERING_TIERS.find((t) => t.id === activeTierId) ?? CATERING_TIERS[1];

  return (
    <section
      id="catering"
      className="relative py-24 sm:py-32 bg-[#F3ECE1] overflow-hidden"
    >
      <MandalaWatermark
        className="w-[480px] h-[480px] top-12 -left-40 absolute"
        opacity={0.055}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8860B] font-semibold">
            Catering, Decor &amp; Flexible Packages
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-[#2C1810]">
            Royal Feasts &amp;{" "}
            <span className="italic text-[#4A0E1C]">
              Tailored Celebrations
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Delight your guests with our celebrated in-house Shahi hospitality
            or enjoy complete freedom to bring your family&apos;s trusted
            caterers and decorators.
          </p>
        </motion.div>

        {/* Flexible Vendor Policy & Rental Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/45 p-5 sm:p-6 shadow-[0_12px_35px_-18px_rgba(28,25,23,0.18)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 divide-y md:divide-y-0 md:divide-x divide-[#C59B27]/25">
            <div className="flex items-start gap-3.5 pt-1 md:pt-0">
              <span className="w-10 h-10 rounded-full bg-[#4A0E1C] text-[#F3DE9D] flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                  In-House Culinary Team
                </h3>
                <p className="text-xs sm:text-[13px] text-[#57534E] mt-0.5 leading-relaxed">
                  Curated breakfast, festive vegetarian thalis, and Mughlai
                  banquet menus.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-5">
              <span className="w-10 h-10 rounded-full bg-[#4A0E1C] text-[#F3DE9D] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                  Outside Vendors Welcome
                </h3>
                <p className="text-xs sm:text-[13px] text-[#57534E] mt-0.5 leading-relaxed">
                  Bring your own preferred family caterers, halwais, florists,
                  and wedding planners.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-5">
              <span className="w-10 h-10 rounded-full bg-[#4A0E1C] text-[#F3DE9D] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                  Flexible Space Rentals
                </h3>
                <p className="text-xs sm:text-[13px] text-[#57534E] mt-0.5 leading-relaxed">
                  Available in Hourly, Half-Day, and Full-Day exclusive estate
                  booking slots.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Framer Motion Shared-Layout Menu Tabs */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-2 p-2 rounded-3xl sm:rounded-full bg-[#FAF6F0] border border-[#C59B27]/40 shadow-sm">
            {CATERING_TIERS.map((tier) => {
              const isActive = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTierId(tier.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-[13px] tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#FAF6F0] font-semibold"
                      : "text-[#66554C] hover:text-[#4A0E1C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4A0E1C] via-[#5C1424] to-[#4A0E1C] border border-[#D4AF37]/50 shadow-md"
                    />
                  )}
                  <span className="relative z-10">{tier.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Menu Preview Card */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-[#FAF6F0] border border-[#C59B27]/40 p-5 sm:p-8 lg:p-10 shadow-[0_25px_60px_-25px_rgba(74,14,28,0.16)]"
            >
              {/* Left Editorial Image & Pricing Card */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#C59B27]/35">
                  <img
                    src={activeTier.image}
                    alt={activeTier.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#340813]/85 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#4A0E1C]/90 backdrop-blur-md border border-[#D4AF37]/55 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F3DE9D]">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    {activeTier.badge}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
                    <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F3DE9D]">
                      {activeTier.priceTag}
                    </p>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#FAF6F0]/80 mt-0.5">
                      {activeTier.priceNote}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F3ECE1]/85 border border-[#C59B27]/30 p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C59B27] font-semibold mb-1.5">
                    Bespoke Family Customization
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed italic">
                    All menus and decor packages are customizable to your
                    family&apos;s traditions, regional preferences (including
                    pure Jain &amp; Sattvik preparations), and guest count.
                  </p>
                </div>
              </div>

              {/* Right Detailed Culinary / Rental Menu */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                    {activeTier.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                    {activeTier.summary}
                  </p>

                  <div className="mt-7 space-y-6">
                    {activeTier.courses.map((course) => (
                      <div
                        key={course.heading}
                        className="rounded-2xl bg-[#F3ECE1]/55 border border-[#C59B27]/25 p-5"
                      >
                        <h4 className="font-editorial text-xl font-semibold text-[#4A0E1C] flex items-center gap-2">
                          <span className="w-2 h-2 rotate-45 bg-[#C59B27]" />
                          {course.heading}
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {course.items.map((dish) => (
                            <li
                              key={dish}
                              className="flex items-start gap-2.5 text-sm text-[#1C1917]/88"
                            >
                              <Check className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                              <span>{dish}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#C59B27]/25 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#book-date"
                    className="btn-gold-shimmer inline-flex items-center gap-2 rounded-full bg-[#4A0E1C] text-[#FAF6F0] border border-[#C59B27]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#5C1424] transition-colors"
                  >
                    <span>Request Custom Menu Quote</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </a>
                  <span className="text-xs text-[#57534E]">
                    Tasting &amp; venue tour available by appointment
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <OrnamentalDivider className="mt-20" />
      </div>
    </section>
  );
}
