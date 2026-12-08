"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { OwnerDashboardView } from "./OwnerDashboardView";

export function OwnerPortalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-[#23120B]/45 backdrop-blur-sm flex justify-end"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-full overflow-y-auto bg-[#FAF6F0] border-l border-[#C59B27]/40 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Portal"
              className="fixed sm:absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#F3ECE1] border border-[#C59B27]/45 text-[#2C1810] hover:bg-[#C59B27] hover:text-[#23120B] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <OwnerDashboardView isModal onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
