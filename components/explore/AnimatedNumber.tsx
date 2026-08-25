"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { formatInteger } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-18% 0px" });
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const skip = reduced || !inView;
  const display = useCountUp(inView ? value : 0, skip, decimals);

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="font-display text-[clamp(3.4rem,14vw,9rem)] leading-none tracking-[-0.04em]"
    >
      {prefix}
      {decimals > 0 ? display : formatInteger(Number(display))}
    </motion.p>
  );
}

function useCountUp(target: number, skip: boolean, decimals: number): string {
  const [value, setValue] = useState(skip ? target : 0);

  useEffect(() => {
    if (skip) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 700;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [target, skip]);

  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return String(Math.round(value));
}
