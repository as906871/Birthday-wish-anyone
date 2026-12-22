import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MusicToggle({ src, autoStart }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    if (autoStart && audio.current && available) {
      audio.current.volume = 0.5;
      audio.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, [autoStart, available]);

  if (!src || !available) return null;

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setAvailable(false));
    }
  };

  return (
    <>
      <audio ref={audio} src={src} loop preload="auto" onError={() => setAvailable(false)} />
      <motion.button
        onClick={toggle}
        whileTap={{ scale: 0.85 }}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 glass rounded-full h-11 w-11 sm:h-12 sm:w-12 grid place-items-center text-xl"
      >
        <motion.span
          animate={playing ? { rotate: 360 } : { rotate: 0 }}
          transition={playing ? { repeat: Infinity, duration: 4, ease: "linear" } : {}}
        >
          {playing ? "🎵" : "🔇"}
        </motion.span>
      </motion.button>
    </>
  );
}
