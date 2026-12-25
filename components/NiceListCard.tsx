"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";

export function NiceListCard({ recipient }: { recipient: string }) {
  const [stamped, setStamped] = useState(false);

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[32px] border-2 border-[#24191E] bg-[#1B5E43] p-7 sm:p-12 text-center text-[#FFF8F0] shadow-[0_12px_0_#24191E]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFB703] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24191E]">
          <Award className="h-4 w-4" />
          North Pole Official Record
        </div>

        <h2 className="font-playful mt-5 text-3xl sm:text-5xl font-bold">
          Official Nice List Check 🎄
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#FFF8F0]/85">
          After careful review of this entire year, it has been confirmed that{" "}
          <strong className="text-[#FFB703]">{recipient}</strong> easily made
          the Nice List.
        </p>

        <div className="mt-8 flex justify-center">
          {!stamped ? (
            <motion.button
              type="button"
              onClick={() => setStamped(true)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="rounded-full border-2 border-[#24191E] bg-[#E63950] px-8 py-4 font-playful text-lg font-bold text-white shadow-[0_6px_0_#24191E] cursor-pointer"
            >
              Tap to Stamp Certificate ✨
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 2.2, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: -4, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 16 }}
              className="inline-flex flex-col items-center rounded-2xl border-4 border-dashed border-[#FFB703] bg-[#FFF8F0] px-8 py-5 text-[#24191E] shadow-2xl"
            >
              <CheckCircle2 className="h-8 w-8 text-[#1B5E43]" />
              <p className="font-playful mt-1 text-2xl font-bold text-[#E63950]">
                100% CERTIFIED NICE LIST
              </p>
              <p className="font-hand text-xl font-bold text-[#1B5E43]">
                Approved for extra Christmas treats ✨
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
