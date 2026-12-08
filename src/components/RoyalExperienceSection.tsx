"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Train, Layers, Building, HeartHandshake } from "lucide-react";
import {
  JharokhaArchOverlay,
  MandalaWatermark,
  OrnamentalDivider,
} from "./RoyalMotifs";
import { CORE_PILLARS, VENUE_INFO } from "@/data/venueData";

const PILLAR_ICONS = [Train, Layers, Building, HeartHandshake];

export function RoyalExperienceSection() {
  return (
    <section
      id="the-estate"
      className="relative py-24 sm:py-32 bg-[#FAF6F0] overflow-hidden"
    >
      {/* Subtle 5% Opacity Mandala Filigree Watermark */}
      <MandalaWatermark
        className="w-[520px] h-[520px] -top-28 -right-40 absolute"
        opacity={0.055}
      />
      <MandalaWatermark
        className="w-[420px] h-[420px] bottom-10 -left-36 absolute"
        opacity={0.045}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric 2-Column Editorial Story (Willow Creek Estate Pacing) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Jharokha Arch Framed Primary Image + Overlapping Hospitality Detail */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative pb-12 sm:pb-16 pr-4 sm:pr-12"
          >
            {/* Primary Arched Image */}
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[220px] rounded-b-2xl shadow-[0_30px_70px_-20px_rgba(74,14,28,0.28)] border border-[#C59B27]/45 bg-[#4A0E1C]">
                <img
                  src="/images/story-arch-mandap.jpg"
                  alt="Rajasthani arched mandap decorated with jasmine and marigold flowers at The Royal Palace Garden"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A0E1C]/35 via-transparent to-transparent" />
              </div>

              {/* Delicate Gold Jharokha Arch Filigree Overlay */}
              <JharokhaArchOverlay
                className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)]"
                color="#C59B27"
              />

              {/* Floating Sehore Families Rating Emblem */}
              <div className="absolute -top-4 -left-2 sm:-left-6 bg-[#4A0E1C] text-[#FAF6F0] rounded-2xl px-4 py-3 border border-[#D4AF37]/65 shadow-xl">
                <div className="flex items-center gap-1.5 text-[#D4AF37]">
                  <Star className="w-4 h-4 fill-[#D4AF37]" />
                  <span className="font-editorial text-xl font-semibold text-[#FAF6F0]">
                    {VENUE_INFO.rating}
                  </span>
                  <span className="text-xs text-[#E8D59B]/80">/ 5</span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#E8D59B]/90 mt-0.5">
                  {VENUE_INFO.reviewCount} Sehore Families
                </p>
              </div>

              {/* Overlapping Secondary Editorial Detail Photo */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="absolute -bottom-6 -right-2 sm:-right-8 w-44 sm:w-56 aspect-[4/3] rounded-2xl overflow-hidden border-[3px] border-[#FAF6F0] shadow-[0_22px_45px_-12px_rgba(44,24,16,0.35)] ring-1 ring-[#C59B27]/50 bg-[#4A0E1C]"
              >
                <img
                  src="/images/story-hospitality-detail.jpg"
                  alt="Traditional royal Indian brass welcome thali with marigold flowers and glowing diyas"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Serif Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8860B] font-semibold mb-3">
              The Royal Experience
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-[#2C1810]">
              Where Timeless Indian Traditions Meet{" "}
              <span className="italic text-[#4A0E1C]">Royal Celebrations</span>
            </h2>

            <div className="w-20 h-px bg-gradient-to-r from-[#C59B27] to-transparent my-6" />

            <p className="text-base sm:text-lg leading-relaxed text-[#57534E] font-light">
              Nestled on Station Road near Moti Baba Mandir in Subeshnagar,{" "}
              <strong className="font-medium text-[#1C1917]">
                The Royal Palace Garden
              </strong>{" "}
              was envisioned as Sehore&apos;s gracious gathering estate — a place
              where ancestral wedding customs, joyful Sangeet nights, and
              dignified family hospitality unfold with effortless majesty.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#57534E]">
              Whether welcoming a grand 400-guest Baraat beneath starlit fairy
              lights or hosting an intimate morning Haldi beneath our covered
              pavilions, every corner of our alcohol-free estate is designed
              around your family&apos;s comfort, sacred timing, and peace of
              mind.
            </p>

            {/* Editorial Quote Callout */}
            <div className="mt-7 pl-5 border-l-2 border-[#C59B27]/75 py-1">
              <p className="font-editorial italic text-xl sm:text-2xl text-[#4A0E1C] leading-snug">
                &ldquo;Just two minutes from Sehore Railway Station — so every
                cherished relative arrives rested, smiling, and right on time
                for the Muhurat.&rdquo;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em] text-[#66554C]">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C59B27]" />
                {VENUE_INFO.hours}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4A0E1C]" />
                Alcohol-Free Family Premises
              </span>
            </div>
          </motion.div>
        </div>

        {/* Ornamental Divider */}
        <OrnamentalDivider className="my-20" />

        {/* 4 Core Pillars Grid */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C59B27] font-semibold">
            Loved by 180+ Sehore Families
          </p>
          <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#1C1917] font-medium">
            Four Pillars of Unhurried Grandeur
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="group relative rounded-2xl bg-[#F3ECE1]/70 hover:bg-[#FAF6F0] p-7 border border-[#C59B27]/30 hover:border-[#C59B27]/75 transition-all duration-400 hover:-translate-y-1 shadow-[0_10px_30px_-18px_rgba(28,25,23,0.18)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="w-11 h-11 rounded-full bg-[#4A0E1C] text-[#F3DE9D] flex items-center justify-center border border-[#D4AF37]/55 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-editorial text-2xl italic text-[#C59B27]/75">
                    {pillar.number}
                  </span>
                </div>

                <span className="inline-block text-[10px] uppercase tracking-[0.18em] text-[#C59B27] font-semibold mb-2">
                  {pillar.highlight}
                </span>

                <h4 className="font-editorial text-2xl font-semibold text-[#1C1917] leading-snug mb-3">
                  {pillar.title}
                </h4>

                <p className="text-sm leading-relaxed text-[#57534E]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
