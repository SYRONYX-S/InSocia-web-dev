'use client';

import { useEffect, useRef, useState } from 'react';

export function useAutoPlayProgress(total, intervalMs = 5500) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastTimeRef = useRef(null);
  const speedRef = useRef(1);
  const runningRef = useRef(true);

  const running = !isPaused && !isHovered;
  runningRef.current = running;

  const selectIndex = (idx) => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setActiveIndex(idx);
  };

  const prev = () => selectIndex((activeIndex - 1 + total) % total);
  const next = () => selectIndex((activeIndex + 1) % total);

  useEffect(() => {
    let rafId;
    const tick = (now) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = Math.min(now - lastTimeRef.current, 64);
      lastTimeRef.current = now;

      // Inertial speed damping: glides smoothly to 0 on hover/pause and accelerates smoothly on resume
      const targetSpeed = runningRef.current ? 1 : 0;
      speedRef.current += (targetSpeed - speedRef.current) * 0.085;
      if (Math.abs(targetSpeed - speedRef.current) < 0.002) {
        speedRef.current = targetSpeed;
      }

      if (speedRef.current > 0) {
        elapsedRef.current += delta * speedRef.current;

        if (elapsedRef.current >= intervalMs) {
          elapsedRef.current = 0;
          setProgress(0);
          setActiveIndex((i) => (i + 1) % total);
        } else {
          setProgress(elapsedRef.current / intervalMs);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [intervalMs, total]);

  return {
    activeIndex,
    setActiveIndex: selectIndex,
    prev,
    next,
    isPaused,
    setIsPaused,
    setIsHovered,
    progress,
  };
}
