import { useMemo } from "react";

const ICONS = ["❤️", "💖", "💕", "🌸", "✨", "💗", "🎈"];

export default function Background() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        icon: ICONS[i % ICONS.length],
        left: Math.random() * 100,
        size: 14 + Math.random() * 26,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
      })),
    []
  );
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        duration: 2 + Math.random() * 4,
        delay: -Math.random() * 5,
      })),
    []
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      {/* glowing blobs */}
      <div className="absolute -top-32 -left-32 h-72 w-72 sm:h-[28rem] sm:w-[28rem] rounded-full bg-pink-600/30 blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 h-80 w-80 sm:h-[32rem] sm:w-[32rem] rounded-full bg-fuchsia-700/25 blur-3xl animate-pulse [animation-delay:1.5s]" />
      <div className="absolute -bottom-40 left-1/4 h-72 w-72 sm:h-[26rem] sm:w-[26rem] rounded-full bg-rose-500/20 blur-3xl animate-pulse [animation-delay:3s]" />

      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute -bottom-12 animate-floatUp opacity-0 select-none"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            filter: "drop-shadow(0 0 6px rgba(255,105,180,.6))",
          }}
        >
          {h.icon}
        </span>
      ))}
    </div>
  );
}
