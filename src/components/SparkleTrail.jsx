import { useEffect, useRef } from "react";

// Little hearts & sparkles follow the pointer / finger
export default function SparkleTrail() {
  const layer = useRef(null);

  useEffect(() => {
    let last = 0;
    const glyphs = ["✨", "💖", "⭐", "💕"];
    const spawn = (x, y) => {
      const now = performance.now();
      if (now - last < 45 || !layer.current) return;
      last = now;
      const el = document.createElement("span");
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      el.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:${10 + Math.random() * 10}px;
        pointer-events:none;transform:translate(-50%,-50%);transition:transform 1s ease-out,opacity 1s ease-out;z-index:60`;
      layer.current.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translate(${-50 + (Math.random() - 0.5) * 120}%, ${60 + Math.random() * 80}%) scale(.3) rotate(${Math.random() * 180}deg)`;
        el.style.opacity = "0";
      });
      setTimeout(() => el.remove(), 1000);
    };
    const onMove = (e) => spawn(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) spawn(t.clientX, t.clientY);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return <div ref={layer} aria-hidden />;
}
