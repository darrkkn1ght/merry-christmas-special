"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

const GIFTS = [
  {
    id: 1,
    boxColor: "#E63950",
    ribbonColor: "#FFB703",
    image: "/images/cozy-cocoa.jpg",
    title: "Warmest Energy",
    note: "You genuinely make conversations feel effortless and brighten up the whole mood.",
  },
  {
    id: 2,
    boxColor: "#1B5E43",
    ribbonColor: "#FFB703",
    image: "/images/holiday-gift.jpg",
    title: "Best Smile Award",
    note: "I hope today gives you a thousand reasons to keep that pretty smile on your face.",
  },
  {
    id: 3,
    boxColor: "#FFB703",
    ribbonColor: "#E63950",
    image: "/images/winter-lights.jpg",
    title: "A Sweet New Year",
    note: "Wishing you soft days, answered prayers, and unforgettable memories ahead.",
  },
];

export function MysteryGifts() {
  const [unwrapped, setUnwrapped] = useState<number[]>([]);

  const openGift = (id: number) => {
    if (!unwrapped.includes(id)) {
      setUnwrapped((prev) => [...prev, id]);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="font-hand text-3xl font-bold text-[#E63950]">
          three little surprises
        </p>
        <h2 className="font-playful mt-1 text-3xl sm:text-5xl font-bold text-[#24191E]">
          Unwrap your <span className="text-[#1B5E43]">Christmas Gifts</span> 🎁
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#6E5C64]">
          Tap each gift box to see what is inside ({unwrapped.length}/{GIFTS.length} opened).
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
        {GIFTS.map((gift, idx) => {
          const isOpen = unwrapped.includes(gift.id);
          return (
            <motion.button
              key={gift.id}
              type="button"
              onClick={() => openGift(gift.id)}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.96 }}
              className="relative flex min-h-[290px] w-full flex-col overflow-hidden rounded-[28px] border-2 border-[#24191E] bg-white text-left shadow-[0_10px_0_#24191E] cursor-pointer"
            >
              {!isOpen ? (
                <div
                  style={{ backgroundColor: gift.boxColor }}
                  className="relative flex flex-1 flex-col items-center justify-center p-6 text-center text-white"
                >
                  {/* Crossed Gift Ribbon */}
                  <div
                    style={{ backgroundColor: gift.ribbonColor }}
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 opacity-90"
                  />
                  <div
                    style={{ backgroundColor: gift.ribbonColor }}
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 opacity-90"
                  />

                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#24191E] bg-white text-[#24191E] shadow-md">
                    <Gift className="h-7 w-7 text-[#E63950]" />
                  </div>
                  <p className="relative z-10 mt-4 rounded-full bg-[#24191E] px-4 py-1.5 font-playful text-sm font-bold text-white">
                    Tap Gift #{idx + 1}
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-1 flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={gift.image}
                      alt={gift.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-playful text-2xl font-bold text-[#E63950]">
                      {gift.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E5C64]">
                      {gift.note}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
