"use client";

import { getPlayer } from "@/lib/data/demo-data";
import { getFormation } from "@/lib/game/formations";
import type { DraftState, FormationId, TeamLineup } from "@/lib/game/types";

interface PitchLineupProps {
  title: string;
  formationId: FormationId;
  draftState?: DraftState;
  lineup?: TeamLineup;
  hiddenRatings?: boolean;
}

export function PitchLineup({ title, formationId, draftState, lineup, hiddenRatings = false }: PitchLineupProps) {
  const formation = getFormation(formationId);
  const picks = draftState?.picks ?? lineup?.picks ?? [];
  const pickedBySlot = new Map(picks.map((pick) => [pick.slotId, pick]));

  return (
    <section className="glass rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--gold)]">{formation.name}</p>
          <h2 className="text-lg font-bold text-white">{title}</h2>
        </div>
        <p className="text-sm text-slate-300">{picks.length}/11</p>
      </div>
      <div className="pitch h-[420px] overflow-hidden rounded-lg">
        {formation.slots.map((slot) => {
          const pick = pickedBySlot.get(slot.id);
          const player = pick ? getPlayer(pick.playerId) : undefined;
          const hidden = Boolean(pick && pick.playerId.startsWith("hidden"));

          return (
            <div
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              key={slot.id}
              style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
            >
              <div className="w-24 rounded border border-white/20 bg-[#07130f]/88 p-2 text-center shadow-lg backdrop-blur">
                <p className="text-[11px] font-bold text-[var(--gold)]">{slot.label}</p>
                <p className="mt-1 truncate text-xs font-semibold text-white">
                  {hidden ? "Hidden pick" : player?.name.split(" ").slice(-1)[0] ?? "Open"}
                </p>
                <p className="mt-1 text-[10px] text-slate-300">
                  {player && !hiddenRatings ? `${Math.round(player.rating * (pick?.fit ?? 1))} OVR` : "Ready"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
