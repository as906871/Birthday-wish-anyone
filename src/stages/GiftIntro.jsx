import { useState } from "react";
import { motion } from "framer-motion";
import config from "../config";
import { burst } from "../utils/effects";

export default function GiftIntro({ onNext }) {
  const [opened, setOpened] = useState(false);

  const open = () => {
    if (opened) return;
    setOpened(true);
    burst({ x: 0.5, y: 0.55 });
    setTimeout(onNext, 1600);
  };

  return (
    <div className="flex flex-col items-center text-center gap-8 sm:gap-10">
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-display italic text-lg sm:text-2xl md:text-3xl text-pink-100/90 max-w-xl px-2"
      >
        {config.introLine}
      </motion.p>

      <motion.button
        onClick={open}
        aria-label="Open your gift"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 10, delay: 0.8 }}
        className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 focus:outline-none"
      >
        {/* glow */}
        <div className="absolute inset-0 rounded-3xl bg-pink-500/40 blur-3xl animate-pulse" />

        <div className={`relative w-full h-full ${opened ? "" : "animate-shake"}`}>
          {/* box body */}
          <motion.div
            animate={opened ? { scale: [1, 1.1, 0], opacity: [1, 1, 0] } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="absolute bottom-0 left-[8%] right-[8%] h-[65%] rounded-b-2xl bg-gradient-to-br from-rose-500 to-fuchsia-700 shadow-2xl"
          >
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[16%] bg-gradient-to-b from-yellow-200 to-amber-400" />
          </motion.div>

          {/* lid */}
          <motion.div
            animate={opened ? { y: -260, rotate: -35, x: -60, opacity: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-[18%] left-0 right-0 h-[20%] rounded-xl bg-gradient-to-br from-pink-400 to-rose-600 shadow-xl"
          >
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[16%] bg-gradient-to-b from-yellow-200 to-amber-400" />
            {/* bow */}
            <div className="absolute -top-[70%] left-1/2 -translate-x-1/2 flex">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border-[6px] sm:border-8 border-amber-300 -mr-2 rotate-[-20deg]" />
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border-[6px] sm:border-8 border-amber-300 -ml-2 rotate-[20deg]" />
            </div>
          </motion.div>

          {/* heart popping out */}
          {opened && (
            <motion.div
              initial={{ y: 40, scale: 0 }}
              animate={{ y: -40, scale: 2.2 }}
              transition={{ type: "spring", stiffness: 140, damping: 8, delay: 0.2 }}
              className="absolute inset-0 grid place-items-center text-6xl"
            >
              💖
            </motion.div>
          )}
        </div>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 0 : [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
        className="text-pink-200 tracking-[0.3em] uppercase text-xs sm:text-sm"
      >
        Tap the gift to open 🎁
      </motion.p>
    </div>
  );
}
