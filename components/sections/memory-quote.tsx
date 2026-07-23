"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import type { Quote } from "@/lib/types";

/**
 * A full-width quote that fades and drifts into view between chapters — a beat
 * of quiet between the busier gallery sections.
 */
export function MemoryQuote({ quote }: { quote: Quote }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    reduced ? [1, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [0, 0, 0] : [40, 0, -40]);

  return (
    <div
      ref={ref}
      className="flex min-h-[60vh] items-center justify-center px-6 py-24"
    >
      <motion.blockquote
        style={{ opacity, y }}
        className="max-w-4xl text-center"
      >
        <span aria-hidden className="font-serif text-5xl text-gold/50">
          “
        </span>
        <p className="font-serif text-3xl italic leading-snug tracking-tight text-soft sm:text-4xl md:text-5xl">
          {quote.text}
        </p>
        {quote.author && (
          <footer className="mt-6 font-body text-sm uppercase tracking-widerlux text-muted">
            — {quote.author}
          </footer>
        )}
      </motion.blockquote>
    </div>
  );
}
