"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Users,
  CalendarCheck,
  Clock,
  Inbox,
  Search,
  MessageCircle,
  Check,
  Trash2,
  ArrowLeft,
  Sparkles,
  CalendarDays,
  KeyRound,
  ExternalLink,
} from "lucide-react";
import {
  loadInquiries,
  subscribeInquiries,
  updateInquiryStatus,
  updateInquiryManagerNotes,
  deleteInquiry,
  estimateGuestMidpoint,
  formatReadableDate,
  buildOwnerFollowUpWhatsAppUrl,
  LEAD_STATUSES,
  type BookingInquiry,
  type LeadStatus,
} from "@/lib/leadsStore";
import { EVENT_TYPES, VENUE_INFO } from "@/data/venueData";
import { RoyalMonogram } from "./RoyalMotifs";

const DEMO_PIN = "admin123";
const AUTH_SESSION_KEY = "rpg_owner_authed_v1";

const STATUS_BADGE_STYLES: Record<LeadStatus, string> = {
  "New Inquiry": "bg-[#FEF3C7] text-[#B45309] border-[#D97706]/30",
  "Site Visit Scheduled": "bg-[#E0F2FE] text-[#0369A1] border-[#0284C7]/25",
  "Quote Sent": "bg-[#F3E8FF] text-[#6B21A8] border-[#7E22CE]/25",
  "Date Confirmed": "bg-[#E6F4EA] text-[#137333] border-[#137333]/30",
};

export function OwnerDashboardView({
  isModal = false,
  onClose,
}: {
  isModal?: boolean;
  onClose?: () => void;
}) {
  const [authed, setAuthed] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<"All" | LeadStatus>("All");
  const [eventFilter, setEventFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedNoteId, setSavedNoteId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.sessionStorage.getItem(AUTH_SESSION_KEY) === "true") {
        setAuthed(true);
      }
      setInquiries(loadInquiries());
    }
    return subscribeInquiries(() => {
      setInquiries(loadInquiries());
    });
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === DEMO_PIN) {
      setAuthed(true);
      setAuthError("");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, "true");
      }
    } else {
      setAuthError(`Invalid passcode. Use demo PIN: ${DEMO_PIN}`);
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPinInput("");
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    }
  };

  const handleStatusChange = (id: string, status: LeadStatus) => {
    setInquiries(updateInquiryStatus(id, status));
  };

  const handleNotesChange = (id: string, notes: string) => {
    setInquiries(updateInquiryManagerNotes(id, notes));
    setSavedNoteId(id);
    window.setTimeout(() => {
      setSavedNoteId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const handleDelete = (id: string) => {
    setInquiries(deleteInquiry(id));
  };

  const kpis = useMemo(() => {
    const total = inquiries.length;
    const confirmed = inquiries.filter(
      (i) => i.status === "Date Confirmed"
    ).length;
    const pendingFollowUps = inquiries.filter(
      (i) => i.status !== "Date Confirmed"
    ).length;
    const estimatedGuests = inquiries.reduce(
      (sum, i) => sum + estimateGuestMidpoint(i.guestCount),
      0
    );
    return { total, confirmed, pendingFollowUps, estimatedGuests };
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((lead) => {
      if (statusFilter !== "All" && lead.status !== statusFilter) return false;
      if (eventFilter !== "All" && lead.eventType !== eventFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${lead.fullName} ${lead.phone} ${lead.referenceId} ${lead.eventType} ${lead.specialNotes} ${lead.managerNotes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, statusFilter, eventFilter, searchQuery]);

  const upcomingDates = useMemo(() => {
    return [...inquiries]
      .filter((i) => Boolean(i.eventDate))
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      .slice(0, 6);
  }, [inquiries]);

  /* LIGHT EXECUTIVE LOGIN GATE */
  if (!authed) {
    return (
      <div className="min-h-screen sm:min-h-[580px] flex items-center justify-center p-6 sm:p-10 bg-[#FAF6F0] text-[#23120B]">
        <div className="w-full max-w-md rounded-3xl bg-[#FFFDF9] border border-[#C59B27]/40 p-7 sm:p-9 shadow-[0_20px_50px_rgba(44,24,16,0.08)] royal-double-border">
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <RoyalMonogram size={52} light={false} />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F0E6] border border-[#C59B27]/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#9E7816] font-semibold">
              <Lock className="w-3 h-3" />
              Private Venue Management
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#23120B]">
              Owner Lead &amp; Date Portal
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#57534E]">
              {VENUE_INFO.name} • Station Road, Sehore
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="owner-pin"
                className="flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold text-[#23120B] mb-2"
              >
                <span className="inline-flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#B8860B]" />
                  Manager Passcode
                </span>
                <button
                  type="button"
                  onClick={() => setPinInput(DEMO_PIN)}
                  className="text-[11px] text-[#9E7816] hover:underline normal-case tracking-normal font-medium cursor-pointer"
                >
                  Auto-fill demo PIN
                </button>
              </label>
              <input
                id="owner-pin"
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter passcode (Demo: admin123)"
                className="w-full rounded-xl bg-[#F6F0E6] border border-[#E5D7C1] px-4 py-3 text-sm text-[#2C1810] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 transition-all"
              />
              <p className="mt-2 text-[11px] text-[#57534E]">
                Client Demo Hint: Enter{" "}
                <code className="px-1.5 py-0.5 rounded bg-[#F3ECE1] border border-[#C59B27]/40 text-[#6E471B] font-semibold">
                  admin123
                </code>{" "}
                to preview live leads &amp; date pipeline.
              </p>
            </div>

            {authError && (
              <p className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 font-medium">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="btn-gold-shimmer w-full rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#23120B] shadow-md cursor-pointer"
            >
              Unlock Owner Dashboard
            </button>
          </form>

          {!isModal && (
            <div className="mt-6 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-[#57534E] hover:text-[#23120B] font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return to Venue Showcase
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* AUTHENTICATED LIGHT EXECUTIVE DASHBOARD */
  return (
    <div className="min-h-full bg-[#FAF6F0] text-[#23120B] p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-7">
        {/* Top Manager Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#C59B27]/30 pr-10 sm:pr-12">
          <div className="flex items-center gap-3.5">
            <RoyalMonogram size={44} light={false} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#9E7816] font-semibold">
                  Owner Command Desk
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4EA] border border-[#137333]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#137333]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  Live Sync
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#23120B]">
                {VENUE_INFO.name} — Lead &amp; Date Tracker
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isModal ? (
              <Link
                href="/owner"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-[#F3ECE1] hover:bg-[#EAE0D0] px-4 py-2 text-xs font-medium text-[#2C1810] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#9E7816]" />
                Open Full Page (/owner)
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-[#F3ECE1] hover:bg-[#EAE0D0] px-4 py-2 text-xs font-medium text-[#2C1810] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#9E7816]" />
                Back to Public Site
              </Link>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-[#F3ECE1] hover:bg-[#EAE0D0] px-4 py-2 text-xs font-medium text-[#2C1810] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#9E7816]" />
              Lock Portal
            </button>
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                Total Inquiries
              </span>
              <Inbox className="w-4 h-4 text-[#B8860B]" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-semibold text-[#23120B]">
              {kpis.total}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Website &amp; direct wedding leads
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                Pending Follow-Ups
              </span>
              <Clock className="w-4 h-4 text-[#B45309]" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-semibold text-[#B45309]">
              {kpis.pendingFollowUps}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Awaiting site visit or quote closure
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                Confirmed Dates
              </span>
              <CalendarCheck className="w-4 h-4 text-[#137333]" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-semibold text-[#137333]">
              {kpis.confirmed}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Locked celebrations on estate calendar
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                Estimated Guest Pipeline
              </span>
              <Users className="w-4 h-4 text-[#B8860B]" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-semibold text-[#9E7816]">
              {kpis.estimatedGuests.toLocaleString("en-IN")}+
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Cumulative expected attendees
            </p>
          </div>
        </div>

        {/* Upcoming Dates Quick Tracker */}
        {upcomingDates.length > 0 && (
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays className="w-4 h-4 text-[#B8860B]" />
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#9E7816] font-semibold">
                Upcoming Date Calendar Watch
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {upcomingDates.map((item) => (
                <div
                  key={item.id}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs border ${
                    item.status === "Date Confirmed"
                      ? "bg-[#E6F4EA] border-[#137333]/30 text-[#137333]"
                      : "bg-[#F6F0E6] border-[#E5D7C1] text-[#2C1810]"
                  }`}
                >
                  <span className="font-semibold">
                    {formatReadableDate(item.eventDate)}
                  </span>
                  <span className="opacity-40">•</span>
                  <span className="font-medium">{item.fullName}</span>
                  <span className="text-[10px] uppercase tracking-wider opacity-80">
                    (
                    {item.status === "Date Confirmed"
                      ? "Confirmed"
                      : item.eventType}
                    )
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-4 shadow-sm">
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...LEAD_STATUSES] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                    active
                      ? "bg-[#C59B27] text-[#23120B] font-bold shadow-sm border border-[#9E7816]/40"
                      : "bg-[#F3ECE1] text-[#2C1810] border border-[#C59B27]/40 hover:border-[#C59B27] font-medium"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {/* Event Type + Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <select
              aria-label="Filter by Event Type"
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              className="rounded-xl bg-[#F6F0E6] border border-[#E5D7C1] px-3.5 py-2 text-xs text-[#2C1810] focus:outline-none focus:border-[#C59B27]"
            >
              <option value="All">All Event Types</option>
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#9E7816] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search family, phone, ref..."
                className="w-full sm:w-56 rounded-xl bg-[#F6F0E6] border border-[#E5D7C1] pl-9 pr-3 py-2 text-xs text-[#2C1810] placeholder:text-[#57534E]/65 focus:outline-none focus:border-[#C59B27]"
              />
            </div>
          </div>
        </div>

        {/* Leads Pipeline Cards */}
        <div className="space-y-4">
          {filteredInquiries.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 p-10 text-center shadow-sm">
              <Sparkles className="w-8 h-8 text-[#C59B27] mx-auto mb-2" />
              <p className="font-editorial text-2xl text-[#23120B] font-semibold">
                No matching inquiries found
              </p>
              <p className="text-xs text-[#57534E] mt-1">
                Try clearing your filters or submit a new inquiry via the
                booking form.
              </p>
            </div>
          ) : (
            filteredInquiries.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl bg-[#FFFDF9] border border-[#C59B27]/30 hover:border-[#C59B27]/65 p-5 sm:p-6 shadow-sm transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Lead Core Info */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#6E471B] bg-[#F6F0E6] border border-[#E5D7C1] px-2.5 py-0.5 rounded-full">
                        {lead.referenceId}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          STATUS_BADGE_STYLES[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>

                    <h4 className="font-editorial text-2xl font-semibold text-[#23120B]">
                      {lead.fullName}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#6E471B] font-semibold">
                      {lead.phone}
                    </p>

                    {lead.specialNotes && (
                      <p className="text-xs text-[#2C1810] bg-[#F6F0E6] border border-[#E5D7C1] rounded-xl p-3 leading-relaxed">
                        <span className="text-[#9E7816] font-semibold">
                          Family Note:{" "}
                        </span>
                        {lead.specialNotes}
                      </p>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-2.5 text-xs bg-[#F6F0E6] rounded-xl p-4 border border-[#E5D7C1]">
                    <div>
                      <span className="text-[#57534E] uppercase tracking-wider text-[10px] font-semibold block">
                        Event &amp; Date
                      </span>
                      <span className="font-semibold text-[#23120B]">
                        {lead.eventType}
                      </span>
                      <span className="block text-[#9E7816] font-semibold mt-0.5">
                        {formatReadableDate(lead.eventDate)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#57534E] uppercase tracking-wider text-[10px] font-semibold block">
                        Slot &amp; Guests
                      </span>
                      <span className="text-[#2C1810] font-medium">
                        {lead.sessionSlot} • {lead.guestCount} guests
                      </span>
                    </div>
                    <div className="col-span-2 lg:col-span-1">
                      <span className="text-[#57534E] uppercase tracking-wider text-[10px] font-semibold block">
                        Catering Preference
                      </span>
                      <span className="text-[#2C1810] font-medium">
                        {lead.cateringPreference}
                      </span>
                    </div>
                  </div>

                  {/* Status Pipeline & Manager Notes */}
                  <div className="lg:col-span-5 space-y-3">
                    {/* 1-Click Status Pipeline Buttons */}
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#57534E] font-semibold block mb-1.5">
                        1-Click Pipeline Stage
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {LEAD_STATUSES.map((st) => {
                          const isCurrent = lead.status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => handleStatusChange(lead.id, st)}
                              className={`rounded-lg px-2.5 py-1.5 text-[11px] transition-all cursor-pointer ${
                                isCurrent
                                  ? "bg-[#C59B27] text-[#23120B] font-bold shadow-sm border border-[#9E7816]/40"
                                  : "bg-[#F3ECE1] text-[#2C1810] border border-[#C59B27]/40 hover:border-[#C59B27] font-medium"
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Internal Manager Notes */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#57534E] font-semibold">
                          Internal Manager Notes
                        </span>
                        {savedNoteId === lead.id && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#137333]">
                            <Check className="w-3 h-3" /> Saved
                          </span>
                        )}
                      </div>
                      <textarea
                        rows={2}
                        value={lead.managerNotes}
                        onChange={(e) =>
                          handleNotesChange(lead.id, e.target.value)
                        }
                        placeholder="Add token amount, site visit notes, quoted rate..."
                        className="w-full rounded-xl bg-[#F6F0E6] border border-[#E5D7C1] px-3 py-2 text-xs text-[#2C1810] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#C59B27]"
                      />
                    </div>

                    {/* Actions Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <a
                        href={buildOwnerFollowUpWhatsAppUrl(lead)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-2 text-xs font-semibold tracking-wide shadow-sm transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Follow Up on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDelete(lead.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                        title="Remove inquiry"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
