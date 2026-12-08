"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Building2,
  Users,
  Layers,
  Car,
  Star,
} from "lucide-react";
import { FloatingGoldDust, MagneticGoldButton } from "./RoyalMotifs";
import { VENUE_INFO } from "@/data/venueData";

const TRUST_METRICS = [
  { icon: Users, label: "300–400+ Guest Capacity" },
  { icon: Building2, label: "9,000 Sq. Ft. Banquet Hall" },
  { icon: Layers, label: "Multiple Ceremony Stages" },
  { icon: Car, label: "On-Site Rooms & Parking" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth slow parallax zoom and gentle drift on scroll
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0C0907]"
    >
      {/* Full-bleed Palace Wedding Garden Backdrop with Parallax Zoom */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-palace-lawn.jpg"
          alt="The Royal Palace Garden Sehore illuminated wedding lawn and floral mandap at dusk"
          className="w-full h-full object-cover object-center"
        />
        {/* Lighter, Airy Warm Vignette Letting Palace Lights & Garden Shine Through */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14, 10, 8, 0.25) 0%, rgba(14, 10, 8, 0.42) 48%, rgba(14, 10, 8, 0.55) 100%)",
          }}
        />
        {/* Soft Localized Radial Backdrop Behind Center Typography Only */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 46%, rgba(12, 9, 7, 0.48) 0%, rgba(12, 9, 7, 0.15) 65%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Subtle Floating Gold Dust Particles */}
      <FloatingGoldDust />

      {/* Centerpiece Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-32 pb-16 max-w-5xl mx-auto"
      >
        {/* Top Eyebrow Badge — Dark Espresso-Obsidian Pill (>7:1 Contrast) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#16110E]/90 backdrop-blur-md px-4 sm:px-5 py-2 mb-7 shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F5D77F]" />
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#F5D77F]">
            Sehore&apos;s Premier Wedding &amp; Banquet Destination
          </span>
        </motion.div>

        {/* Grand Editorial Serif Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-medium tracking-[0.015em] leading-[1.06] text-[#FFFDF9] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
        >
          Celebrate Your Forever in{" "}
          <span
            className="italic font-normal text-[#F3C65F] block sm:inline"
            style={{ textShadow: "0 2px 14px rgba(0, 0, 0, 0.9)" }}
          >
            Royal Grandeur
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-[#F5EFE6] font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]"
        >
          Spacious open marriage lawns, a{" "}
          <span className="text-[#F5D77F] font-semibold">
            9,000 sq. ft. indoor banquet hall
          </span>
          , multiple ceremonial stages, and on-site guest stays — steps from{" "}
          <span className="text-[#F5D77F] font-semibold">
            Sehore Railway Station
          </span>
          .
        </motion.p>

        {/* Rating Micro-Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5EFE6] tracking-wide drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]"
        >
          <span className="inline-flex items-center gap-0.5 text-[#F3C65F]">
            {[1, 2, 3, 4].map((s) => (
              <Star key={s} className="w-3.5 h-3.5 fill-[#F3C65F]" />
            ))}
            <Star className="w-3.5 h-3.5 fill-[#F3C65F]/65" />
          </span>
          <span>{VENUE_INFO.ratingBadge}</span>
        </motion.div>

        {/* Dual Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticGoldButton
            href="#book-date"
            variant="gold"
            className="bg-[#D4AF37]! bg-none! hover:bg-[#E0BC4B]! text-[#1A0F0A]! font-bold! border-[#F5D77F]/70!"
          >
            <span>Inquire &amp; Check Dates</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticGoldButton>

          <MagneticGoldButton
            href="#spaces"
            variant="glass"
            className="bg-[#140F0C]/80! backdrop-blur-md border-[#E5C158]/60! text-[#FFFDF9]! font-semibold! hover:bg-[#140F0C]! hover:border-[#F3C65F]!"
          >
            <span>Explore Venue Spaces</span>
          </MagneticGoldButton>
        </motion.div>
      </motion.div>

      {/* Bottom Glassmorphic Trust Bar */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.65 }}
        className="relative z-20 px-4 sm:px-6 pb-7 sm:pb-9"
      >
        <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-full border border-[#D4AF37]/45 bg-[#FFFCF7]/90 backdrop-blur-xl px-5 sm:px-8 py-4 shadow-[0_20px_50px_-15px_rgba(52,8,19,0.45)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-0 lg:divide-x divide-[#C59B27]/30">
            {TRUST_METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-start sm:justify-center gap-2.5 lg:px-4"
                >
                  <span className="w-8 h-8 rounded-full bg-[#4A0E1C] border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#F3DE9D]" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#2C1810]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
