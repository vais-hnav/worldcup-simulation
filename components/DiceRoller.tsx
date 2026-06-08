"use client";

import { motion } from "framer-motion";
import { Dices } from "lucide-react";
import type { RolledSquad } from "@/lib/game/types";

interface DiceRollerProps {
  roll?: RolledSquad;
  rolling?: boolean;
  disabled?: boolean;
  buttonLabel?: string;
  onRoll: () => void;
}

export function DiceRoller({ roll, rolling = false, disabled = false, buttonLabel = "Roll", onRoll }: DiceRollerProps) {
  return (
    <div className="glass rounded-lg p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--gold)]">Current roll</p>
          <div className="mt-2 flex items-center gap-3">
            <motion.span
              animate={rolling ? { rotate: 360, scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
              className="grid h-14 w-14 place-items-center rounded-lg border border-white/18 bg-white/10 text-3xl"
              transition={{ duration: 0.6 }}
            >
              {roll?.country.flagEmoji ?? "🎲"}
            </motion.span>
            <div>
              <h2 className="text-xl font-bold text-white">
                {roll ? roll.squad.displayName : "Roll a historic squad"}
              </h2>
              <p className="text-sm text-slate-300">
                {roll ? `${roll.country.name} · ${roll.players.length} available players` : "One roll, one pick."}
              </p>
            </div>
          </div>
        </div>
        <button
          aria-label="Roll a squad"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-semibold text-[#10140f] shadow-lg shadow-yellow-500/20 transition hover:brightness-110 disabled:opacity-50"
          disabled={disabled || rolling}
          onClick={onRoll}
          type="button"
        >
          <Dices aria-hidden className="h-5 w-5" />
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
