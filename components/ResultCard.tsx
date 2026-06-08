"use client";

import { toPng } from "html-to-image";
import { Download, RotateCcw, Trophy } from "lucide-react";
import { useRef, useState } from "react";
import type { MatchResult, TeamLineup } from "@/lib/game/types";
import { PitchLineup } from "@/components/PitchLineup";
import { ShareButton } from "@/components/ShareButton";

interface ResultCardProps {
  result: MatchResult;
  homeLineup?: TeamLineup;
  awayLineup?: TeamLineup;
  roomCode?: string;
  onRematch?: () => void;
}

export function ResultCard({ result, homeLineup, awayLineup, roomCode, onRematch }: ResultCardProps) {
  const posterRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const winnerName =
    result.winner === "home" ? result.homeName : result.winner === "away" ? result.awayName : "Draw";
  const shareText = `World XI Clash: ${result.homeName} ${result.homeScore}-${result.awayScore} ${result.awayName}. MVP: ${result.mvp}.`;

  async function downloadPoster() {
    if (!posterRef.current) {
      return;
    }

    setDownloading(true);
    try {
      const dataUrl = await toPng(posterRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `world-xi-clash-${result.id}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section className="space-y-5">
      <div className="glass relative overflow-hidden rounded-lg p-5" ref={posterRef}>
        {result.winner !== "draw" ? <Confetti /> : null}
        <div className="relative z-10 grid gap-5 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-xs font-semibold uppercase text-[var(--gold)]">Final result</p>
            <h1 className="score-glow mt-2 text-5xl font-black text-white sm:text-7xl">
              {result.homeScore} - {result.awayScore}
            </h1>
            <p className="mt-3 text-2xl font-bold text-white">
              {result.homeName} vs {result.awayName}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Badge label="Winner" value={winnerName} />
              <Badge label="MVP" value={result.mvp} />
              <Badge label="Overall" value={`${result.homeStrength.overall} / ${result.awayStrength.overall}`} />
            </div>
          </div>
          <div className="rounded-lg border border-white/12 bg-[#07130f]/76 p-4">
            <Trophy aria-hidden className="h-10 w-10 text-[var(--gold)]" />
            <p className="mt-3 text-sm uppercase text-slate-400">Poster card</p>
            <p className="mt-2 text-lg font-bold text-white">
              A neon final under the lights, powered by attack, chemistry, and a little match-night variance.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <ShareButton label="Share result" text={shareText} />
        {roomCode ? (
          <ShareButton
            label="Copy room link"
            text={typeof window === "undefined" ? roomCode : `${window.location.origin}/room/${roomCode}`}
          />
        ) : null}
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-50"
          disabled={downloading}
          onClick={downloadPoster}
          type="button"
        >
          <Download aria-hidden className="h-4 w-4" />
          {downloading ? "Rendering" : "Download result card"}
        </button>
        {onRematch ? (
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-4 py-2 text-sm font-bold text-[#10140f] transition hover:brightness-110"
            onClick={onRematch}
            type="button"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
            Rematch
          </button>
        ) : null}
      </div>
      {homeLineup && awayLineup ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <PitchLineup formationId={homeLineup.formationId} lineup={homeLineup} title={`${homeLineup.name} XI`} />
          <PitchLineup formationId={awayLineup.formationId} lineup={awayLineup} title={`${awayLineup.name} XI`} />
        </div>
      ) : null}
    </section>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/12 bg-white/7 p-3">
      <p className="text-xs uppercase text-slate-400">{label}</p>
      <p className="mt-1 truncate font-bold text-white">{value}</p>
    </div>
  );
}

function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }, (_, index) => (
        <span
          className="confetti-piece h-3 w-1.5 rounded-sm"
          key={index}
          style={{
            background: index % 3 === 0 ? "var(--gold)" : index % 3 === 1 ? "var(--cyan)" : "var(--ruby)",
            left: `${8 + index * 5}%`,
            top: `${index % 4}%`,
            animationDelay: `${index * 0.045}s`,
          }}
        />
      ))}
    </div>
  );
}
