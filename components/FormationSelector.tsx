"use client";

import { Check } from "lucide-react";
import { formationIds, formations, countSlotsByRole } from "@/lib/game/formations";
import type { FormationId } from "@/lib/game/types";

interface FormationSelectorProps {
  value: FormationId;
  onChange: (formation: FormationId) => void;
}

export function FormationSelector({ value, onChange }: FormationSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {formationIds.map((formationId) => {
        const formation = formations[formationId];
        const counts = countSlotsByRole(formationId);
        const selected = formationId === value;

        return (
          <button
            aria-pressed={selected}
            className={`rounded-lg border p-4 text-left transition ${
              selected
                ? "border-[var(--gold)] bg-white/14"
                : "border-white/12 bg-white/6 hover:border-white/28 hover:bg-white/10"
            }`}
            key={formationId}
            onClick={() => onChange(formationId)}
            type="button"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-semibold text-white">{formation.name}</span>
              {selected ? <Check aria-hidden className="h-5 w-5 text-[var(--gold)]" /> : null}
            </div>
            <p className="mt-2 text-sm text-slate-300">{formation.description}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
              <span className="rounded bg-white/10 px-2 py-1">DEF {counts.DEF}</span>
              <span className="rounded bg-white/10 px-2 py-1">MID {counts.MID}</span>
              <span className="rounded bg-white/10 px-2 py-1">FWD {counts.FWD}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
