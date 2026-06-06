"use client";
import React from "react";

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

export default function Timer({ timeLeft, totalTime }: TimerProps) {
  const pct = (timeLeft / totalTime) * 100;
  const isWarning = timeLeft <= 10;
  const isDanger = timeLeft <= 5;

  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32" cy="32" r="28"
            fill="none" stroke="currentColor" strokeWidth="3"
            className="text-zinc-800"
          />
          <circle
            cx="32" cy="32" r="28"
            fill="none" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`transition-all duration-1000 ${
              isDanger ? "stroke-red-500" : isWarning ? "stroke-amber-400" : "stroke-emerald-400"
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-mono text-2xl font-bold tabular-nums ${
            isDanger ? "text-red-500" : isWarning ? "text-amber-400" : "text-zinc-100"
          }`}>
            {timeLeft}
          </span>
        </div>
      </div>
      <span className="text-xs text-zinc-500 uppercase tracking-widest">seconds</span>
    </div>
  );
}