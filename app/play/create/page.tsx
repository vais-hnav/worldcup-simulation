"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Lock, Radio, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FormationSelector } from "@/components/FormationSelector";
import { createSocket } from "@/lib/socket/client";
import { useSessionStore } from "@/lib/stores/session-store";
import type { DraftMode, FormationId, MatchMode, RoomSettings, RoomState } from "@/lib/game/types";

type CreateAck =
  | { ok: true; data: { room: RoomState; playerId: string } }
  | { ok: false; error: string };

export default function CreateRoomPage() {
  const router = useRouter();
  const socket = useMemo(() => createSocket(), []);
  const setUsername = useSessionStore((state) => state.setUsername);
  const setRoomCode = useSessionStore((state) => state.setRoomCode);
  const setPlayerId = useSessionStore((state) => state.setPlayerId);
  const [name, setName] = useState("");
  const [formationId, setFormationId] = useState<FormationId>("4-3-3");
  const [draftMode, setDraftMode] = useState<DraftMode>("classic");
  const [matchMode, setMatchMode] = useState<MatchMode>("friendly-final");
  const [openDraft, setOpenDraft] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function createRoom() {
    setError("");

    if (!name.trim()) {
      setError("Enter a display name.");
      return;
    }

    setLoading(true);
    const settings: RoomSettings = {
      formationId,
      draftMode,
      matchMode,
      openDraft,
      timerSeconds: timerSeconds || undefined,
    };

    socket.emit("room:create", { username: name, settings }, (response: CreateAck) => {
      setLoading(false);

      if (!response.ok) {
        setError(response.error);
        return;
      }

      setUsername(name.trim());
      setRoomCode(response.data.room.roomCode);
      setPlayerId(response.data.playerId);
      router.push(`/room/${response.data.room.roomCode}`);
    });
  }

  return (
    <main className="stadium-shell min-h-screen px-5 py-6">
      <div className="relative z-10 mx-auto max-w-6xl">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white" href="/">
          <ArrowLeft aria-hidden className="h-4 w-4" />
          Home
        </Link>
        <motion.section
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"
          initial={{ opacity: 0, y: 16 }}
        >
          <div className="glass rounded-lg p-6">
            <p className="text-xs font-semibold uppercase text-[var(--gold)]">Create room</p>
            <h1 className="mt-2 text-4xl font-black text-white">Host a 1v1 draft</h1>
            <label className="mt-6 block text-sm font-semibold text-slate-200" htmlFor="name">
              Display name
            </label>
            <input
              className="mt-2 w-full rounded-lg border border-white/14 bg-white/8 px-4 py-3 text-white placeholder:text-slate-500"
              id="name"
              maxLength={28}
              onChange={(event) => setName(event.target.value)}
              placeholder="Vaishnav"
              value={name}
            />

            <div className="mt-5 grid gap-3">
              <ModeButton
                active={draftMode === "classic"}
                icon={<Radio aria-hidden className="h-4 w-4" />}
                label="Classic"
                onClick={() => setDraftMode("classic")}
                text="Ratings visible while drafting."
              />
              <ModeButton
                active={draftMode === "memory"}
                icon={<Lock aria-hidden className="h-4 w-4" />}
                label="Memory"
                onClick={() => setDraftMode("memory")}
                text="Ratings hidden until the result."
              />
              <ModeButton
                active={draftMode === "duel"}
                icon={<Users aria-hidden className="h-4 w-4" />}
                label="Draft Duel"
                onClick={() => setDraftMode("duel")}
                text="Both draft from their rolls, but duplicate steals are blocked."
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="rounded-lg border border-white/12 bg-white/7 p-3 text-sm text-slate-200">
                Match mode
                <select
                  className="mt-2 w-full rounded border border-white/14 bg-[#07130f] px-3 py-2 text-white"
                  onChange={(event) => setMatchMode(event.target.value as MatchMode)}
                  value={matchMode}
                >
                  <option value="friendly-final">Friendly Final</option>
                  <option value="mini-cup">Mini Cup</option>
                </select>
              </label>
              <label className="rounded-lg border border-white/12 bg-white/7 p-3 text-sm text-slate-200">
                Timer
                <input
                  className="mt-2 w-full rounded border border-white/14 bg-[#07130f] px-3 py-2 text-white"
                  min={0}
                  onChange={(event) => setTimerSeconds(Number(event.target.value))}
                  placeholder="Off"
                  type="number"
                  value={timerSeconds || ""}
                />
              </label>
            </div>

            <label className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/7 p-3 text-sm text-slate-200">
              Open draft
              <input checked={openDraft} onChange={(event) => setOpenDraft(event.target.checked)} type="checkbox" />
            </label>

            {error ? <p className="mt-4 text-sm text-[var(--ruby)]">{error}</p> : null}
            <button
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110 disabled:opacity-50"
              disabled={loading}
              onClick={createRoom}
              type="button"
            >
              {loading ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <Users aria-hidden className="h-5 w-5" />}
              Create Room
            </button>
          </div>
          <div className="glass rounded-lg p-6">
            <p className="text-xs font-semibold uppercase text-[var(--gold)]">Formation</p>
            <h2 className="mt-2 text-2xl font-black text-white">Choose your XI shape</h2>
            <div className="mt-5">
              <FormationSelector onChange={setFormationId} value={formationId} />
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

function ModeButton({
  active,
  icon,
  label,
  onClick,
  text,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  text: string;
}) {
  return (
    <button
      aria-pressed={active}
      className={`rounded-lg border p-3 text-left transition ${
        active ? "border-[var(--gold)] bg-[var(--gold)]/12" : "border-white/12 bg-white/7 hover:bg-white/10"
      }`}
      onClick={onClick}
      type="button"
    >
      <span className="flex items-center gap-2 font-bold text-white">
        {icon}
        {label}
      </span>
      <span className="mt-1 block text-sm text-slate-300">{text}</span>
    </button>
  );
}
