"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const SNOW_DOTS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 37) % 84)}%`,
  top: `${10 + ((i * 29) % 72)}%`,
  size: i % 3 === 0 ? 7 : 4,
  gold: i % 4 === 0,
}));

export function SnowGlobe() {
  const [shakes, setShakes] = useState(0);

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:py-24 text-center">
      <p className="font-hand text-3xl font-bold text-[#1B5E43]">
        give it a little shake
      </p>
      <h2 className="font-playful mt-1 text-3xl sm:text-5xl font-bold text-[#24191E]">
        Tap the <span className="text-[#E63950]">Snow Globe</span> ❄️
      </h2>
      <p className="mt-2 text-sm sm:text-base text-[#6E5C64]">
        Every shake swirls fresh holiday snow and sends a warm wish your way.
      </p>

      <div className="mt-10 flex flex-col items-center">
        <motion.button
          type="button"
          onClick={() => setShakes((s) => s + 1)}
          key={shakes}
          animate={
            shakes > 0
              ? { rotate: [0, -10, 10, -7, 7, 0], scale: [1, 1.05, 1] }
              : {}
          }
          transition={{ duration: 0.65 }}
          whileHover={{ scale: 1.04 }}
          className="relative flex flex-col items-center cursor-pointer focus:outline-none"
        >
          {/* Glass Snow Globe Sphere */}
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-full border-4 border-[#24191E] bg-[#1B5E43] shadow-[0_18px_45px_rgba(36,25,30,0.18)]">
            <img
              src="/images/christmas-tree.jpg"
              alt="Cozy Christmas tree inside snow globe"
              className="h-full w-full object-cover brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B5E43]/70 via-transparent to-white/25" />

            {/* Swirling Snow Dots */}
            {SNOW_DOTS.map((dot) => (
              <motion.span
                key={`${shakes}-${dot.id}`}
                initial={{ y: -20, opacity: 0.9 }}
                animate={{
                  y: [0, 35, 0],
                  x: [0, dot.id % 2 === 0 ? 12 : -12, 0],
                  opacity: [0.4, 1, 0.5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: shakes > 0 ? 1.8 + (dot.id % 4) * 0.4 : 3.5 + (dot.id % 3),
                  delay: (dot.id % 6) * 0.12,
                }}
                style={{
                  left: dot.left,
                  top: dot.top,
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.gold ? "#FFB703" : "#FFFFFF",
                }}
                className="pointer-events-none absolute rounded-full shadow-sm"
              />
            ))}

            {/* Glass Shine Reflection */}
            <div className="pointer-events-none absolute top-5 left-7 h-16 w-8 rotate-[28deg] rounded-full bg-white/30 blur-[1px]" />
          </div>

          {/* Wooden Crimson Globe Base */}
          <div className="-mt-4 z-10 flex h-14 w-44 items-center justify-center rounded-2xl border-3 border-[#24191E] bg-[#E63950] text-white shadow-[0_6px_0_#24191E]">
            <span className="font-playful text-sm font-bold tracking-wide flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#FFB703]" />
              {shakes === 0 ? "Tap to Shake!" : `Shaken ${shakes}x ✨`}
            </span>
          </div>
        </motion.button>
      </div>
    </section>
  );
}
