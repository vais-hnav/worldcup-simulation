"use client";

import { Wifi, WifiOff } from "lucide-react";
import type { RoomPlayerState } from "@/lib/game/types";

interface OpponentProgressProps {
  opponent?: RoomPlayerState;
}

export function OpponentProgress({ opponent }: OpponentProgressProps) {
  if (!opponent) {
    return (
      <div className="rounded-lg border border-dashed border-white/20 p-4 text-sm text-slate-300">
        Waiting for opponent.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/12 bg-white/7 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase text-slate-400">Opponent</p>
          <p className="font-semibold text-white">{opponent.username}</p>
        </div>
        {opponent.connected ? (
          <Wifi aria-label="Connected" className="h-5 w-5 text-[var(--grass)]" />
        ) : (
          <WifiOff aria-label="Disconnected" className="h-5 w-5 text-[var(--ruby)]" />
        )}
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded bg-white/10">
        <div
          className="h-full rounded bg-[var(--gold)] transition-all"
          style={{ width: `${(opponent.draftState.picks.length / 11) * 100}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-slate-300">{opponent.draftState.picks.length}/11 drafted</p>
    </div>
  );
}
