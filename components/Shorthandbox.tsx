"use client";
import React, { useState } from "react";
import { ShorthandPassage } from "@/lib/shorthandData";

interface ShorthandBoxProps {
  passage: ShorthandPassage;
}

export default function ShorthandBox({ passage }: ShorthandBoxProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="rounded-xl border border-zinc-700/50 bg-zinc-800/30 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-700/40">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 inline-block" />
          <span className="text-xs text-zinc-400 font-medium tracking-wide uppercase">
            Pitman Shorthand
          </span>
        </div>
        <span className="text-xs text-zinc-600">{passage.title}</span>
      </div>

      {/* Shorthand Image */}
      <div className="bg-white p-3 min-h-[180px] flex items-center justify-center">
        {!imgError ? (
          <img
            src={passage.imageUrl}
            alt="Pitman shorthand passage"
            className="w-full object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <p className="text-zinc-400 text-sm text-center">
            Image load nahi ho saki. Internet connection check karein.
          </p>
        )}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-2 border-t border-zinc-700/40">
        <p className="text-xs text-zinc-500">
          📖 Upar shorthand image ko parhein aur niche English mein type karein
          <span className="ml-2 text-zinc-600">• {passage.wordCount} words</span>
        </p>
      </div>
    </div>
  );
}