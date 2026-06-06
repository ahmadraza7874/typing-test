"use client";
import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer(initialSeconds: number = 60) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    setIsRunning(false);
    setTimeLeft(initialSeconds);
    setElapsed(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [initialSeconds]);

  const start = useCallback(() => {
    if (!isRunning) setIsRunning(true);
  }, [isRunning]);

  const stop = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(initialSeconds);
    setElapsed(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [initialSeconds]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            clearInterval(intervalRef.current!);
            return 0;
          }
          return prev - 1;
        });
        setElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const isFinished = timeLeft === 0;

  return { timeLeft, elapsed, isRunning, isFinished, start, stop, reset };
}