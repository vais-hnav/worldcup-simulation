"use client";

import { motion } from "framer-motion";
import { Play, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { MatchResult, MatchTimelineEvent } from "@/lib/game/types";
import { TimelineEvent } from "@/components/TimelineEvent";

interface MatchSimulatorProps {
  result?: MatchResult;
  timeline?: MatchTimelineEvent[];
  onStart?: () => void;
  onRevealComplete?: () => void;
}

function clampDuration(value: number) {
  return Math.min(25_000, Math.max(15_000, value));
}

export function MatchSimulator({
  result,
  timeline = result?.timeline ?? [],
  onStart,
  onRevealComplete,
}: MatchSimulatorProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const revealComplete = Boolean(result && timeline.length > 0 && visibleCount >= timeline.length);

  useEffect(() => {
    if (!timeline.length) {
      setVisibleCount(0);
      setElapsedMs(0);
      return;
    }

    setVisibleCount(0);
    setElapsedMs(0);
    const duration = clampDuration(timeline.length * 1_800);
    const stepMs = duration / timeline.length;
    const startedAt = Date.now();

    const progressInterval = window.setInterval(() => {
      setElapsedMs(Math.min(duration, Date.now() - startedAt));
    }, 250);

    const revealInterval = window.setInterval(() => {
      setVisibleCount((count) => {
        if (count >= timeline.length) {
          window.clearInterval(revealInterval);
          return count;
        }

        return count + 1;
      });
    }, stepMs);

    return () => {
      window.clearInterval(progressInterval);
      window.clearInterval(revealInterval);
    };
  }, [timeline]);

  useEffect(() => {
    if (revealComplete) {
      onRevealComplete?.();
    }
  }, [onRevealComplete, revealComplete]);

  return (
    <section className="glass rounded-lg p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--gold)]">Match simulation</p>
          <h2 className="mt-1 text-2xl font-black text-white">
            {result && revealComplete
              ? `${result.homeName} ${result.homeScore} - ${result.awayScore} ${result.awayName}`
              : result
                ? `${result.homeName} vs ${result.awayName}`
                : "Ready for kickoff"}
          </h2>
          {result && !revealComplete ? (
            <div className="mt-3 max-w-md">
              <div className="h-2 overflow-hidden rounded bg-white/10">
                <motion.div
                  animate={{ width: `${Math.min(100, (visibleCount / Math.max(timeline.length, 1)) * 100)}%` }}
                  className="h-full rounded bg-[var(--gold)]"
                />
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Simulating the final... {Math.round(elapsedMs / 1000)}s
              </p>
            </div>
          ) : null}
          {revealComplete && result?.penaltyShootout ? (
            <p className="mt-1 text-sm text-slate-300">
              Penalties: {result.penaltyShootout.home}-{result.penaltyShootout.away}
            </p>
          ) : null}
        </div>
        {onStart && !result ? (
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110"
            onClick={onStart}
            type="button"
          >
            <Play aria-hidden className="h-5 w-5" />
            Start match
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-4 py-3 text-sm text-slate-200">
            <Trophy aria-hidden className="h-5 w-5 text-[var(--gold)]" />
            MVP {revealComplete ? result?.mvp : "TBD"}
          </div>
        )}
      </div>
      {result && revealComplete ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <Stat label="xG" value={`${result.stats.xgHome} - ${result.stats.xgAway}`} />
          <Stat label="Shots" value={`${result.stats.shotsHome} - ${result.stats.shotsAway}`} />
          <Stat label="Possession" value={`${result.stats.possessionHome}% - ${result.stats.possessionAway}%`} />
          <Stat label="Cards" value={`${result.stats.cardsHome} - ${result.stats.cardsAway}`} />
        </div>
      ) : null}
      <div className="mt-5 space-y-3">
        {timeline.slice(0, visibleCount).map((event) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 10 }}
            key={event.id}
            transition={{ duration: 0.25 }}
          >
            <TimelineEvent event={event} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/7 p-3">
      <p className="text-xs uppercase text-slate-400">{label}</p>
      <p className="mt-1 font-bold text-white">{value}</p>
    </div>
  );
}
