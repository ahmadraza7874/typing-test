"use client";
import React from "react";
import { TypingStats } from "@/types/typing";
import { Trophy, Zap, Rocket, CheckCircle, BookOpen, Sprout } from "lucide-react";

interface ResultModalProps {
  stats: TypingStats;
  onRetry: () => void;
  onNewText: () => void;
}

function getRating(wpm: number): { label: string; color: string; iconColor: string; Icon: React.ElementType } {
  if (wpm >= 100) return { label: "Legendary", color: "text-amber-400",   iconColor: "text-amber-400",   Icon: Trophy    };
  if (wpm >= 80)  return { label: "Expert",    color: "text-violet-400",  iconColor: "text-violet-400",  Icon: Zap       };
  if (wpm >= 60)  return { label: "Advanced",  color: "text-sky-400",     iconColor: "text-sky-400",     Icon: Rocket    };
  if (wpm >= 40)  return { label: "Average",   color: "text-emerald-400", iconColor: "text-emerald-400", Icon: CheckCircle };
  if (wpm >= 20)  return { label: "Beginner",  color: "text-orange-400",  iconColor: "text-orange-400",  Icon: BookOpen  };
  return                  { label: "Novice",   color: "text-zinc-400",    iconColor: "text-zinc-400",    Icon: Sprout    };
}

export default function ResultModal({ stats, onRetry, onNewText }: ResultModalProps) {
  const rating = getRating(stats.wpm);
  const { Icon } = rating;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <div className="relative w-full max-w-md">
        <div className="rounded-2xl border border-zinc-700/60 bg-zinc-900/95 shadow-2xl shadow-black/60 overflow-hidden">
          <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-sky-400 to-emerald-400" />
          <div className="p-8 flex flex-col items-center gap-6">
            <div className="text-center">
              <div className={`flex justify-center mb-3 ${rating.iconColor}`}>
                <Icon size={48} strokeWidth={1.5} />
              </div>
              <div className={`text-2xl font-bold tracking-tight ${rating.color}`}>{rating.label}</div>
              <div className="text-zinc-500 text-sm mt-1">Test Complete</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-7xl font-black text-emerald-400 tabular-nums leading-none">
                {stats.wpm}
              </div>
              <div className="text-sm text-zinc-500 uppercase tracking-widest mt-1">words per minute</div>
            </div>
            <div className="grid grid-cols-3 gap-3 w-full">
              {[
                { label: "Accuracy", value: `${stats.accuracy}%`, color: "text-sky-400" },
                { label: "Correct",  value: stats.correctChars,   color: "text-emerald-400" },
                { label: "Errors",   value: stats.incorrectChars, color: "text-rose-400" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-zinc-800/60 border border-zinc-700/40 p-3 text-center">
                  <div className={`font-mono text-xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="text-sm text-zinc-500">
              Completed in <span className="text-zinc-300 font-mono font-medium">{stats.elapsedTime}s</span>
            </div>
            <div className="flex gap-3 w-full">
              <button onClick={onRetry}
                className="flex-1 rounded-xl bg-violet-500 hover:bg-violet-400 active:scale-[0.98] text-white font-semibold py-3 transition-all duration-150 cursor-pointer">
                Try Again
              </button>
              <button onClick={onNewText}
                className="flex-1 rounded-xl border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800/60 active:scale-[0.98] text-zinc-300 font-semibold py-3 transition-all duration-150 cursor-pointer">
                New Text
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}