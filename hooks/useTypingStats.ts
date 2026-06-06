"use client";
import { useMemo } from "react";
import { CharState, TypingStats } from "@/types/typing";
import { calculateStats } from "@/lib/calculateStats";

export function useTypingStats(
  typed: string,
  target: string,
  elapsed: number
): { charStates: CharState[]; stats: TypingStats } {
  const charStates: CharState[] = useMemo(() => {
    return target.split("").map((char, i) => {
      if (i < typed.length) {
        return {
          char,
          status: typed[i] === char ? "correct" : "incorrect",
        };
      }
      if (i === typed.length) {
        return { char, status: "current" };
      }
      return { char, status: "idle" };
    });
  }, [typed, target]);

  const stats: TypingStats = useMemo(() => {
    return calculateStats(typed, target, elapsed);
  }, [typed, target, elapsed]);

  return { charStates, stats };
}