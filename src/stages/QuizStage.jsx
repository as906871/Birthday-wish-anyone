import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "../config";
import { heartBurst } from "../utils/effects";

export default function QuizStage({ onNext, onAnswer }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const q = config.quiz[idx];
  const total = config.quiz.length;
  const isLast = idx === total - 1;
  const mcqCount = config.quiz.filter((x) => x.type === "mcq").length;

  const choose = (i, e) => {
    if (picked !== null) return;
    setPicked(i);
    const ok = i === q.correct;
    if (ok) setScore((s) => s + 1);
    onAnswer(q.question, q.options[i]);
    const r = e.currentTarget.getBoundingClientRect();
    heartBurst({ x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight });
  };

  const submitText = () => {
    if (!text.trim()) return;
    onAnswer(q.question, text.trim());
    setSubmitted(true);
    heartBurst();
  };

  const next = () => {
    if (isLast) return onNext();
    setIdx((i) => i + 1);
    setPicked(null);
    setText("");
    setSubmitted(false);
  };

  const answered = q.type === "mcq" ? picked !== null : submitted;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-5 sm:gap-6">
      {/* header + progress */}
      <div className="text-center">
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-shimmer">Kitna jaanti ho mujhe? 💭</h2>
        <p className="text-pink-200/70 text-sm mt-1">
          Question {idx + 1} / {total} · ❤️ {score}
        </p>
        <div className="mt-3 h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-500"
            animate={{ width: `${((idx + (answered ? 1 : 0)) / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 80 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 80, rotateY: -25 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          exit={{ opacity: 0, x: -80, rotateY: 25 }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
          className="glass rounded-3xl p-5 sm:p-8 [perspective:1000px]"
        >
          <p className="text-xs uppercase tracking-widest text-pink-300 mb-2">
            {q.type === "mcq" ? "Choose one" : "Apne words mein"}
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold leading-snug mb-5">{q.question}</h3>

          {q.type === "mcq" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, i) => {
                const isPicked = picked === i;
                const isCorrect = picked !== null && i === q.correct;
                return (
                  <motion.button
                    key={i}
                    onClick={(e) => choose(i, e)}
                    disabled={picked !== null}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0, scale: isPicked ? 1.04 : 1 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={picked === null ? { scale: 1.04 } : {}}
                    whileTap={picked === null ? { scale: 0.96 } : {}}
                    className={`text-left rounded-2xl px-4 py-3 sm:py-4 border transition-colors duration-300 ${
                      isCorrect
                        ? "bg-emerald-400/25 border-emerald-300"
                        : isPicked
                        ? "bg-pink-500/30 border-pink-300"
                        : "bg-white/5 border-white/15 hover:bg-white/15"
                    }`}
                  >
                    <span className="mr-2 font-bold text-pink-300">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={submitted}
                rows={4}
                placeholder={q.placeholder}
                className="w-full rounded-2xl bg-white/10 border border-white/20 p-4 text-base placeholder:text-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
              />
              {!submitted && (
                <button onClick={submitText} disabled={!text.trim()} className="btn-love self-end disabled:opacity-40">
                  Send 💌
                </button>
              )}
            </div>
          )}

          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <p className="text-pink-100 text-base sm:text-lg text-center sm:text-left">
                  {q.type === "mcq"
                    ? picked === q.correct
                      ? q.right
                      : q.wrong
                    : "Aww 🥹 yeh padh ke dil khush ho gaya!"}
                </p>
                <button onClick={next} className="btn-love shrink-0">
                  {isLast ? "Aage chalo ✨" : "Next →"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {isLast && answered && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-pink-200">
          Score: {score}/{mcqCount} — {score === mcqCount ? "Tum toh mujhe mujhse zyada jaanti ho! 😍" : "Koi baat nahi, poori zindagi hai seekhne ko 😉"}
        </motion.p>
      )}
    </div>
  );
}
