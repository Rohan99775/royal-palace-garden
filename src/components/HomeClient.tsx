"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { RoyalExperienceSection } from "./RoyalExperienceSection";
import { VenueSpacesSection } from "./VenueSpacesSection";
import { CateringSection } from "./CateringSection";
import { GallerySection } from "./GallerySection";
import { TestimonialsLocationSection } from "./TestimonialsLocationSection";
import { BookingInquirySection } from "./BookingInquirySection";
import { Footer } from "./Footer";
import { OwnerPortalModal } from "./OwnerPortalModal";
import { VENUE_INFO } from "@/data/venueData";

export function HomeClient() {
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [showFloatingWhatsApp, setShowFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingWhatsApp(window.scrollY > 380);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1810]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <RoyalExperienceSection />
        <VenueSpacesSection />
        <CateringSection />
        <GallerySection />
        <TestimonialsLocationSection />
        <BookingInquirySection onOpenOwner={() => setOwnerModalOpen(true)} />
      </main>

      <Footer onOpenOwner={() => setOwnerModalOpen(true)} />

      {/* Private Owner Lead & Date Tracker Drawer */}
      <OwnerPortalModal
        open={ownerModalOpen}
        onClose={() => setOwnerModalOpen(false)}
      />

      {/* Subtle Floating Royal WhatsApp Concierge Pill (appears cleanly once scrolled past Hero Trust Bar) */}
      <AnimatePresence>
        {showFloatingWhatsApp && (
          <motion.a
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.28 }}
            href={`https://wa.me/${VENUE_INFO.phoneRaw}?text=${encodeURIComponent(
              "Namaste! I would like to inquire about wedding/event dates at The Royal Palace Garden, Sehore."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with The Royal Palace Garden"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#FFFCF7]/95 backdrop-blur-md hover:bg-[#FAF6F0] text-[#2C1810] border border-[#C59B27]/60 px-4 py-2.5 shadow-[0_14px_35px_-8px_rgba(74,14,28,0.32)] transition-transform hover:scale-105"
          >
            <span className="w-7 h-7 rounded-full bg-[#4A0E1C] flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-[#F3DE9D]" />
            </span>
            <span className="hidden sm:inline text-xs font-medium tracking-wide pr-1">
              WhatsApp Desk
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
