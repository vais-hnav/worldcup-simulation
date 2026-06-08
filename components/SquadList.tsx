"use client";

import { getPositionFit } from "@/lib/game/formations";
import type { LineupSlot, Player, RolledSquad } from "@/lib/game/types";
import { PlayerCard } from "@/components/PlayerCard";

interface SquadListProps {
  roll?: RolledSquad;
  openSlots: LineupSlot[];
  hiddenRatings?: boolean;
  disabledPlayerIds?: string[];
  onPick: (playerId: string) => void;
}

export function SquadList({
  roll,
  openSlots,
  hiddenRatings = false,
  disabledPlayerIds = [],
  onPick,
}: SquadListProps) {
  const disabled = new Set(disabledPlayerIds);

  if (!roll) {
    return (
      <div className="glass rounded-lg p-6 text-center text-slate-300">
        Roll to reveal a squad pool. Your pick can be placed in the best compatible open slot.
      </div>
    );
  }

  function bestFit(player: Player) {
    const fit = openSlots
      .map((slot) => getPositionFit(player, slot))
      .filter((item) => item.canAssign)
      .sort((left, right) => right.fit - left.fit)[0];

    return fit ? `${Math.round(fit.fit * 100)}% fit` : "No fit";
  }

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {roll.players.map((player) => (
        <PlayerCard
          country={roll.country}
          disabled={disabled.has(player.id) || openSlots.length === 0}
          fitLabel={bestFit(player)}
          hiddenRating={hiddenRatings}
          key={player.id}
          onPick={onPick}
          player={player}
        />
      ))}
    </div>
  );
}
