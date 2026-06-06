import { TypingStats } from "@/types/typing";

export function calculateStats(
  typed: string,
  target: string,
  elapsedSeconds: number
): TypingStats {
  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }

  const totalChars = typed.length;
  const minutes = elapsedSeconds / 60 || 0.0001;
  const wpm = Math.round(correctChars / 5 / minutes);
  const accuracy =
    totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

  return {
    wpm,
    accuracy,
    correctChars,
    incorrectChars,
    totalChars,
    elapsedTime: elapsedSeconds,
  };
}

export function calculateRealTimeWpm(
  correctChars: number,
  elapsedSeconds: number
): number {
  if (elapsedSeconds === 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(correctChars / 5 / minutes);
}