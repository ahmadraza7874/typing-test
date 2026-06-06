"use client";
import React from "react";
import { TypingStats } from "@/types/typing";

interface StatsProps {
  stats: TypingStats;
}

function StatCard({ label, value, unit, color }: {
  label: string; value: number | string; unit?: string; color: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-2 sm:px-4">
      <div className={`font-mono text-xl sm:text-3xl font-bold tabular-nums ${color}`}>
        {value}
        {unit && <span className="text-sm sm:text-lg ml-0.5 opacity-70">{unit}</span>}
      </div>
      <div className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest">{label}</div>
    </div>
  );
}

export default function Stats({ stats }: StatsProps) {
  return (
    <div className="grid grid-cols-4 sm:flex sm:items-center sm:justify-center gap-2 sm:gap-0 sm:divide-x divide-zinc-800 w-full sm:w-auto">
      <StatCard label="WPM"      value={stats.wpm}            color="text-emerald-400" />
      <StatCard label="Accuracy" value={stats.accuracy} unit="%" color="text-sky-400" />
      <StatCard label="Correct"  value={stats.correctChars}   color="text-violet-400" />
      <StatCard label="Errors"   value={stats.incorrectChars} color="text-rose-400" />
    </div>
  );
}

