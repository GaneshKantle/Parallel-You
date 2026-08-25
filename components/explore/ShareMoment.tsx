"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { SharePosterFacts } from "@/lib/shareMoment";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ShareMoment({
  facts,
  sharePath,
}: {
  facts: SharePosterFacts;
  sharePath: string;
}) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const shareUrl = useCallback(() => {
    if (typeof window === "undefined") {
      return "";
    }
    return `${window.location.origin}${sharePath}`;
  }, [sharePath]);

  const onCopy = useCallback(async () => {
    const url = shareUrl();
    if (!url) {
      return;
    }

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Parallel You",
          text: "This was my moment.",
          url,
        });
      } catch {
        // Cancelled or unsupported — leave the page as-is.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, [shareUrl]);

  return (
    <section className="relative overflow-hidden border-t border-line px-6 py-32 sm:px-12 lg:px-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: reduceMotion ? 0.2 : 0.8, ease: EASE }}
        className="relative"
      >
        <p className="text-[11px] tracking-[0.42em] text-faint">
          THIS WAS MY MOMENT
        </p>
        <h2 className="mt-8 max-w-xl font-display text-[clamp(2.2rem,6vw,4.25rem)] leading-[0.95]">
          A poster from the night you arrived
        </h2>
        <p className="mt-6 max-w-md text-sm leading-7 text-muted">
          A quiet card of what we could know — date, place, sky, and one note
          from the world that was already turning.
        </p>

        <article
          aria-label="Shareable moment poster"
          className="relative mx-auto mt-16 max-w-lg border border-line bg-void-elevated/40 px-8 py-14 sm:px-12 sm:py-16"
        >
          <p className="text-[11px] tracking-[0.42em] text-starlight">
            PARALLEL YOU
          </p>
          <p className="mt-8 font-display text-[clamp(2rem,6vw,3.6rem)] leading-[0.95]">
            {facts.displayDate}
          </p>
          <p className="mt-4 font-display text-xl tracking-[0.12em] text-muted">
            {facts.displayTime}
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.28em] text-faint">
            {facts.locationLabel}
          </p>

          <div className="mt-12 space-y-6 border-t border-line pt-10 text-sm leading-7 text-muted">
            {facts.moonPhase ? (
              <p>The moon was {facts.moonPhase.toLowerCase()}.</p>
            ) : null}
            <p>
              About {facts.daysAlive.toLocaleString("en-US")} days of a life, so
              far.
              <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-faint">
                Calculated from the birth instant.
              </span>
            </p>
            {facts.highlight ? (
              <p>
                Around then: {facts.highlight.title}.
                <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-faint">
                  Historical record — {facts.highlight.citation}
                </span>
              </p>
            ) : null}
          </div>
        </article>

        <div className="mx-auto mt-12 flex max-w-lg flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onCopy}
            className="text-[12px] tracking-[0.34em] text-starlight transition-opacity hover:opacity-80"
          >
            {copied ? "LINK COPIED" : "SHARE THIS MOMENT"}
          </button>
          <Link
            href="/"
            className="text-[12px] tracking-[0.34em] text-muted transition-colors hover:text-starlight"
          >
            FIND YOURS →
          </Link>
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-[11px] leading-relaxed text-faint">
          The link carries only the birth date, time, and place you entered —
          not a name, and not an account.
        </p>
      </motion.div>
    </section>
  );
}
