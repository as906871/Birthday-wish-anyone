import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "../config";
import Typewriter from "../components/Typewriter";

export default function LetterStage({ onNext }) {
  const [open, setOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [line, setLine] = useState(0);
  const finished = line >= config.letter.length;

  const openEnvelope = () => {
    if (open) return;
    setOpen(true);
    setTimeout(() => setShowLetter(true), 1300);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <AnimatePresence mode="wait">
        {!showLetter ? (
          <motion.div key="env" exit={{ opacity: 0, scale: 1.3 }} className="flex flex-col items-center gap-8">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-shimmer text-center">
              Tumhare liye ek chitthi 💌
            </h2>
            <motion.button
              onClick={openEnvelope}
              aria-label="Open the letter"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: open ? 0 : [0, -10, 0], opacity: 1 }}
              transition={open ? {} : { y: { repeat: Infinity, duration: 2.5 }, opacity: { duration: 0.6 } }}
              className="relative w-72 h-48 sm:w-96 sm:h-60 [perspective:800px] focus:outline-none"
            >
              {/* back */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rose-300 to-pink-500 shadow-2xl" />
              {/* paper peeking */}
              <motion.div
                animate={open ? { y: -90 } : { y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute left-[8%] right-[8%] top-[10%] h-[80%] rounded-md bg-amber-50 shadow-md grid place-items-center"
              >
                <span className="font-script text-pink-500 text-2xl sm:text-3xl">For you…</span>
              </motion.div>
              {/* front pocket */}
              <div
                className="absolute inset-0 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500"
                style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
              />
              {/* flap */}
              <motion.div
                animate={open ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.7 }}
                style={{ transformOrigin: "top", clipPath: "polygon(0 0, 100% 0, 50% 58%)", zIndex: open ? 0 : 10 }}
                className="absolute inset-0 bg-gradient-to-b from-rose-400 to-pink-600"
              />
              {/* seal */}
              {!open && (
                <span className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-20 text-4xl sm:text-5xl animate-heartbeat">
                  💗
                </span>
              )}
            </motion.button>
            {!open && <p className="text-pink-200/80 text-sm animate-pulse">Tap to open</p>}
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 80, rotateX: 30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 14 }}
            className="relative w-full max-w-2xl rounded-3xl bg-gradient-to-br from-amber-50 to-pink-50 text-rose-900 p-6 sm:p-10 shadow-[0_0_60px_rgba(244,114,182,.5)]"
          >
            <span className="absolute -top-5 -right-3 text-4xl rotate-12">🌹</span>
            <span className="absolute -bottom-5 -left-3 text-4xl -rotate-12">💕</span>
            <div className="space-y-4 font-display text-base sm:text-lg md:text-xl leading-relaxed min-h-[16rem]">
              {config.letter.map((p, i) =>
                i < line ? (
                  <p key={i} className={i === 0 ? "font-script text-3xl sm:text-4xl text-rose-600" : ""}>
                    {p}
                  </p>
                ) : i === line ? (
                  <p key={i} className={i === 0 ? "font-script text-3xl sm:text-4xl text-rose-600" : ""}>
                    <Typewriter text={p} speed={i === 0 ? 70 : 32} onDone={() => setTimeout(() => setLine((l) => l + 1), 450)} />
                  </p>
                ) : null
              )}
              {finished && (
                <motion.p
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-right font-script text-3xl sm:text-4xl text-rose-600"
                >
                  — Hamesha tumhara, {config.yourName}
                </motion.p>
              )}
            </div>
            {!finished && (
              <button
                onClick={() => setLine(config.letter.length)}
                className="mt-4 text-xs text-rose-400 underline underline-offset-4"
              >
                skip animation
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {finished && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="btn-love"
          onClick={onNext}
        >
          Ek aakhri sawaal… 💍
        </motion.button>
      )}
    </div>
  );
}
