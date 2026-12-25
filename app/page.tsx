"use client";

import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, Sparkles, Volume2, VolumeX } from "lucide-react";
import { SnowCanvas } from "@/components/SnowCanvas";
import { SnowGlobe } from "@/components/SnowGlobe";
import { MysteryGifts } from "@/components/MysteryGifts";
import { NiceListCard } from "@/components/NiceListCard";

const FAIRY_LIGHTS = Array.from({ length: 12 }, (_, i) => i);
const MISTLETOE_AUDIO =
  "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/38/8f/80388fe0-4216-8c97-7418-6f7bc3f99dff/mzaf_169641992222543390.plus.aac.p.m4a";

const TREATS = [
  { emoji: "☕", title: "Coffee & dessert date", note: "Somewhere warm, cute, and cozy." },
  { emoji: "🎬", title: "Movie night & snacks", note: "You pick the movie, I bring the treats." },
  { emoji: "🎁", title: "A surprise holiday gift", note: "Wrapped up nicely just for you." },
  { emoji: "🍽️", title: "A nice dinner out", note: "Good food, good vibe, zero rush." },
];

function ChristmasExperience() {
  const searchParams = useSearchParams();
  const customName = searchParams.get("to")?.trim();
  const displayName = customName || "Gorgeous";

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [pickedTreat, setPickedTreat] = useState<number | null>(null);

  const handleOpen = () => {
    setOpened(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.55;
      audioRef.current
        .play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    }
  };

  const toggleMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    if (musicOn) {
      el.pause();
      setMusicOn(false);
    } else {
      el.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#24191E]">
      <audio ref={audioRef} src={MISTLETOE_AUDIO} loop preload="auto" />
      <SnowCanvas />

      {/* Playful Tap-to-Open Holiday Card Intro with Dreamy Bokeh Background */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#24191E] px-5 text-center overflow-hidden text-[#FFF8F0]"
          >
            <img
              src="/images/winter-lights.jpg"
              alt="Holiday lights"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 blur-[2px] scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#24191E]/75 via-[#24191E]/55 to-[#24191E]/85" />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-hand text-3xl font-bold text-[#FFB703]">
                special holiday delivery 🎄
              </p>
              <h1 className="font-playful mt-2 text-4xl sm:text-6xl font-bold text-white drop-shadow-md">
                Merry Christmas,{" "}
                <span className="text-[#FFB703]">{displayName}</span> ✨
              </h1>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 flex h-52 w-76 flex-col items-center justify-center rounded-[28px] border-2 border-[#FFB703] bg-[#E63950] text-white shadow-[0_14px_45px_rgba(230,57,80,0.45)] cursor-pointer"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#24191E] bg-[#FFB703] text-[#24191E] shadow-md">
                  <Sparkles className="h-7 w-7" />
                </div>
                <p className="font-playful mt-4 text-lg font-bold">
                  Tap to unwrap with music 🎁
                </p>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mistletoe Audio Toggle */}
      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-full border-2 border-[#24191E] bg-white px-4 py-2 text-xs font-bold text-[#24191E] shadow-[0_4px_0_#24191E] hover:bg-[#FFB703] transition-colors cursor-pointer"
        >
          {musicOn ? (
            <>
              <Volume2 className="h-4 w-4 text-[#E63950]" />
              <span>Mistletoe · Playing</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#6E5C64]" />
              <span>Play Mistletoe</span>
            </>
          )}
        </button>
      )}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-30 pb-24"
      >
        {/* Twinkling Festive Garland */}
        <div className="flex justify-around px-4 pt-4">
          {FAIRY_LIGHTS.map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.25, 0.9] }}
              transition={{
                repeat: Infinity,
                duration: 2 + (i % 3) * 0.4,
                delay: i * 0.15,
              }}
              style={{
                backgroundColor:
                  i % 3 === 0 ? "#E63950" : i % 3 === 1 ? "#FFB703" : "#1B5E43",
              }}
              className="h-3 w-3 rounded-full shadow-sm"
            />
          ))}
        </div>

        {/* Hero with Cozy Holiday Photo */}
        <section className="mx-auto max-w-5xl px-5 pt-14 sm:pt-20 pb-10 text-center">
          <p className="font-hand text-3xl font-bold text-[#1B5E43]">
            December 25 ✨
          </p>
          <h1 className="font-playful mt-3 text-[clamp(3rem,10vw,6.2rem)] font-bold leading-[0.95] text-[#24191E]">
            Merry Christmas,{" "}
            <span className="inline-block text-[#E63950] -rotate-1">
              {displayName}
            </span>{" "}
            🎄
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#6E5C64]">
            I wanted to send you something way better than a boring forwarded
            Christmas text, so I made this little holiday corner just to put a
            smile on your face today.
          </p>

          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[28px] border-2 border-[#24191E] shadow-[0_12px_0_#24191E]">
            <img
              src="/images/winter-lights.jpg"
              alt="Cozy warm Christmas lights"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </section>

        {/* Interactive Shakeable Snow Globe */}
        <SnowGlobe />

        {/* Unwrap 3 Mystery Gifts */}
        <MysteryGifts />

        {/* Playful Christmas Treat Picker */}
        <section className="mx-auto max-w-4xl px-5 py-12">
          <div className="rounded-[32px] border-2 border-[#24191E] bg-[#FFF2CC] p-7 sm:p-10 text-center shadow-[0_10px_0_#24191E]">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E63950]">
              <Gift className="h-4 w-4" />
              Pick One For The Holidays
            </div>
            <h2 className="font-playful mt-2 text-3xl sm:text-4xl font-bold text-[#24191E]">
              Choose your Christmas treat 🎁
            </h2>
            <p className="mt-2 text-sm text-[#6E5C64]">
              Tap your favorite one and screenshot it to claim it anytime.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {TREATS.map((t, idx) => {
                const selected = pickedTreat === idx;
                return (
                  <motion.button
                    key={t.title}
                    type="button"
                    onClick={() => setPickedTreat(idx)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    className={`rounded-2xl border-2 border-[#24191E] p-5 transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#E63950] text-white shadow-[0_6px_0_#24191E]"
                        : "bg-white text-[#24191E] hover:bg-[#FFF8F0]"
                    }`}
                  >
                    <span className="text-2xl">{t.emoji}</span>
                    <p className="font-playful mt-2 text-lg font-bold">
                      {t.title}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        selected ? "text-white/90" : "text-[#6E5C64]"
                      }`}
                    >
                      {t.note}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {pickedTreat !== null && (
              <motion.p
                key={pickedTreat}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 font-hand text-3xl font-bold text-[#1B5E43]"
              >
                Locked in: {TREATS[pickedTreat].title} ✨
              </motion.p>
            )}
          </div>
        </section>

        {/* Interactive Nice List Stamp Certificate */}
        <NiceListCard recipient={customName || "you"} />

        {/* Sweet Universal Closing Christmas Card */}
        <section className="mx-auto max-w-3xl px-5 pt-8">
          <div className="rounded-[28px] border-2 border-[#24191E] bg-white p-7 sm:p-12 text-center shadow-[0_10px_0_#E63950]">
            <p className="font-hand text-3xl font-bold text-[#E63950]">
              just wanted to say
            </p>
            <div className="font-hand mt-5 space-y-4 text-2xl sm:text-3xl leading-relaxed text-[#24191E]">
              <p>
                Wishing you the warmest, happiest Christmas filled with good
                food, loud laughter, and all the soft moments you deserve.
              </p>
              <p>
                Thank you for being such a bright, lovely part of my year. Have
                an amazing holiday and an even better new year ahead.
              </p>
              <p className="pt-3 font-bold text-[#1B5E43]">
                Merry Christmas, Peter 🎄✨
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-bold text-[#6E5C64]">
            <span>Made with holiday cheer</span>
            <Heart className="h-3.5 w-3.5 fill-[#E63950] text-[#E63950]" />
            <span>December 25</span>
          </div>
        </section>
      </motion.main>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0]" />}>
      <ChristmasExperience />
    </Suspense>
  );
}
