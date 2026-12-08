import type { Metadata } from "next";
import { OwnerDashboardView } from "@/components/OwnerDashboardView";

export const metadata: Metadata = {
  title: "Owner Portal | The Royal Palace Garden, Sehore",
  description:
    "Private lead management and date availability tracker for The Royal Palace Garden, Sehore.",
};

export default function OwnerPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F0]">
      <OwnerDashboardView />
    </main>
  );
}
