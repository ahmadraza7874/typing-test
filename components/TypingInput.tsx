"use client";
import React, { useRef, useEffect } from "react";

interface TypingInputProps {
  value: string;
  onChange: (val: string) => void;
  disabled: boolean;
  onStart: () => void;
  placeholder?: string;
}

export default function TypingInput({
  value, onChange, disabled, onStart,
  placeholder = "Start typing to begin the test...",
}: TypingInputProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (disabled) return;
    const val = e.target.value;
    onChange(val);
    if (val.length === 1) onStart();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") e.preventDefault();
  };

  return (
    <div className="relative group">
      <textarea
        ref={inputRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={3}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        className={`w-full resize-none font-mono text-base rounded-xl border px-5 py-4 outline-none transition-all duration-200 leading-relaxed
          bg-zinc-900/80 text-zinc-200 placeholder-zinc-600
          ${disabled
            ? "border-zinc-800 opacity-40 cursor-not-allowed"
            : "border-zinc-700 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/20 hover:border-zinc-600"
          }`}
      />
      {!disabled && (
        <div className="absolute right-4 bottom-3 text-xs text-zinc-600 font-mono">
          {value.length} chars
        </div>
      )}
    </div>
  );
}