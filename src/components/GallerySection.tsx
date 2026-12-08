"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/venueData";

const FALLBACK_IMAGE = "/images/hero-palace-lawn.jpg";

// Exact gap-free bento grid layout for 8 items in a 3-column desktop grid (12 cells = 4 complete rows):
// Row 1: g1 (col-span-2) + g2 (col 3, row-span-2)
// Row 2: g3 "Starlit Fairy-Light Garden Reception" (col-span-2) + g2 continues in col 3
// Row 3: g4 (1 col) + g5 (1 col) + g6 (1 col)
// Row 4: g7 (col-span-2) + g8 (1 col)
const DESKTOP_BENTO_SPANS: Record<string, string> = {
  g1: "lg:col-span-2",
  g2: "lg:row-span-2",
  g3: "lg:col-span-2",
  g4: "lg:col-span-1",
  g5: "lg:col-span-1",
  g6: "lg:col-span-1",
  g7: "lg:col-span-2",
  g8: "lg:col-span-1",
};

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const isFilteredView = selectedCategory !== "All";

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 bg-[#FAF6F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#B8860B] font-semibold">
            Curated Visual Gallery
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-[#2C1810]">
            Glimpses of{" "}
            <span className="italic text-[#4A0E1C]">Celebrations Past</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#66554C] leading-relaxed">
            From candlelit floral mandaps and starlit lawn receptions to our
            chandelier-adorned banquet hall — click any photograph to view in
            full editorial detail.
          </p>
        </motion.div>

        {/* Framer Motion Shared-Layout Filter Pills */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-3xl sm:rounded-full bg-[#F3ECE1] border border-[#C59B27]/35">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#23120B] font-semibold"
                      : "text-[#66554C] hover:text-[#2C1810]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C59B27] via-[#DFC066] to-[#C59B27] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gap-Free Editorial Bento Grid */}
        <motion.div
          layout
          className={`mt-12 grid grid-cols-1 sm:grid-cols-2 ${
            isFilteredView ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-5 sm:gap-6 auto-rows-[260px] sm:auto-rows-[280px]`}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const spanClasses = isFilteredView
                ? ""
                : DESKTOP_BENTO_SPANS[item.id] ?? "";

              return (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-[#C59B27]/35 bg-[#4A0E1C] text-left cursor-pointer shadow-[0_14px_35px_-16px_rgba(74,14,28,0.28)] ${spanClasses}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = "true";
                        img.src = FALLBACK_IMAGE;
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Warm Velvet Maroon Editorial Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#340813]/90 via-[#4A0E1C]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {/* Inner Gold Hairline Frame on Hover */}
                  <div className="absolute inset-3 rounded-xl border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/55 transition-colors duration-400 pointer-events-none" />

                  {/* Expand Icon */}
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#4A0E1C]/80 backdrop-blur-md border border-[#D4AF37]/55 text-[#F3DE9D] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <Expand className="w-4 h-4" />
                  </span>

                  {/* Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#E8D59B] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-medium text-[#FAF6F0] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#FAF6F0]/80 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[90] bg-[#340813]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-[#4A0E1C] border border-[#D4AF37]/50 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#340813]/85 border border-[#D4AF37]/50 text-[#FAF6F0] hover:bg-[#C59B27] hover:text-[#23120B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Controls */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#340813]/85 border border-[#D4AF37]/50 text-[#FAF6F0] hover:bg-[#C59B27] hover:text-[#23120B] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#340813]/85 border border-[#D4AF37]/50 text-[#FAF6F0] hover:bg-[#C59B27] hover:text-[#23120B] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="relative bg-[#26060E] flex items-center justify-center max-h-[72vh] overflow-hidden">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = "true";
                      img.src = FALLBACK_IMAGE;
                    }
                  }}
                  className="w-full h-full max-h-[72vh] object-contain"
                />
              </div>

              <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C59B27]/35">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                    {activeLightboxItem.category}
                  </span>
                  <h4 className="font-editorial text-2xl sm:text-3xl text-[#FAF6F0] mt-0.5">
                    {activeLightboxItem.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#FAF6F0]/80 mt-1">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <div className="text-xs tracking-[0.18em] uppercase text-[#E8D59B]/80 shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
