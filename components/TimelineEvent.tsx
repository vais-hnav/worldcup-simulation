"use client";

import { CircleDot, Flag, ShieldAlert, Sparkles, Trophy } from "lucide-react";
import type { MatchTimelineEvent } from "@/lib/game/types";

interface TimelineEventProps {
  event: MatchTimelineEvent;
}

export function TimelineEvent({ event }: TimelineEventProps) {
  const Icon =
    event.type === "goal"
      ? Trophy
      : event.type === "card"
        ? ShieldAlert
        : event.type === "final"
          ? Flag
          : event.type === "kickoff"
            ? CircleDot
            : Sparkles;

  return (
    <div className="flex gap-3 rounded-lg border border-white/10 bg-white/7 p-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded bg-white/10">
        <Icon aria-hidden className="h-5 w-5 text-[var(--gold)]" />
      </div>
      <div>
        <p className="text-sm font-bold text-white">
          {event.minute} min · {event.title}
        </p>
        <p className="mt-1 text-sm text-slate-300">{event.description}</p>
      </div>
    </div>
  );
}
