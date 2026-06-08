"use client";

import { ArrowLeft, RotateCcw, Trophy, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DraftBoard } from "@/components/DraftBoard";
import { FormationSelector } from "@/components/FormationSelector";
import { MatchSimulator } from "@/components/MatchSimulator";
import { ResultCard } from "@/components/ResultCard";
import {
  buildLineup,
  createCpuDraft,
  createDraftState,
  makeDraftPick,
  rerollCurrentSquad,
  rollSquad,
} from "@/lib/game/draft";
import { createSeededRandom } from "@/lib/game/random";
import { simulateMatch } from "@/lib/game/simulation";
import type { DraftMode, DraftState, FormationId, MatchResult, RerollMode, TeamLineup } from "@/lib/game/types";

type SoloMode = "solo" | "local";

export default function SoloPage() {
  const [mode, setMode] = useState<SoloMode>("solo");
  const [formationId, setFormationId] = useState<FormationId>("4-3-3");
  const [memoryMode, setMemoryMode] = useState(false);
  const [soloState, setSoloState] = useState(() => createDraftState("4-3-3"));
  const [localStates, setLocalStates] = useState<[DraftState, DraftState]>(() => [
    createDraftState("4-3-3"),
    createDraftState("4-3-3"),
  ]);
  const [activeLocalPlayer, setActiveLocalPlayer] = useState<0 | 1>(0);
  const [result, setResult] = useState<MatchResult>();
  const [cupResults, setCupResults] = useState<MatchResult[]>([]);
  const [lineups, setLineups] = useState<{ home: TeamLineup; away: TeamLineup }>();
  const [simulationComplete, setSimulationComplete] = useState(false);

  useEffect(() => {
    resetAll(formationId, memoryMode ? "memory" : "classic");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formationId, memoryMode]);

  const activeDraftState = mode === "solo" ? soloState : localStates[activeLocalPlayer];
  const activeTitle = mode === "solo" ? "Your XI" : `Player ${activeLocalPlayer + 1} XI`;

  function resetAll(nextFormation = formationId, draftMode: DraftMode = memoryMode ? "memory" : "classic") {
    setSoloState(createDraftState(nextFormation, draftMode));
    setLocalStates([createDraftState(nextFormation, draftMode), createDraftState(nextFormation, draftMode)]);
    setActiveLocalPlayer(0);
    setResult(undefined);
    setCupResults([]);
    setLineups(undefined);
    setSimulationComplete(false);
  }

  function updateActiveDraft(updater: (state: DraftState) => DraftState) {
    if (mode === "solo") {
      setSoloState((state) => updater(state));
      return;
    }

    setLocalStates((states) => {
      const next: [DraftState, DraftState] = [...states];
      next[activeLocalPlayer] = updater(states[activeLocalPlayer]);
      return next;
    });
  }

  function handleRoll() {
    updateActiveDraft((state) => ({
      ...state,
      currentRoll: state.currentRoll ?? rollSquad(state.picks.map((pick) => pick.playerId)),
    }));
  }

  function handlePick(playerId: string) {
    updateActiveDraft((state) => {
      const next = makeDraftPick(state, playerId).state;

      if (mode === "local" && next.completed && activeLocalPlayer === 0) {
        window.setTimeout(() => setActiveLocalPlayer(1), 250);
      }

      return next;
    });
  }

  function handleReroll(mode: RerollMode) {
    updateActiveDraft((state) => rerollCurrentSquad(state, mode));
  }

  function runSoloCup() {
    const home = buildLineup("You", soloState);
    const random = createSeededRandom(`solo-${Date.now()}`);
    const opponents = ["Group decider", "Quarter-final", "Semi-final", "Grand final"].map((round) => ({
      round,
      lineup: createCpuDraft(round, formationId, random),
    }));
    const matches = opponents.map((opponent, index) =>
      simulateMatch(home, opponent.lineup, {
        seed: `${home.name}-${opponent.round}-${index}-${soloState.picks.length}`,
        knockout: index > 0,
      }),
    );

    setCupResults(matches);
    setResult(matches.at(-1));
    setLineups({ home, away: opponents.at(-1)?.lineup ?? createCpuDraft("Grand final", formationId, random) });
    setSimulationComplete(false);
  }

  function runLocalFinal() {
    const home = buildLineup("Player 1", localStates[0]);
    const away = buildLineup("Player 2", localStates[1]);
    const match = simulateMatch(home, away, { seed: `local-${Date.now()}`, knockout: true });
    setResult(match);
    setCupResults([match]);
    setLineups({ home, away });
    setSimulationComplete(false);
  }

  const canSimulate = useMemo(() => {
    if (result) return false;
    if (mode === "solo") return soloState.completed;
    return localStates[0].completed && localStates[1].completed;
  }, [localStates, mode, result, soloState.completed]);

  return (
    <main className="stadium-shell min-h-screen px-5 py-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white" href="/">
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Home
          </Link>
          <button
            className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            onClick={() => resetAll()}
            type="button"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
            Reset
          </button>
        </div>

        <section className="mt-6 grid gap-5 lg:grid-cols-[360px_1fr]">
          <aside className="glass rounded-lg p-5">
            <p className="text-xs font-semibold uppercase text-[var(--gold)]">Solo lab</p>
            <h1 className="mt-2 text-3xl font-black text-white">Draft without waiting</h1>
            <div className="mt-5 grid gap-2">
              <ModePill active={mode === "solo"} icon={<Trophy aria-hidden className="h-4 w-4" />} label="Solo Draft" onClick={() => setMode("solo")} />
              <ModePill active={mode === "local"} icon={<Users aria-hidden className="h-4 w-4" />} label="Local Demo Mode" onClick={() => setMode("local")} />
            </div>
            <label className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/7 p-3 text-sm text-slate-200">
              Memory ratings
              <input checked={memoryMode} onChange={(event) => setMemoryMode(event.target.checked)} type="checkbox" />
            </label>
            <div className="mt-5">
              <FormationSelector onChange={setFormationId} value={formationId} />
            </div>
          </aside>

          <div className="space-y-5">
            {result ? (
              <>
                <MatchSimulator result={result} onRevealComplete={() => setSimulationComplete(true)} />
                {simulationComplete ? (
                  <ResultCard
                    homeLineup={lineups?.home}
                    awayLineup={lineups?.away}
                    onRematch={() => resetAll()}
                    result={result}
                  />
                ) : null}
              </>
            ) : (
              <>
                <DraftBoard
                  draftState={activeDraftState}
                  hiddenRatings={memoryMode}
                  onPick={handlePick}
                  onReroll={handleReroll}
                  onRoll={handleRoll}
                  opponentSlot={
                    mode === "local" ? (
                      <div className="rounded-lg border border-white/12 bg-white/7 p-4 text-sm text-slate-300">
                        Player 1: {localStates[0].picks.length}/11 · Player 2: {localStates[1].picks.length}/11
                      </div>
                    ) : undefined
                  }
                  title={activeTitle}
                />
                {canSimulate ? (
                  <button
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110"
                    onClick={mode === "solo" ? runSoloCup : runLocalFinal}
                    type="button"
                  >
                    <Trophy aria-hidden className="h-5 w-5" />
                    {mode === "solo" ? "Simulate cup run" : "Simulate local final"}
                  </button>
                ) : null}
              </>
            )}

            {simulationComplete && cupResults.length > 1 ? (
              <section className="glass rounded-lg p-5">
                <p className="text-xs font-semibold uppercase text-[var(--gold)]">Cup run</p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {cupResults.map((match, index) => (
                    <div className="rounded-lg border border-white/10 bg-white/7 p-3" key={match.id}>
                      <p className="text-xs uppercase text-slate-400">
                        {["Group decider", "Quarter-final", "Semi-final", "Grand final"][index]}
                      </p>
                      <p className="mt-1 font-bold text-white">
                        {match.homeName} {match.homeScore}-{match.awayScore} {match.awayName}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function ModePill({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
        active ? "border-[var(--gold)] bg-[var(--gold)]/12 text-white" : "border-white/12 bg-white/7 text-slate-200"
      }`}
      onClick={onClick}
      type="button"
    >
      {icon}
      {label}
    </button>
  );
}
