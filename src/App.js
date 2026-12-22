import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "./config";
import Background from "./components/Background";
import SparkleTrail from "./components/SparkleTrail";
import MusicToggle from "./components/MusicToggle";
import GiftIntro from "./stages/GiftIntro";
import BirthdayReveal from "./stages/BirthdayReveal";
import CakeStage from "./stages/CakeStage";
import QuizStage from "./stages/QuizStage";
import ScratchStage from "./stages/ScratchStage";
import LetterStage from "./stages/LetterStage";
import ProposalStage from "./stages/ProposalStage";

const STAGES = ["gift", "reveal", "cake", "quiz", "scratch", "letter", "proposal"];

export default function App() {
  const [stage, setStage] = useState(0);
  const [answers, setAnswers] = useState([]);

  const next = useCallback(() => {
    setStage((s) => Math.min(s + 1, STAGES.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const recordAnswer = useCallback((q, a) => setAnswers((prev) => [...prev.filter((x) => x.q !== q), { q, a }]), []);

  const screens = {
    gift: <GiftIntro onNext={next} />,
    reveal: <BirthdayReveal onNext={next} />,
    cake: <CakeStage onNext={next} />,
    quiz: <QuizStage onNext={next} onAnswer={recordAnswer} />,
    scratch: <ScratchStage onNext={next} />,
    letter: <LetterStage onNext={next} />,
    proposal: <ProposalStage answers={answers} />,
  };

  return (
    <div className="relative min-h-[100svh] w-full overflow-hidden">
      <Background />
      <SparkleTrail />
      <MusicToggle src={config.music} autoStart={stage > 0} />

      {/* progress dots */}
      {stage > 0 && (
        <div className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-40 flex gap-1.5 sm:gap-2">
          {STAGES.map((s, i) => (
            <motion.span
              key={s}
              animate={{ width: i === stage ? 22 : 8, opacity: i <= stage ? 1 : 0.35 }}
              className="h-2 rounded-full bg-pink-400"
            />
          ))}
        </div>
      )}

      <main className="relative z-10 min-h-[100svh] flex items-center justify-center px-4 sm:px-8 py-16 sm:py-20">
        <AnimatePresence mode="wait">
          <motion.section
            key={STAGES[stage]}
            initial={{ opacity: 0, scale: 0.92, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full flex justify-center"
          >
            {screens[STAGES[stage]]}
          </motion.section>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 pb-4 text-center text-xs text-pink-200/40">
        Made with 💖 by {config.yourName}
      </footer>
    </div>
  );
}
