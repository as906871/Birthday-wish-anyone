import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import config from "../config";
import { heartBurst } from "../utils/effects";

export default function ScratchStage({ onNext }) {
  const [revealed, setRevealed] = useState(new Set());
  const total = config.reasons.length;
  const done = revealed.size === total;

  const reveal = (i) => setRevealed((s) => new Set(s).add(i));

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-6 sm:gap-8">
      <div className="text-center">
        <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-shimmer">
          Tumse pyaar kyun hai? 💝
        </h2>
        <p className="text-pink-200/80 mt-2 text-sm sm:text-base">
          Har card ko scratch karo ✨ ({revealed.size}/{total})
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 w-full">
        {config.reasons.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, rotate: i % 2 ? 4 : -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: i * 0.12, type: "spring" }}
          >
            <ScratchCard reason={r} onReveal={() => reveal(i)} />
          </motion.div>
        ))}
      </div>

      <motion.button
        className="btn-love"
        animate={done ? { scale: [1, 1.08, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
        onClick={onNext}
        style={{ opacity: revealed.size >= Math.ceil(total / 2) ? 1 : 0.5 }}
        disabled={revealed.size < Math.ceil(total / 2)}
      >
        {done ? "Ek letter hai tumhare liye 💌" : "Thode aur scratch karo…"}
      </motion.button>
    </div>
  );
}

function ScratchCard({ reason, onReveal }) {
  const canvas = useRef(null);
  const wrap = useRef(null);
  const drawing = useRef(false);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    const w = wrap.current;
    const paint = () => {
      const { width, height } = w.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = width * dpr;
      c.height = height * dpr;
      const ctx = c.getContext("2d");
      ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "#f472b6");
      g.addColorStop(0.5, "#e879f9");
      g.addColorStop(1, "#fb7185");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      // sparkle dots
      ctx.fillStyle = "rgba(255,255,255,.35)";
      for (let k = 0; k < 40; k++) {
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = `600 ${Math.max(13, width / 12)}px Poppins, sans-serif`;
      ctx.fillText("Scratch me 💗", width / 2, height / 2 + 5);
    };
    paint();
    return () => {};
  }, []);

  const scratch = (e) => {
    if (!drawing.current || cleared) return;
    const c = canvas.current;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, Math.max(18, rect.width / 9), 0, Math.PI * 2);
    ctx.fill();
  };

  const checkProgress = () => {
    drawing.current = false;
    if (cleared) return;
    const c = canvas.current;
    const ctx = c.getContext("2d");
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0;
    for (let i = 3; i < data.length; i += 32) if (data[i] === 0) clear++;
    if (clear / (data.length / 32) > 0.45) {
      setCleared(true);
      onReveal();
      const r = c.getBoundingClientRect();
      heartBurst({ x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight });
    }
  };

  return (
    <div
      ref={wrap}
      className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden glass select-none"
    >
      <motion.div
        animate={cleared ? { scale: [0.9, 1.05, 1] } : {}}
        className="absolute inset-0 flex flex-col items-center justify-center gap-1 sm:gap-2 p-3 text-center"
      >
        <span className="text-3xl sm:text-5xl">{reason.emoji}</span>
        <p className="text-xs sm:text-base md:text-lg leading-snug text-pink-50">{reason.text}</p>
      </motion.div>
      <motion.canvas
        ref={canvas}
        animate={{ opacity: cleared ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 w-full h-full touch-none cursor-grab"
        style={{ pointerEvents: cleared ? "none" : "auto" }}
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={checkProgress}
        onPointerCancel={checkProgress}
      />
    </div>
  );
}
