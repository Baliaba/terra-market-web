"use client";

import { useEffect, useRef, useState } from "react";

interface UseCountUpOptions {
  start?: number;
  end: number;
  durationMs?: number;
  formatter?: (value: number) => string;
  startOnMount?: boolean;
}

export function useCountUp(options: UseCountUpOptions) {
  const { start = 0, end, durationMs = 1200, formatter, startOnMount = false } =
    options;
  const [display, setDisplay] = useState<string>(() =>
    (formatter ?? defaultFormat)(start)
  );
  const startedRef = useRef<boolean>(false);

  function defaultFormat(value: number) {
    return Math.round(value).toLocaleString();
  }

  const startAnimation = () => {
    if (startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    const delta = end - start;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = start + delta * eased;
      setDisplay((formatter ?? defaultFormat)(value));
      if (t < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  useEffect(() => {
    if (startOnMount) startAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { text: display, start: startAnimation } as const;
}


