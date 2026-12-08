"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  User,
  Phone,
  Users,
  Utensils,
  Clock,
  FileText,
  RotateCcw,
  Lock,
} from "lucide-react";
import {
  EVENT_TYPES,
  SESSION_SLOTS,
  GUEST_COUNTS,
  CATERING_PREFERENCES,
  VENUE_INFO,
} from "@/data/venueData";
import {
  createInquiry,
  buildVenueWhatsAppUrl,
  formatReadableDate,
  type BookingInquiry,
} from "@/lib/leadsStore";
import {
  MandalaWatermark,
  OrnamentalDivider,
  RoyalMonogram,
} from "./RoyalMotifs";

export function BookingInquirySection({
  onOpenOwner,
}: {
  onOpenOwner: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [sessionSlot, setSessionSlot] = useState<string>(SESSION_SLOTS[0]);
  const [guestCount, setGuestCount] = useState<string>(GUEST_COUNTS[1]);
  const [cateringPreference, setCateringPreference] = useState<string>(
    CATERING_PREFERENCES[0]
  );
  const [specialNotes, setSpecialNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedLead, setSubmittedLead] = useState<BookingInquiry | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.replace(/[^0-9]/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }
    if (!eventDate) {
      setErrorMsg("Please choose your preferred event date.");
      return;
    }

    const saved = createInquiry({
      fullName: fullName.trim(),
      phone: phone.trim(),
      eventType,
      eventDate,
      sessionSlot,
      guestCount,
      cateringPreference,
      specialNotes: specialNotes.trim(),
    });

    setSubmittedLead(saved);
  };

  const resetForm = () => {
    setSubmittedLead(null);
    setFullName("");
    setPhone("");
    setEventDate("");
    setSpecialNotes("");
    setErrorMsg("");
  };

  return (
    <section
      id="book-date"
      className="relative py-24 sm:py-32 bg-[#F3ECE1] text-[#23120B] overflow-hidden border-t border-[#C59B27]/30"
    >
      {/* Delicate Antique Gold Mandala Watermark Filigree */}
      <MandalaWatermark
        className="w-[620px] h-[620px] -top-40 -left-48 absolute"
        color="#C59B27"
        opacity={0.12}
      />
      <MandalaWatermark
        className="w-[520px] h-[520px] -bottom-40 -right-44 absolute"
        color="#C59B27"
        opacity={0.12}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#9E7816] font-semibold">
            Begin Your Celebration
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium text-[#23120B]">
            Check Date Availability &amp;{" "}
            <span className="italic text-[#9E7816]">Request a Quote</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5C4D44] leading-relaxed">
            Share your auspicious date and guest count below. Our venue
            concierge responds swiftly with date confirmation, space options,
            and bespoke pricing.
          </p>
        </motion.div>

        {/* Royal Wedding Invitation Styled Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[28px] bg-[#FFFDF9] text-[#23120B] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(44,24,16,0.08)] border border-[#C59B27]/45 royal-double-border"
        >
          {/* Decorative Corner Gold Flourishes */}
          <span className="pointer-events-none absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#C59B27]/65 rounded-tl-md" />
          <span className="pointer-events-none absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#C59B27]/65 rounded-tr-md" />
          <span className="pointer-events-none absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#C59B27]/65 rounded-bl-md" />
          <span className="pointer-events-none absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#C59B27]/65 rounded-br-md" />

          {/* Invitation Card Crest Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <RoyalMonogram size={46} light={false} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9E7816] font-semibold">
              Royal Celebration Inquiry Card
            </p>
            <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#23120B]">
              {VENUE_INFO.name} • Sehore
            </h3>
            <OrnamentalDivider className="mt-4 max-w-xs" />
          </div>

          <AnimatePresence mode="wait">
            {submittedLead ? (
              /* Luxurious Confirmation State */
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="text-center py-4 sm:py-6"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#C59B27] to-[#D4AF37] text-[#23120B] flex items-center justify-center border-2 border-[#E8D59B] shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#9E7816] font-semibold">
                  Inquiry Received &amp; Logged
                </p>
                <h4 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold text-[#23120B]">
                  Thank You, {submittedLead.fullName} ji
                </h4>
                <p className="mt-2 text-sm text-[#5C4D44] max-w-xl mx-auto">
                  Your inquiry has been registered with our estate management
                  desk. For instant date confirmation, send these details
                  directly to our WhatsApp desk below.
                </p>

                {/* Reference Badge & Summary Card */}
                <div className="mt-7 max-w-2xl mx-auto rounded-2xl bg-[#F6F0E6] border border-[#C59B27]/40 p-5 sm:p-6 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C59B27]/25">
                    <span className="text-xs uppercase tracking-[0.18em] text-[#5C4D44]">
                      Inquiry Reference ID
                    </span>
                    <span className="font-mono text-sm font-bold text-[#6E471B] bg-[#FFFDF9] border border-[#C59B27]/50 px-3 py-1 rounded-full">
                      {submittedLead.referenceId}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C4D44] block">
                        Event &amp; Date
                      </span>
                      <span className="font-semibold text-[#23120B]">
                        {submittedLead.eventType} •{" "}
                        {formatReadableDate(submittedLead.eventDate)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C4D44] block">
                        Session &amp; Guests
                      </span>
                      <span className="font-semibold text-[#23120B]">
                        {submittedLead.sessionSlot} ({submittedLead.guestCount})
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C4D44] block">
                        Catering Preference
                      </span>
                      <span className="font-semibold text-[#23120B]">
                        {submittedLead.cateringPreference}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C4D44] block">
                        Contact Number
                      </span>
                      <span className="font-semibold text-[#23120B]">
                        {submittedLead.phone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary WhatsApp Action + Secondary Controls */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <a
                    href={buildVenueWhatsAppUrl(submittedLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Inquiry Directly on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C59B27]/55 bg-[#F3ECE1] hover:bg-[#EAE0D0] text-[#23120B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Check Another Date</span>
                  </button>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onOpenOwner}
                    className="inline-flex items-center gap-1.5 text-xs text-[#5C4D44] hover:text-[#23120B] underline underline-offset-4 cursor-pointer"
                  >
                    <Lock className="w-3 h-3 text-[#9E7816]" />
                    <span>View this live lead inside Owner Dashboard</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Interactive Form */
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {errorMsg && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="rpg-name"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <User className="w-3.5 h-3.5 text-[#B8860B]" />
                      Full Name *
                    </label>
                    <input
                      id="rpg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Rajesh Sharma"
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] placeholder:text-[#5C4D44]/60 focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    />
                  </div>

                  {/* Phone / WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="rpg-phone"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="rpg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +91 98260 XXXXX"
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] placeholder:text-[#5C4D44]/60 focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    />
                  </div>

                  {/* Event Type */}
                  <div>
                    <label
                      htmlFor="rpg-event-type"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                      Event Type *
                    </label>
                    <select
                      id="rpg-event-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Event Date */}
                  <div>
                    <label
                      htmlFor="rpg-event-date"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#B8860B]" />
                      Preferred Event Date *
                    </label>
                    <input
                      id="rpg-event-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    />
                  </div>

                  {/* Session / Slot */}
                  <div>
                    <label
                      htmlFor="rpg-slot"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                      Session / Slot
                    </label>
                    <select
                      id="rpg-slot"
                      value={sessionSlot}
                      onChange={(e) => setSessionSlot(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    >
                      {SESSION_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Estimated Guest Count */}
                  <div>
                    <label
                      htmlFor="rpg-guests"
                      className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                    >
                      <Users className="w-3.5 h-3.5 text-[#B8860B]" />
                      Estimated Guest Count
                    </label>
                    <select
                      id="rpg-guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                    >
                      {GUEST_COUNTS.map((g) => (
                        <option key={g} value={g}>
                          {g} Guests
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Catering Preference Pills */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2.5">
                    <Utensils className="w-3.5 h-3.5 text-[#B8860B]" />
                    Catering Preference
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CATERING_PREFERENCES.map((pref) => {
                      const active = cateringPreference === pref;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setCateringPreference(pref)}
                          className={`rounded-xl px-4 py-3 text-xs sm:text-sm border transition-all cursor-pointer ${
                            active
                              ? "bg-[#C59B27] text-[#23120B] border-[#9E7816] font-semibold shadow-sm"
                              : "bg-[#FAF6F0] text-[#5C4D44] border-[#C59B27]/35 hover:border-[#C59B27] hover:text-[#23120B] font-medium"
                          }`}
                        >
                          {pref}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <label
                    htmlFor="rpg-notes"
                    className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#B8860B]" />
                    Special Notes &amp; Ritual Requirements
                  </label>
                  <textarea
                    id="rpg-notes"
                    rows={3}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="Share preferred spaces (Grand Lawn / 9,000 sq. ft. Hall / Guest Rooms), floral theme, or menu preferences..."
                    className="w-full rounded-xl bg-white border border-[#C59B27]/40 px-4 py-3 text-sm text-[#23120B] placeholder:text-[#5C4D44]/60 focus:outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#C59B27]/25 transition-all"
                  />
                </div>

                {/* Submit Bar */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-[#5C4D44]">
                    Or call our Sehore desk directly at{" "}
                    <a
                      href={`tel:${VENUE_INFO.phoneRaw}`}
                      className="font-semibold text-[#6E471B] hover:text-[#23120B] underline"
                    >
                      {VENUE_INFO.phoneDisplay}
                    </a>
                  </p>

                  <button
                    type="submit"
                    className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#23120B] shadow-[0_12px_32px_-8px_rgba(197,155,39,0.55)] hover:brightness-105 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Check Availability &amp; Request Quote</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
