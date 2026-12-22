import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 40, startDelay = 0, onDone, cursor = true }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let i = 0;
    let interval;
    setShown("");
    const chars = Array.from(text); // emoji-safe
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setShown(chars.slice(0, i).join(""));
        if (i >= chars.length) {
          clearInterval(interval);
          onDone && onDone();
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay]);

  const done = shown.length >= text.length;
  return (
    <span>
      {shown}
      {cursor && !done && <span className="inline-block w-[2px] h-[1em] align-middle bg-pink-300 ml-0.5 animate-pulse" />}
    </span>
  );
}
