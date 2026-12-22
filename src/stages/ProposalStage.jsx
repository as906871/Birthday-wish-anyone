import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "../config";
import { fireworks, heartBurst, sideCannons } from "../utils/effects";

export default function ProposalStage({ answers }) {
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState(null);
  const [yes, setYes] = useState(false);
  const area = useRef(null);

  useEffect(() => {
    if (!yes) return;
    sideCannons(4000);
    const stop = fireworks(8000);
    const hearts = setInterval(() => heartBurst({ x: Math.random(), y: Math.random() * 0.6 }), 900);
    const t = setTimeout(() => clearInterval(hearts), 8000);
    return () => {
      stop();
      clearInterval(hearts);
      clearTimeout(t);
    };
  }, [yes]);

  const dodge = () => {
    const box = area.current?.getBoundingClientRect();
    if (!box) return;
    const maxX = box.width / 2 - 60;
    const maxY = 140;
    setNoPos({ x: (Math.random() * 2 - 1) * maxX, y: (Math.random() * 2 - 1) * maxY });
    setNoCount((c) => c + 1);
  };

  const yesScale = Math.min(1 + noCount * 0.15, 2.2);
  const noText = config.noButtonTexts[Math.min(noCount, config.noButtonTexts.length - 1)];

  const whatsappLink = () => {
    const lines = [
      `💖 Birthday surprise answers from ${config.herName}:`,
      "",
      ...answers.map((a, i) => `${i + 1}. ${a.q}\n➡️ ${a.a}`),
      "",
      `💍 ${config.finalQuestion}\n➡️ HAAN! ❤️`,
    ];
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div className="w-full flex flex-col items-center text-center">
      <AnimatePresence mode="wait">
        {!yes ? (
          <motion.div key="ask" exit={{ opacity: 0, scale: 0.6 }} className="flex flex-col items-center gap-8 w-full">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 10 }}
              className="text-7xl sm:text-8xl drop-shadow-[0_0_30px_rgba(255,215,0,.7)]"
            >
              💍
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-shimmer max-w-3xl leading-tight px-2"
            >
              {config.finalQuestion}
            </motion.h2>

            <div ref={area} className="relative w-full max-w-xl h-64 sm:h-72 flex items-center justify-center">
              <motion.button
                animate={{ scale: yesScale }}
                whileHover={{ scale: yesScale * 1.08 }}
                whileTap={{ scale: yesScale * 0.95 }}
                onClick={() => setYes(true)}
                className="btn-love z-10 text-xl"
              >
                Haan ❤️
              </motion.button>
              <motion.button
                onPointerEnter={dodge}
                onClick={dodge}
                animate={noPos ? { x: noPos.x, y: noPos.y } : { x: 130, y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute rounded-full px-5 py-2.5 bg-white/15 border border-white/30 text-white/90 text-sm sm:text-base backdrop-blur"
              >
                {noText}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="yes"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 90, damping: 12 }}
            className="flex flex-col items-center gap-6 sm:gap-8 max-w-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.25, 1], rotate: [0, -8, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              className="text-8xl sm:text-9xl"
            >
              💖
            </motion.div>
            <h2 className="font-script text-5xl sm:text-7xl text-pink-300 drop-shadow-[0_0_20px_rgba(244,114,182,.9)]">
              I Love You {config.herName}
            </h2>
            <p className="text-lg sm:text-2xl text-pink-50 px-2">{config.finalYesMessage}</p>
            <p className="text-pink-200/80">Happy Birthday once again, meri jaan 🎂✨</p>

            {config.whatsappNumber && (
              <motion.a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="btn-love bg-none bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,.6)]"
              >
                Apne answers mujhe bhejo 💬
              </motion.a>
            )}

            <button
              onClick={() => window.location.reload()}
              className="text-sm text-pink-200/70 underline underline-offset-4 mt-2"
            >
              Phir se dekho 🔁
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
