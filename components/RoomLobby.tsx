"use client";

import { Copy, Crown, Users } from "lucide-react";
import type { RoomPlayerState, RoomState } from "@/lib/game/types";

interface RoomLobbyProps {
  room: RoomState;
  currentPlayer?: RoomPlayerState;
  onReady: () => void;
}

export function RoomLobby({ room, currentPlayer, onReady }: RoomLobbyProps) {
  const link =
    typeof window === "undefined" ? "" : `${window.location.origin}/room/${room.roomCode}`;

  async function copyLink() {
    if (link) {
      await navigator.clipboard.writeText(link);
    }
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass rounded-lg p-6">
        <p className="text-xs font-semibold uppercase text-[var(--gold)]">Room code</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="score-glow text-5xl font-black tracking-normal text-white">{room.roomCode}</h1>
          <button
            aria-label="Copy room link"
            className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            onClick={copyLink}
            type="button"
          >
            <Copy aria-hidden className="h-4 w-4" />
            Copy link
          </button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[room.host, room.guest].map((player, index) => (
            <div className="rounded-lg border border-white/12 bg-white/7 p-4" key={player?.id ?? index}>
              <div className="flex items-center gap-2">
                {index === 0 ? <Crown aria-hidden className="h-4 w-4 text-[var(--gold)]" /> : <Users aria-hidden className="h-4 w-4 text-[var(--cyan)]" />}
                <p className="font-semibold text-white">{player?.username ?? "Open seat"}</p>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                {player ? (player.ready ? "Ready" : "Choosing boots") : "Share the link to invite a friend."}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="glass rounded-lg p-6">
        <p className="text-xs font-semibold uppercase text-[var(--gold)]">Match settings</p>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-400">Formation</dt>
            <dd className="font-semibold text-white">{room.settings.formationId}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-400">Draft mode</dt>
            <dd className="font-semibold capitalize text-white">{room.settings.draftMode.replace("-", " ")}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-400">Match</dt>
            <dd className="font-semibold capitalize text-white">{room.settings.matchMode.replace("-", " ")}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-400">Opponent reveal</dt>
            <dd className="font-semibold text-white">{room.settings.openDraft ? "Open draft" : "After both finish"}</dd>
          </div>
        </dl>
        <button
          className="mt-6 w-full rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110 disabled:opacity-50"
          disabled={!currentPlayer || currentPlayer.ready || !room.guest}
          onClick={onReady}
          type="button"
        >
          {currentPlayer?.ready ? "Ready" : room.guest ? "Ready up" : "Waiting for friend"}
        </button>
      </div>
    </section>
  );
}
