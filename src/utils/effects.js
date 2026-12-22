import confetti from "canvas-confetti";

const colors = ["#ff4d8d", "#ff85b3", "#ffd166", "#c084fc", "#ffffff"];

export function burst(origin = { x: 0.5, y: 0.6 }) {
  confetti({ particleCount: 120, spread: 90, startVelocity: 45, origin, colors });
}

export function heartBurst(origin = { x: 0.5, y: 0.5 }) {
  const heart = confetti.shapeFromText ? confetti.shapeFromText({ text: "❤️", scalar: 2 }) : undefined;
  confetti({
    particleCount: 40,
    spread: 120,
    startVelocity: 35,
    origin,
    scalar: 2,
    shapes: heart ? [heart] : undefined,
    colors,
  });
}

export function sideCannons(duration = 2500) {
  const end = Date.now() + duration;
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.8 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.8 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function fireworks(duration = 6000) {
  const end = Date.now() + duration;
  const id = setInterval(() => {
    if (Date.now() > end) return clearInterval(id);
    confetti({
      particleCount: 60,
      startVelocity: 30,
      spread: 360,
      ticks: 70,
      origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.4 + 0.1 },
      colors,
    });
  }, 300);
  return () => clearInterval(id);
}
