"use client";
import React, { useState, useCallback, useEffect } from "react";
import { getRandomPassage, getNextPassage, ShorthandPassage } from "@/lib/shorthandData";
import ShorthandBox from "./Shorthandbox";
import { useTimer } from "@/hooks/useTimer";
import { useTypingStats } from "@/hooks/useTypingStats";
import { TestStatus } from "@/types/typing";
// import Paragraph from "./Paragraph";
import TypingInput from "./TypingInput";
import Stats from "./Stats";
import Timer from "./Timer";
import ResultModal from "./ResultModel";

const DURATION_OPTIONS = [30, 60, 120] as const;
type Duration = (typeof DURATION_OPTIONS)[number];

export default function TypingTest() {
  const [passage, setPassage] = useState<ShorthandPassage | null>(null);
const paragraph = passage?.english ?? "";
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<TestStatus>("idle");
  const [duration, setDuration] = useState<Duration>(60);

  const { timeLeft, elapsed, isFinished, start, stop, reset } = useTimer(duration);
  const { charStates, stats } = useTypingStats(typed, paragraph, elapsed);

  const isComplete = typed.length >= paragraph.length;

 useEffect(() => {
  setPassage(getRandomPassage());
}, []);

  useEffect(() => {
    if ((isFinished || isComplete) && status === "running") {
      stop();
      setStatus("finished");
    }
  }, [isFinished, isComplete, status, stop]);

  const handleStart = useCallback(() => {
    if (status === "idle") {
      setStatus("running");
      start();
    }
  }, [status, start]);

  const handleTyped = useCallback((val: string) => {
    if (status === "finished") return;
    if (val.length > paragraph.length) return;
    setTyped(val);
  }, [status, paragraph.length]);

  const handleRetry = useCallback(() => {
    setTyped("");
    setStatus("idle");
    reset();
  }, [reset]);
const handleNewText = useCallback(() => {
  setPassage(prev => prev ? getNextPassage(prev.id) : getRandomPassage());
  setTyped("");
  setStatus("idle");
  reset();
}, [reset]);

  const handleDuration = (d: Duration) => {
    if (status !== "idle") return;
    setDuration(d);
    reset();
  };

  const progress = paragraph.length > 0 ? (typed.length / paragraph.length) * 100 : 0;

  if (!paragraph) return null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-10">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-violet-900/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-emerald-900/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl flex flex-col gap-5 sm:gap-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-100">
            type<span className="text-violet-400">.</span>fast
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1 tracking-wide">
            Test your typing speed & accuracy
          </p>
        </div>

        {/* Duration selector */}
        <div className="flex justify-center gap-2">
          {DURATION_OPTIONS.map((d) => (
            <button
              key={d}
              onClick={() => handleDuration(d)}
              disabled={status !== "idle"}
              className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-150 border cursor-pointer
                ${duration === d
                  ? "bg-violet-500 border-violet-500 text-white"
                  : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed"
                }`}
            >
              {d}s
            </button>
          ))}
        </div>

        {/* Main card */}
        <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 shadow-xl shadow-black/30">

          {/* Top row: stats + timer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
            <Stats stats={stats} />
            <Timer timeLeft={timeLeft} totalTime={duration} />
          </div>

          {/* Progress bar */}
          <div className="h-1 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Paragraph display */}
       {passage && <ShorthandBox passage={passage} />}

          {/* Typing input */}
          <TypingInput
            value={typed}
            onChange={handleTyped}
            disabled={status === "finished"}
            onStart={handleStart}
          />

          {/* Bottom hint */}
          <div className="text-center text-xs text-zinc-600">
            {status === "idle"     && "Start typing to begin the timer"}
            {status === "running"  && "Keep going! Don't stop now."}
            {status === "finished" && "Test complete!"}
          </div>
        </div>

        {/* Reset button */}
        {status === "running" && (
          <div className="flex justify-center">
            <button
              onClick={handleRetry}
              className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2 cursor-pointer"
            >
              Reset test
            </button>
          </div>
        )}
      </div>

      {/* Result modal */}
      {status === "finished" && (
        <ResultModal stats={stats} onRetry={handleRetry} onNewText={handleNewText} />
      )}
    </div>
  );
}

