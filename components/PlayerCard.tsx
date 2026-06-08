"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles } from "lucide-react";
import type { Country, Player } from "@/lib/game/types";

interface PlayerCardProps {
  player: Player;
  country?: Country;
  hiddenRating?: boolean;
  selected?: boolean;
  disabled?: boolean;
  fitLabel?: string;
  disabledReason?: string;
  onPick?: (playerId: string) => void;
}

export function PlayerCard({
  player,
  country,
  hiddenRating = false,
  selected = false,
  disabled = false,
  fitLabel,
  disabledReason,
  onPick,
}: PlayerCardProps) {
  return (
    <motion.button
      aria-label={disabled ? `${player.name} unavailable` : `Pick ${player.name}`}
      className={`rounded-lg border p-3 text-left transition ${
        selected
          ? "border-[var(--gold)] bg-[var(--gold)]/12"
          : "border-white/12 bg-white/7 hover:border-white/30 hover:bg-white/12"
      } disabled:cursor-not-allowed disabled:opacity-65 ${disabled ? "grayscale" : ""}`}
      disabled={disabled}
      layout
      onClick={() => onPick?.(player.id)}
      type="button"
      whileHover={disabled ? undefined : { y: -2 }}
    >
      <div className={disabled ? "blur-[1.5px]" : ""}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-lg">{country?.flagEmoji}</span>
              <p className="truncate font-semibold text-white">{player.name}</p>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              #{player.shirtNumber} · {player.preferredPosition} · {player.year} · {player.foot}
            </p>
          </div>
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded border border-white/14 bg-[#07130f]">
            <span className="text-lg font-black text-[var(--gold)]">{hiddenRating ? "??" : player.rating}</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-xs text-slate-200">
          <span className="rounded bg-white/8 px-2 py-1">ATK {hiddenRating ? "?" : player.attack}</span>
          <span className="rounded bg-white/8 px-2 py-1">MID {hiddenRating ? "?" : player.midfield}</span>
          <span className="rounded bg-white/8 px-2 py-1">DEF {hiddenRating ? "?" : player.defense}</span>
          <span className="rounded bg-white/8 px-2 py-1">MEN {hiddenRating ? "?" : player.mentality}</span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1">
            <Shield aria-hidden className="h-3.5 w-3.5" />
            {player.positions.join("/")}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--gold)]">
            <Sparkles aria-hidden className="h-3.5 w-3.5" />
            {fitLabel ?? `Star ${hiddenRating ? "?" : player.starPower}`}
          </span>
        </div>
      </div>
      {disabled && disabledReason ? (
        <div className="mt-3 rounded border border-white/10 bg-[#07130f]/80 px-2 py-1 text-xs font-semibold text-slate-300">
          {disabledReason}
        </div>
      ) : null}
    </motion.button>
  );
}
