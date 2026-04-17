"use client";

import { useState } from "react";

import caringWifeLottie from "@/assets/animations/caring-wife.json";
import childhoodTraumaLottie from "@/assets/animations/girl-getting-childhood-trauma.json";
import growingPlantLottie from "@/assets/animations/growing-plant.json";
import loadingLottie from "@/assets/animations/loading.json";
import warningShieldLottie from "@/assets/animations/warning-shield.json";
import { LottieAnimation } from "@/components/LottieAnimation";

type ResultType = "A" | "B" | "C" | "D" | "E";

const RESULT_LOTTIE: Record<ResultType, object> = {
  A: loadingLottie,
  B: childhoodTraumaLottie,
  C: warningShieldLottie,
  D: caringWifeLottie,
  E: growingPlantLottie,
};

interface Answer {
  label: string;
  type: ResultType;
}

interface Question {
  text: string;
  answers: Answer[];
}

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const QUESTIONS: Question[] = [
  {
    text: "Are you currently dealing with someone who feels confusing or inconsistent?",
    answers: [
      { label: "Yes, and I keep questioning myself", type: "A" },
      { label: "Yes, it feels intense but unstable", type: "B" },
      { label: "Not really, I usually keep my distance", type: "C" },
      { label: "Yes, and I feel like I'm putting in more effort", type: "D" },
      { label: "I've experienced this before, but I'm starting to notice it more", type: "E" },
    ],
  },
  {
    text: 'When something feels "off" in a relationship, what do you usually do?',
    answers: [
      { label: "Overthink it and try to figure it out", type: "A" },
      { label: "Feel anxious but stay emotionally attached", type: "B" },
      { label: "Pull back and detach", type: "C" },
      { label: "Try harder or give more", type: "D" },
      { label: "Take a step back and observe", type: "E" },
    ],
  },
  {
    text: "How do your relationships usually start?",
    answers: [
      { label: "I analyze everything early on", type: "A" },
      { label: "Very intense, strong chemistry", type: "B" },
      { label: "Slow or guarded", type: "C" },
      { label: "I invest quickly and deeply", type: "D" },
      { label: "More balanced than before", type: "E" },
    ],
  },
  {
    text: "When they take longer than usual to respond, what's your first reaction?",
    answers: [
      { label: "I start overthinking what it means", type: "A" },
      { label: "I feel anxious but want their attention more", type: "B" },
      { label: "I tell myself I don't care and pull back", type: "C" },
      { label: "I try to reconnect or double down", type: "D" },
      { label: "I notice it, but don't spiral like I used to", type: "E" },
    ],
  },
  {
    text: "Be honest: how often do you ignore red flags?",
    answers: [
      { label: "Sometimes, because I second guess myself", type: "A" },
      { label: "Often, because I feel emotionally attached", type: "B" },
      { label: "I avoid situations before I even get there", type: "C" },
      { label: "More than I should, especially if I care", type: "D" },
      { label: "Less than I used to", type: "E" },
    ],
  },
  {
    text: "What feels hardest for you in relationships right now?",
    answers: [
      { label: "Trusting my own judgment", type: "A" },
      { label: "Letting go, even when I know I should", type: "B" },
      { label: "Letting people get close to me", type: "C" },
      { label: "Setting boundaries", type: "D" },
      { label: "Maintaining my standards consistently", type: "E" },
    ],
  },
  {
    text: "How do you usually feel in your relationships?",
    answers: [
      { label: "Confused and unsure", type: "A" },
      { label: "Addicted to the highs and lows", type: "B" },
      { label: "Distant or guarded", type: "C" },
      { label: "Drained or unappreciated", type: "D" },
      { label: "More aware, but still learning", type: "E" },
    ],
  },
  {
    text: "When someone gives you mixed signals, how do you respond?",
    answers: [
      { label: "Try to decode what they mean", type: "A" },
      { label: "Feel pulled in even more", type: "B" },
      { label: "Lose interest or shut down", type: "C" },
      { label: "Try to fix the situation", type: "D" },
      { label: "Start questioning it more than before", type: "E" },
    ],
  },
  {
    text: "Looking back, your relationships tend to follow what pattern?",
    answers: [
      { label: "I question myself more than I should", type: "A" },
      { label: "Intense, confusing, draining", type: "B" },
      { label: "I pull away before things get serious", type: "C" },
      { label: "I give more than I receive", type: "D" },
      { label: "I'm starting to break old patterns", type: "E" },
    ],
  },
  {
    text: "What do you tend to believe deep down?",
    answers: [
      { label: '"Maybe I\'m overreacting"', type: "A" },
      { label: '"They\'ll change if I just hold on"', type: "B" },
      { label: '"It\'s safer not to rely on anyone"', type: "C" },
      { label: '"If I give more, it will work out"', type: "D" },
      { label: '"I deserve better, I just need to stick to it"', type: "E" },
    ],
  },
  {
    text: "When you think about walking away, what stops you?",
    answers: [
      { label: "Doubting if it's the right decision", type: "A" },
      { label: "Emotional attachment", type: "B" },
      { label: "Fear of getting hurt again", type: "C" },
      { label: "Feeling like I've invested too much", type: "D" },
      { label: "I'm getting better at walking away", type: "E" },
    ],
  },
  {
    text: "Which statement feels most like you right now?",
    answers: [
      { label: '"I just want clarity"', type: "A" },
      { label: '"I can\'t seem to let go"', type: "B" },
      { label: '"I don\'t want to get hurt again"', type: "C" },
      { label: '"I keep giving too much"', type: "D" },
      { label: '"I\'m working on myself and improving"', type: "E" },
    ],
  },
];

const RESULTS: Record<
  ResultType,
  { name: string; description: string; contentUrl: string }
> = {
  A: {
    name: "Self Doubt Loop",
    description:
      "You may be stuck questioning yourself instead of trusting what you feel and see. Your instincts are often right. Learning to trust them is your next step.",
    contentUrl: "#",
  },
  B: {
    name: "Trauma Bond Pattern",
    description:
      "You may feel emotionally pulled toward people who create highs and lows. The intensity feels like connection, but it's keeping you stuck in a cycle.",
    contentUrl: "#",
  },
  C: {
    name: "Emotional Shutdown",
    description:
      "You may be protecting yourself by disconnecting or keeping distance. This made sense once. Now it might be the thing holding real connection at bay.",
    contentUrl: "#",
  },
  D: {
    name: "Overgiving Pattern",
    description:
      "You may be trying to earn connection by giving more than you receive. The right people won't require you to lose yourself to keep them close.",
    contentUrl: "#",
  },
  E: {
    name: "Boundary Rebuild Phase",
    description:
      "You may be in the early stages of recognizing patterns and rebuilding your standards. You're already doing the work. Keep going.",
    contentUrl: "#",
  },
};

const TIE_BREAK_ORDER: ResultType[] = ["B", "D", "A", "C", "E"];

function getResult(scores: Record<ResultType, number>): ResultType {
  const max = Math.max(...Object.values(scores));
  const tied = TIE_BREAK_ORDER.filter((t) => scores[t] === max);
  return tied[0];
}

export default function QuizPage() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<ResultType, number>>({
    A: 0, B: 0, C: 0, D: 0, E: 0,
  });
  const [answerHistory, setAnswerHistory] = useState<ResultType[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  function startQuiz() {
    setDirection("forward");
    setStep("quiz");
    setCurrent(0);
    setScores({ A: 0, B: 0, C: 0, D: 0, E: 0 });
    setAnswerHistory([]);
    setSelectedIdx(null);
  }

  function retake() {
    setDirection("forward");
    startQuiz();
  }

  function goBack() {
    if (selectedIdx !== null) return;
    setDirection("back");
    if (step === "result") {
      const prev = [...answerHistory];
      const last = prev.pop()!;
      setAnswerHistory(prev);
      setScores((s) => ({ ...s, [last]: s[last] - 1 }));
      setCurrent(QUESTIONS.length - 1);
      setStep("quiz");
    } else if (current === 0) {
      setStep("intro");
    } else {
      const prev = [...answerHistory];
      const last = prev.pop()!;
      setAnswerHistory(prev);
      setScores((s) => ({ ...s, [last]: s[last] - 1 }));
      setCurrent((c) => c - 1);
    }
  }

  function selectAnswer(type: ResultType, idx: number) {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    setTimeout(() => {
      setDirection("forward");
      setScores((s) => ({ ...s, [type]: s[type] + 1 }));
      setAnswerHistory((h) => [...h, type]);
      setSelectedIdx(null);
      if (current + 1 >= QUESTIONS.length) {
        setStep("result");
      } else {
        setCurrent((c) => c + 1);
      }
    }, 250);
  }

  const resultType = step === "result" ? getResult(scores) : null;
  const result = resultType ? RESULTS[resultType] : null;
  const progress = step === "quiz" ? (current / QUESTIONS.length) * 100 : 0;
  const canGoBack = step === "result" || step === "quiz";
  const animClass = direction === "forward" ? "quiz-enter-forward" : "quiz-enter-back";

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 pt-28 pb-24">

        {/* Top nav */}
        <div className="flex items-center justify-between mb-12" style={{ fontFamily: SYSTEM_FONT }}>
          <button
            onClick={goBack}
            disabled={!canGoBack}
            className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors disabled:opacity-0 disabled:pointer-events-none"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </button>
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
          >
            Home
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </a>
        </div>

        {/* Intro */}
        {step === "intro" && (
          <div key="intro" className={`flex flex-col gap-10 ${animClass}`}>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-white/40">
                Clarity Quiz
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                What pattern is<br />keeping you stuck?
              </h1>
            </div>

            <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: SYSTEM_FONT }}>
              12 questions. No judgment. Get clarity on the pattern that keeps showing up, and what to do about it.
            </p>

            <p className="text-xs text-white/60 leading-relaxed" style={{ fontFamily: SYSTEM_FONT }}>
              This quiz is for educational purposes only and is not a substitute for professional advice, therapy, or diagnosis.
            </p>

            <button
              onClick={startQuiz}
              className="self-start px-8 py-3 font-semibold rounded-full transition-colors"
              style={{
                backgroundColor: "#E8FF8D",
                color: "#1A1A2E",
                fontFamily: SYSTEM_FONT,
              }}
            >
              Start Quiz
            </button>
          </div>
        )}

        {/* Quiz */}
        {step === "quiz" && (
          <div key={current} className={`flex flex-col gap-8 ${animClass}`}>
            {/* Progress */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-white/40" style={{ fontFamily: SYSTEM_FONT }}>
                Question {current + 1} of {QUESTIONS.length}
              </p>
              <div className="h-px bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progress}%`, backgroundColor: "#E8FF8D" }}
                />
              </div>
            </div>

            {/* Question — system font override to avoid Chillax */}
            <h2
              className="text-2xl sm:text-3xl font-bold leading-snug"
              style={{ fontFamily: SYSTEM_FONT }}
            >
              {QUESTIONS[current].text}
            </h2>

            {/* Answers */}
            <div className="flex flex-col gap-3">
              {QUESTIONS[current].answers.map((answer, i) => {
                const isSelected = selectedIdx === i;
                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(answer.type, i)}
                    disabled={selectedIdx !== null}
                    className="w-full text-left px-6 py-4 rounded-2xl border transition-all duration-200 text-base leading-snug"
                    style={{
                      fontFamily: SYSTEM_FONT,
                      background: isSelected
                        ? "#E8FF8D"
                        : "linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 100%)",
                      borderColor: isSelected ? "#E8FF8D" : "rgba(255,255,255,0.15)",
                      color: isSelected ? "#000000" : "rgba(255,255,255,0.85)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {answer.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Result */}
        {step === "result" && result && resultType && (
          <div key="result" className={`flex flex-col gap-10 ${animClass}`}>
            <div className="flex w-full flex-col items-center gap-6 text-center sm:gap-8">
              <div className="flex flex-col gap-2">
                <p className="text-white/50 text-lg" style={{ fontFamily: SYSTEM_FONT }}>
                  You may be experiencing:
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                  {result.name}
                </h1>
              </div>

              {resultType && (
                <div
                  className="-mt-1 flex min-h-60 w-full justify-center sm:-mt-2 sm:min-h-72"
                  aria-hidden
                >
                  <LottieAnimation
                    key={resultType}
                    animationData={RESULT_LOTTIE[resultType]}
                    loop
                    className="h-60 w-60 shrink-0 opacity-90 sm:h-72 sm:w-72 [&_svg]:size-full"
                  />
                </div>
              )}
            </div>

            <div
              className="mx-auto w-full max-w-lg border-l-2 pl-6"
              style={{ borderColor: "#E8FF8D" }}
            >
              <p className="text-lg leading-relaxed text-white/70" style={{ fontFamily: SYSTEM_FONT }}>
                {result.description}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <a
                href={result.contentUrl}
                className="px-8 py-3 font-semibold rounded-full transition-colors"
                style={{
                  backgroundColor: "#E8FF8D",
                  color: "#1A1A2E",
                  fontFamily: SYSTEM_FONT,
                }}
              >
                Explore Free Resources
              </a>
              <button
                onClick={retake}
                className="rounded-full border border-white/20 px-8 py-3 text-sm text-white/60 transition-colors hover:border-white/50 hover:text-white"
                style={{ fontFamily: SYSTEM_FONT }}
              >
                Retake Quiz
              </button>
            </div>

            <p
              className="mx-auto max-w-lg text-center text-xs leading-relaxed text-white/60"
              style={{ fontFamily: SYSTEM_FONT }}
            >
              This quiz is for educational purposes only and is not a substitute for professional advice, therapy, or diagnosis.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
