import { VENUE_INFO } from "@/data/venueData";

export type LeadStatus =
  | "New Inquiry"
  | "Site Visit Scheduled"
  | "Quote Sent"
  | "Date Confirmed";

export interface BookingInquiry {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string; // YYYY-MM-DD
  sessionSlot: string;
  guestCount: string;
  cateringPreference: string;
  specialNotes: string;
  status: LeadStatus;
  managerNotes: string;
  createdAt: string;
}

export const LEAD_STATUSES: LeadStatus[] = [
  "New Inquiry",
  "Site Visit Scheduled",
  "Quote Sent",
  "Date Confirmed",
];

const STORAGE_KEY = "rpg_sehore_inquiries_v1";
const SYNC_EVENT = "rpg-inquiries-updated";

export const SEEDED_INQUIRIES: BookingInquiry[] = [
  {
    id: "seed-1",
    referenceId: "RPG-2026-4812",
    fullName: "Devendra & Meera Patel",
    phone: "+91 98261 44219",
    eventType: "Wedding",
    eventDate: "2027-01-24",
    sessionSlot: "Full Day",
    guestCount: "350–400+",
    cateringPreference: "In-House Catering",
    specialNotes:
      "Require both Grand Marriage Lawn for evening Baraat & Pheras plus Imperial Banquet Hall for afternoon lunch. 60 guests arriving at Sehore Railway Station.",
    status: "Date Confirmed",
    managerNotes:
      "Advance token ₹51,000 received. Family requested marigold & ivory floral theme on Stage 1 and Stage 2.",
    createdAt: "2026-12-03T11:20:00.000Z",
  },
  {
    id: "seed-2",
    referenceId: "RPG-2026-4839",
    fullName: "Nikhil Rathore",
    phone: "+91 94250 88731",
    eventType: "Reception",
    eventDate: "2027-02-07",
    sessionSlot: "Evening / Night Function",
    guestCount: "200–350",
    cateringPreference: "In-House Catering",
    specialNotes:
      "Interested in Royal Vegetarian Feast (~₹500/plate) with live chaat counter and fairy-light garden seating.",
    status: "Quote Sent",
    managerNotes:
      "Shared ₹525/plate customized Royal Veg proposal on WhatsApp. Follow up Friday evening.",
    createdAt: "2026-12-05T16:45:00.000Z",
  },
  {
    id: "seed-3",
    referenceId: "RPG-2026-4874",
    fullName: "Dr. Ananya Saxena",
    phone: "+91 97520 61904",
    eventType: "Engagement / Ring Ceremony",
    eventDate: "2027-02-18",
    sessionSlot: "Morning / Day Function",
    guestCount: "100–200",
    cateringPreference: "Outside Caterer",
    specialNotes:
      "Looking for the 9,000 sq. ft. Imperial Banquet Hall + 2 bridal prep rooms. Bringing our family halwai from Bhopal.",
    status: "Site Visit Scheduled",
    managerNotes:
      "Site walk confirmed for Sunday at 11:30 AM with father and decorator.",
    createdAt: "2026-12-07T09:15:00.000Z",
  },
];

function notifyChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SYNC_EVENT));
  }
}

export function subscribeInquiries(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(SYNC_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(SYNC_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function loadInquiries(): BookingInquiry[] {
  if (typeof window === "undefined") return SEEDED_INQUIRIES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(SEEDED_INQUIRIES)
      );
      return SEEDED_INQUIRIES;
    }
    const parsed = JSON.parse(raw) as BookingInquiry[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(SEEDED_INQUIRIES)
      );
      return SEEDED_INQUIRIES;
    }
    return parsed;
  } catch {
    return SEEDED_INQUIRIES;
  }
}

export function saveInquiries(inquiries: BookingInquiry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    notifyChange();
  } catch {
    // ignore storage quota errors
  }
}

export function createInquiry(
  payload: Omit<
    BookingInquiry,
    "id" | "referenceId" | "status" | "managerNotes" | "createdAt"
  >
): BookingInquiry {
  const existing = loadInquiries();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const newLead: BookingInquiry = {
    ...payload,
    id: `lead-${Date.now()}-${rand}`,
    referenceId: `RPG-2026-${rand}`,
    status: "New Inquiry",
    managerNotes: "",
    createdAt: new Date().toISOString(),
  };
  saveInquiries([newLead, ...existing]);
  return newLead;
}

export function updateInquiryStatus(id: string, status: LeadStatus) {
  const existing = loadInquiries();
  const updated = existing.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveInquiries(updated);
  return updated;
}

export function updateInquiryManagerNotes(id: string, managerNotes: string) {
  const existing = loadInquiries();
  const updated = existing.map((item) =>
    item.id === id ? { ...item, managerNotes } : item
  );
  saveInquiries(updated);
  return updated;
}

export function deleteInquiry(id: string) {
  const existing = loadInquiries();
  const updated = existing.filter((item) => item.id !== id);
  saveInquiries(updated);
  return updated;
}

export function estimateGuestMidpoint(guestRange: string): number {
  if (guestRange.includes("350")) return 400;
  if (guestRange.includes("200–350") || guestRange.includes("200-350"))
    return 275;
  if (guestRange.includes("100")) return 150;
  const parsed = parseInt(guestRange.replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 250;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "Flexible Date";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const date = new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2])
  );
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function buildVenueWhatsAppUrl(lead: {
  referenceId?: string;
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string;
  sessionSlot: string;
  guestCount: string;
  cateringPreference: string;
  specialNotes?: string;
}): string {
  const lines = [
    `Namaste *The Royal Palace Garden* (Sehore) Team,`,
    ``,
    `I would like to check date availability & request a quote for an upcoming celebration:`,
    lead.referenceId ? `• *Ref ID:* ${lead.referenceId}` : null,
    `• *Name:* ${lead.fullName}`,
    `• *Phone:* ${lead.phone}`,
    `• *Event Type:* ${lead.eventType}`,
    `• *Preferred Date:* ${formatReadableDate(lead.eventDate)}`,
    `• *Session / Slot:* ${lead.sessionSlot}`,
    `• *Estimated Guests:* ${lead.guestCount}`,
    `• *Catering Preference:* ${lead.cateringPreference}`,
    lead.specialNotes?.trim() ? `• *Notes:* ${lead.specialNotes.trim()}` : null,
    ``,
    `Please share availability and package details. Thank you!`,
  ].filter(Boolean);

  return `https://wa.me/${VENUE_INFO.phoneRaw}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildOwnerFollowUpWhatsAppUrl(lead: BookingInquiry): string {
  const digits = lead.phone.replace(/[^0-9]/g, "");
  const normalizedPhone =
    digits.length === 10 ? `91${digits}` : digits || VENUE_INFO.phoneRaw;

  const message = [
    `Namaste ${lead.fullName} ji,`,
    ``,
    `Greetings from *The Royal Palace Garden*, Station Road, Sehore!`,
    `Thank you for your inquiry (Ref: *${lead.referenceId}*) for your upcoming *${lead.eventType}* on *${formatReadableDate(lead.eventDate)}* (${lead.sessionSlot}, ~${lead.guestCount} guests).`,
    ``,
    `We would be delighted to welcome your family for a personal tour of our Grand Marriage Lawn, 9,000 sq. ft. Imperial Banquet Hall, and on-site suites. Please let us know a convenient time to connect.`,
    ``,
    `Warm regards,`,
    `Management — The Royal Palace Garden`,
    `+91 98260 75826`,
  ].join("\n");

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
