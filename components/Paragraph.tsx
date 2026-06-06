"use client";
import React, { useRef, useEffect } from "react";
import { CharState } from "@/types/typing";

interface ParagraphProps {
  charStates: CharState[];
  currentIndex: number;
}

export default function Paragraph({ charStates, currentIndex }: ParagraphProps) {
  const currentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [currentIndex]);

  return (
    <div className="relative font-mono text-lg leading-relaxed tracking-wide p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/60 backdrop-blur-sm max-h-40 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-zinc-950 to-transparent z-10" />
      <div className="overflow-hidden max-h-28">
        {charStates.map((cs, i) => (
          <span
            key={i}
            ref={i === currentIndex ? currentRef : null}
            className={`relative transition-colors duration-75 ${
              cs.status === "correct"   ? "text-emerald-400" :
              cs.status === "incorrect" ? "text-rose-500 bg-rose-500/20 rounded-sm" :
              cs.status === "current"   ? "text-zinc-100 bg-violet-500/40 rounded-sm" :
              "text-zinc-500"
            }`}
          >
            {cs.char}
          </span>
        ))}
      </div>
    </div>
  );
}