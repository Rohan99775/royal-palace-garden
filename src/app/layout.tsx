import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Royal Palace Garden | Luxury Wedding & Banquet Venue in Sehore, MP",
  description:
    "Where Timeless Indian Traditions Meet Royal Celebrations. Spacious open marriage lawns, a 9,000 sq. ft. indoor banquet hall, multiple ceremonial stages, and on-site guest stays on Station Road, 2 minutes from Sehore Railway Station.",
  keywords: [
    "The Royal Palace Garden Sehore",
    "Wedding Venue Sehore",
    "Marriage Garden Sehore MP",
    "Banquet Hall Station Road Sehore",
    "Luxury Wedding Lawn Sehore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF6F0] text-[#2C1810] font-sans selection:bg-[#C59B27]/25 selection:text-[#4A0E1C] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
