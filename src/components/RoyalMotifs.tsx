"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function RoyalMonogram({
  size = 42,
  light = true,
}: {
  size?: number;
  light?: boolean;
}) {
  const strokeColor = light ? "#D4AF37" : "#B8860B";
  const textColor = light ? "#F8E7B2" : "#4A0E1C";

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer octagonal heritage crest */}
        <path
          d="M32 3L48 9.5L58.5 22L58.5 42L48 54.5L32 61L16 54.5L5.5 42L5.5 22L16 9.5L32 3Z"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />
        <path
          d="M32 7.5L45.2 12.8L54 23.2V40.8L45.2 51.2L32 56.5L18.8 51.2L10 40.8V23.2L18.8 12.8L32 7.5Z"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
        {/* Crown Lotus Motif Top */}
        <path
          d="M27 15.5C29 13 31 11.5 32 10C33 11.5 35 13 37 15.5C35 15 33.5 15 32 16C30.5 15 29 15 27 15.5Z"
          fill={strokeColor}
          fillOpacity="0.85"
        />
        {/* Bottom Diamond Flourish */}
        <path
          d="M32 49L34.2 51.2L32 53.4L29.8 51.2L32 49Z"
          fill={strokeColor}
          fillOpacity="0.85"
        />
        <text
          x="32"
          y="37"
          textAnchor="middle"
          fill={textColor}
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "17px",
            fontWeight: 600,
            letterSpacing: "0.08em",
          }}
        >
          RPG
        </text>
      </svg>
    </div>
  );
}

export function OrnamentalDivider({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const gold = dark ? "#D4AF37" : "#C59B27";
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${gold}66 100%)`,
        }}
      />
      <svg
        width="54"
        height="18"
        viewBox="0 0 54 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M27 1L32.5 9L27 17L21.5 9L27 1Z"
          stroke={gold}
          strokeWidth="1"
          fill={gold}
          fillOpacity="0.18"
        />
        <circle cx="27" cy="9" r="2.2" fill={gold} />
        <path
          d="M15 9C17.5 6.8 19.5 6.8 21.5 9C19.5 11.2 17.5 11.2 15 9Z"
          stroke={gold}
          strokeWidth="0.9"
        />
        <path
          d="M32.5 9C34.5 6.8 36.5 6.8 39 9C36.5 11.2 34.5 11.2 32.5 9Z"
          stroke={gold}
          strokeWidth="0.9"
        />
        <circle cx="9" cy="9" r="1.4" fill={gold} fillOpacity="0.7" />
        <circle cx="45" cy="9" r="1.4" fill={gold} fillOpacity="0.7" />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(270deg, transparent 0%, ${gold}66 100%)`,
        }}
      />
    </div>
  );
}

export function MandalaWatermark({
  className = "",
  color = "#C59B27",
  opacity = 0.05,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke={color} strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="165" stroke={color} strokeWidth="1" />
      <circle cx="200" cy="200" r="120" stroke={color} strokeWidth="0.9" />
      <circle cx="200" cy="200" r="68" stroke={color} strokeWidth="1" />
      <circle cx="200" cy="200" r="24" stroke={color} strokeWidth="1" />
      {petals.map((angle) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 26C212 52 214 82 200 110C186 82 188 52 200 26Z"
            stroke={color}
            strokeWidth="0.85"
          />
          <circle cx="200" cy="18" r="2.5" fill={color} />
        </g>
      ))}
      {innerPetals.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 84C220 116 220 148 200 176C180 148 180 116 200 84Z"
            stroke={color}
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

export function JharokhaArchOverlay({
  className = "",
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Delicate Mughal Cusped Arch Outline */}
      <path
        d="M14 506V195C14 148 34 116 62 96C80 83 96 68 118 54C144 37 174 28 200 14C226 28 256 37 282 54C304 68 320 83 338 96C366 116 386 148 386 195V506H14Z"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.72"
      />
      <path
        d="M22 498V198C22 155 40 125 67 105C85 92 101 77 122 63C147 47 176 38 200 25C224 38 253 47 278 63C299 77 315 92 333 105C360 125 378 155 378 198V498H22Z"
        stroke={color}
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      {/* Top Finial */}
      <circle cx="200" cy="10" r="3" fill={color} fillOpacity="0.8" />
    </svg>
  );
}

export function MagneticGoldButton({
  children,
  className = "",
  onClick,
  href,
  type = "button",
  variant = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  variant?: "gold" | "glass" | "emerald";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.14);
    y.set(relY * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    variant === "gold"
      ? "btn-gold-shimmer bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C59B27] text-[#23120B] font-semibold shadow-[0_10px_30px_-8px_rgba(197,155,39,0.55)] hover:shadow-[0_14px_36px_-6px_rgba(212,175,55,0.7)] border border-[#F0D98A]/65"
      : variant === "emerald"
      ? "btn-gold-shimmer bg-[#4A0E1C] text-[#FAF6F0] font-medium border border-[#C59B27]/60 hover:bg-[#5C1424] shadow-lg"
      : "backdrop-blur-md bg-[#FAF6F0]/15 text-[#FAF6F0] font-medium border border-[#E8D59B]/55 hover:bg-[#FAF6F0]/25 hover:border-[#D4AF37]";

  const content = (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          className={`inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm tracking-[0.06em] uppercase transition-all duration-300 cursor-pointer ${baseStyles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={`inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm tracking-[0.06em] uppercase transition-all duration-300 cursor-pointer ${baseStyles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}

const GOLD_PARTICLES = [
  { id: 1, left: "8%", top: "24%", size: 4, duration: 7.5, delay: 0 },
  { id: 2, left: "16%", top: "68%", size: 3, duration: 9, delay: 1.2 },
  { id: 3, left: "24%", top: "38%", size: 5, duration: 8.2, delay: 0.5 },
  { id: 4, left: "34%", top: "78%", size: 3.5, duration: 10, delay: 2.1 },
  { id: 5, left: "44%", top: "20%", size: 4, duration: 8.8, delay: 1.6 },
  { id: 6, left: "54%", top: "62%", size: 3, duration: 7.8, delay: 0.8 },
  { id: 7, left: "65%", top: "28%", size: 5, duration: 9.6, delay: 1.9 },
  { id: 8, left: "73%", top: "72%", size: 3.5, duration: 8.5, delay: 0.3 },
  { id: 9, left: "82%", top: "34%", size: 4.5, duration: 9.2, delay: 2.4 },
  { id: 10, left: "91%", top: "58%", size: 3, duration: 7.9, delay: 1.1 },
  { id: 11, left: "12%", top: "48%", size: 2.5, duration: 10.5, delay: 2.8 },
  { id: 12, left: "59%", top: "44%", size: 3.5, duration: 8.4, delay: 0.9 },
  { id: 13, left: "87%", top: "18%", size: 4, duration: 9.1, delay: 1.4 },
  { id: 14, left: "39%", top: "52%", size: 2.5, duration: 11, delay: 0.2 },
];

export function FloatingGoldDust() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {GOLD_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background:
              "radial-gradient(circle, rgba(247,225,155,0.95) 0%, rgba(212,175,55,0.2) 70%, transparent 100%)",
            boxShadow: "0 0 12px rgba(212,175,55,0.75)",
          }}
          animate={{
            y: [0, -34, 0],
            x: [0, 12, -8, 0],
            opacity: [0.15, 0.85, 0.25],
            scale: [0.85, 1.35, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
