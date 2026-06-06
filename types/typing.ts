export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  elapsedTime: number;
}

export interface CharState {
  char: string;
  status: "idle" | "correct" | "incorrect" | "current";
}

export type TestStatus = "idle" | "running" | "finished";

export interface TestResult extends TypingStats {
  paragraph: string;
  timestamp: number;
}