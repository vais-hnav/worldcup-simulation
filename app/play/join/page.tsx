"use client";

import { ArrowLeft, ArrowRight, KeyRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSessionStore } from "@/lib/stores/session-store";

export default function JoinRoomPage() {
  const router = useRouter();
  const setUsername = useSessionStore((state) => state.setUsername);
  const setRoomCode = useSessionStore((state) => state.setRoomCode);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function joinRoom() {
    setError("");

    if (!name.trim()) {
      setError("Enter a display name.");
      return;
    }

    if (code.trim().length < 4) {
      setError("Enter a valid room code.");
      return;
    }

    setUsername(name.trim());
    setRoomCode(code.trim().toUpperCase());
    router.push(`/room/${code.trim().toUpperCase()}`);
  }

  return (
    <main className="stadium-shell min-h-screen px-5 py-6">
      <div className="relative z-10 mx-auto max-w-3xl">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white" href="/">
          <ArrowLeft aria-hidden className="h-4 w-4" />
          Home
        </Link>
        <section className="glass mt-6 rounded-lg p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase text-[var(--gold)]">Join room</p>
          <h1 className="mt-2 text-4xl font-black text-white">Enter the final</h1>
          <div className="mt-7 grid gap-5">
            <label className="block text-sm font-semibold text-slate-200" htmlFor="join-name">
              Display name
              <input
                className="mt-2 w-full rounded-lg border border-white/14 bg-white/8 px-4 py-3 text-white placeholder:text-slate-500"
                id="join-name"
                maxLength={28}
                onChange={(event) => setName(event.target.value)}
                placeholder="Friend"
                value={name}
              />
            </label>
            <label className="block text-sm font-semibold text-slate-200" htmlFor="room-code">
              Room code
              <input
                className="mt-2 w-full rounded-lg border border-white/14 bg-white/8 px-4 py-3 text-2xl font-black uppercase tracking-normal text-white placeholder:text-slate-500"
                id="room-code"
                maxLength={8}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder="AB12C"
                value={code}
              />
            </label>
          </div>
          {error ? <p className="mt-4 text-sm text-[var(--ruby)]">{error}</p> : null}
          <button
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110"
            onClick={joinRoom}
            type="button"
          >
            <KeyRound aria-hidden className="h-5 w-5" />
            Join Room
            <ArrowRight aria-hidden className="h-5 w-5" />
          </button>
        </section>
      </div>
    </main>
  );
}
