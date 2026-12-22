import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { burst, sideCannons } from "../utils/effects";

const CANDLES = 5;
const CANDLE_COLORS = ["bg-pink-300", "bg-sky-300", "bg-yellow-200", "bg-violet-300", "bg-emerald-200"];

export default function CakeStage({ onNext }) {
  const [lit, setLit] = useState(Array(CANDLES).fill(true));
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState("");
  const stopMic = useRef(() => {});
  const allOut = lit.every((l) => !l);

  const blowOne = (idx) =>
    setLit((prev) => {
      const next = [...prev];
      const target = idx ?? next.findIndex(Boolean);
      if (target >= 0) next[target] = false;
      return next;
    });

  useEffect(() => {
    if (allOut) {
      stopMic.current();
      burst({ x: 0.5, y: 0.45 });
      sideCannons(2000);
    }
  }, [allOut]);

  useEffect(() => () => stopMic.current(), []);

  const startMic = async () => {
    setMicError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let raf;
      let lastBlow = 0;
      const loop = () => {
        analyser.getByteFrequencyData(data);
        // blowing = loud low-frequency noise
        let sum = 0;
        for (let i = 0; i < 40; i++) sum += data[i];
        const level = sum / 40;
        const now = performance.now();
        if (level > 110 && now - lastBlow > 250) {
          lastBlow = now;
          blowOne();
        }
        raf = requestAnimationFrame(loop);
      };
      loop();
      setListening(true);
      stopMic.current = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
        setListening(false);
        stopMic.current = () => {};
      };
    } catch {
      setMicError("Mic nahi mila — koi baat nahi, candles pe tap karo 😊");
    }
  };

  return (
    <div className="flex flex-col items-center text-center gap-6 sm:gap-8 w-full">
      <motion.h2
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-display text-3xl sm:text-5xl font-bold text-shimmer px-2"
      >
        {allOut ? "Wish poori hogi! 🌟" : "Ek wish maango aur candles bujhao"}
      </motion.h2>

      {/* Cake */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 60 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 12 }}
        className="relative w-[17rem] sm:w-[22rem] md:w-[26rem] mt-10"
      >
        {/* candles */}
        <div className="absolute -top-16 sm:-top-20 left-0 right-0 flex justify-center gap-5 sm:gap-8 z-10">
          {lit.map((on, i) => (
            <button
              key={i}
              onClick={() => blowOne(i)}
              aria-label={`Blow candle ${i + 1}`}
              className="relative flex flex-col items-center focus:outline-none"
            >
              <AnimatePresence>
                {on ? (
                  <motion.span
                    key="flame"
                    exit={{ scale: 0, opacity: 0, y: -10 }}
                    className="absolute -top-7 sm:-top-8 w-3.5 h-6 sm:w-4 sm:h-7 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-orange-500 via-yellow-300 to-yellow-50 animate-flicker origin-bottom shadow-[0_0_20px_8px_rgba(255,200,80,.55)]"
                    style={{ animationDelay: `${i * 0.07}s` }}
                  />
                ) : (
                  <motion.span
                    key="smoke"
                    initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                    animate={{ opacity: 0, y: -45, scale: 1.8 }}
                    transition={{ duration: 1.6 }}
                    className="absolute -top-8 text-lg"
                  >
                    💨
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="w-1 h-2 bg-neutral-700 rounded" />
              <span
                className={`w-3 sm:w-4 h-12 sm:h-16 rounded-sm ${CANDLE_COLORS[i]} bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgba(255,255,255,.6)_6px_10px)]`}
              />
            </button>
          ))}
        </div>

        {/* tiers */}
        <div className="relative mx-auto w-[78%] h-20 sm:h-24 rounded-t-2xl bg-gradient-to-b from-pink-200 to-pink-300 shadow-inner">
          <Drip color="bg-white" />
          <div className="absolute bottom-3 inset-x-0 flex justify-around text-lg sm:text-xl">
            <span>🍓</span><span>💗</span><span>🍓</span><span>💗</span><span>🍓</span>
          </div>
        </div>
        <div className="relative w-full h-24 sm:h-28 rounded-t-xl rounded-b-2xl bg-gradient-to-b from-rose-400 to-fuchsia-600 shadow-2xl">
          <Drip color="bg-pink-200" />
          <p className="absolute inset-0 grid place-items-center pt-4 font-script text-3xl sm:text-4xl text-white drop-shadow">
            Happy Birthday
          </p>
        </div>
        <div className="mx-auto -mt-1 w-[112%] -ml-[6%] h-4 rounded-full bg-gradient-to-r from-slate-200 via-white to-slate-200 shadow-xl" />
      </motion.div>

      <AnimatePresence mode="wait">
        {!allOut ? (
          <motion.div key="controls" exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 mt-2">
            {!listening ? (
              <button className="btn-love" onClick={startMic}>
                🎤 Mic mein phoonk maaro
              </button>
            ) : (
              <p className="text-pink-200 animate-pulse">Listening… zor se phoonko! 🌬️</p>
            )}
            <p className="text-xs sm:text-sm text-pink-200/70">{micError || "ya phir har candle pe tap karo"}</p>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-lg sm:text-xl text-pink-50">Ab thoda sa game khelte hain… 😉</p>
            <button className="btn-love" onClick={onNext}>
              Quiz shuru karo 💌
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Drip({ color }) {
  return (
    <div className="absolute -top-1 inset-x-0 flex justify-around overflow-hidden h-6">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className={`${color} rounded-b-full`}
          style={{ width: "11%", height: `${10 + ((i * 37) % 14)}px` }}
        />
      ))}
    </div>
  );
}
