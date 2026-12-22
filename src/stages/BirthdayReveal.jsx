import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "../config";
import { sideCannons } from "../utils/effects";
import Typewriter from "../components/Typewriter";

const BALLOONS = ["#f472b6", "#fb7185", "#c084fc", "#fbbf24", "#f9a8d4", "#a78bfa", "#fda4af"];

export default function BirthdayReveal({ onNext }) {
  const [count, setCount] = useState(3);
  const [wishIdx, setWishIdx] = useState(0);

  useEffect(() => {
    if (count > 0) {
      const t = setTimeout(() => setCount((c) => c - 1), 900);
      return () => clearTimeout(t);
    }
    sideCannons(3000);
  }, [count]);

  useEffect(() => {
    if (count > 0) return;
    const t = setInterval(() => setWishIdx((i) => (i + 1) % config.wishes.length), 3200);
    return () => clearInterval(t);
  }, [count]);

  const letters = `Happy Birthday`.split("");

  return (
    <div className="relative flex flex-col items-center text-center w-full">
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.div
            key={count}
            initial={{ scale: 3, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="font-display font-extrabold text-[8rem] sm:text-[11rem] leading-none text-shimmer"
          >
            {count}
          </motion.div>
        ) : (
          <motion.div key="reveal" className="flex flex-col items-center gap-5 sm:gap-7 w-full">
            {/* balloons rising */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
              {BALLOONS.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ y: "110vh" }}
                  animate={{ y: "-130vh", x: [0, 20, -20, 0] }}
                  transition={{ duration: 7 + i, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute"
                  style={{ left: `${5 + i * 13}%` }}
                >
                  <div
                    className="w-12 h-16 sm:w-16 sm:h-20 rounded-[50%] shadow-[inset_-8px_-8px_0_rgba(0,0,0,.15)]"
                    style={{ background: c }}
                  />
                  <div className="mx-auto w-px h-16 bg-white/50" />
                </motion.div>
              ))}
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-tight flex flex-wrap justify-center">
              {letters.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: -120, opacity: 0, rotate: -30 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: i * 0.07 }}
                  whileHover={{ y: -12, scale: 1.2, color: "#fde68a" }}
                  className={`inline-block text-shimmer ${ch === " " ? "w-4 sm:w-8" : ""}`}
                >
                  {ch}
                </motion.span>
              ))}
            </h1>

            <motion.h2
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.3, type: "spring", stiffness: 120 }}
              className="font-script text-6xl sm:text-7xl md:text-8xl text-pink-300 drop-shadow-[0_0_25px_rgba(244,114,182,.9)] animate-heartbeat"
            >
              {config.herName}
            </motion.h2>

            <div className="min-h-[4rem] sm:min-h-[3rem] px-4 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={wishIdx}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.6 }}
                  className="text-lg sm:text-2xl text-pink-50/90"
                >
                  {config.wishes[wishIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
              <p className="text-sm sm:text-base text-pink-200/70 mb-4">
                <Typewriter text="Tumhare liye ek cake bhi hai… 🎂" speed={50} startDelay={2600} />
              </p>
              <button className="btn-love" onClick={onNext}>
                Cake dekho 🎂
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
