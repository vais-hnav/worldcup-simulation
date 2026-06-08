"use client";

import { motion } from "framer-motion";
import { SkipForward } from "lucide-react";
import { getOpenSlots } from "@/lib/game/draft";
import { getFormation } from "@/lib/game/formations";
import type { DraftState } from "@/lib/game/types";
import { DiceRoller } from "@/components/DiceRoller";
import { PitchLineup } from "@/components/PitchLineup";
import { SquadList } from "@/components/SquadList";

interface DraftBoardProps {
  title: string;
  draftState: DraftState;
  hiddenRatings?: boolean;
  opponentSlot?: React.ReactNode;
  disabled?: boolean;
  onRoll: () => void;
  onPick: (playerId: string, slotId?: string) => void;
  onSkip: () => void;
}

export function DraftBoard({
  title,
  draftState,
  hiddenRatings = false,
  opponentSlot,
  disabled = false,
  onRoll,
  onPick,
  onSkip,
}: DraftBoardProps) {
  const openSlots = getOpenSlots(draftState);
  const formation = getFormation(draftState.formationId);
  const pickedIds = draftState.picks.map((pick) => pick.playerId);

  return (
    <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
      <div className="space-y-5">
        <PitchLineup
          draftState={draftState}
          formationId={draftState.formationId}
          hiddenRatings={hiddenRatings}
          title={title}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <div className="rounded-lg border border-white/12 bg-white/7 p-4">
            <p className="text-xs uppercase text-slate-400">Formation slots</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {formation.slots.map((slot) => {
                const filled = draftState.picks.some((pick) => pick.slotId === slot.id);

                return (
                  <span
                    className={`rounded px-2 py-1 text-xs ${
                      filled ? "bg-[var(--grass)]/20 text-emerald-100" : "bg-white/10 text-slate-300"
                    }`}
                    key={slot.id}
                  >
                    {slot.label}
                  </span>
                );
              })}
            </div>
          </div>
          {opponentSlot}
        </div>
      </div>
      <div className="space-y-5">
        <DiceRoller
          disabled={disabled || draftState.completed}
          onRoll={onRoll}
          roll={draftState.currentRoll}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-300">
              {draftState.completed
                ? "XI complete. Waiting for kickoff."
                : `${openSlots.length} slots open · ${draftState.skipsRemaining} skips left`}
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50"
            disabled={disabled || draftState.skipsRemaining <= 0 || !draftState.currentRoll || draftState.completed}
            onClick={onSkip}
            type="button"
          >
            <SkipForward aria-hidden className="h-4 w-4" />
            Skip
          </button>
        </div>
        <motion.div layout>
          <SquadList
            disabledPlayerIds={pickedIds}
            hiddenRatings={hiddenRatings}
            onPick={(playerId) => onPick(playerId)}
            openSlots={openSlots}
            roll={draftState.currentRoll}
          />
        </motion.div>
      </div>
    </div>
  );
}
