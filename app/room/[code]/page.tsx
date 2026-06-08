"use client";

import { ArrowLeft, Loader2, RotateCcw, WifiOff } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DraftBoard } from "@/components/DraftBoard";
import { MatchSimulator } from "@/components/MatchSimulator";
import { OpponentProgress } from "@/components/OpponentProgress";
import { ResultCard } from "@/components/ResultCard";
import { RoomLobby } from "@/components/RoomLobby";
import { buildLineup } from "@/lib/game/draft";
import { createSocket, type RealtimeClient } from "@/lib/socket/client";
import { useSessionStore } from "@/lib/stores/session-store";
import type { MatchResult, MatchTimelineEvent, RerollMode, RoomPlayerState, RoomState } from "@/lib/game/types";

type RoomAck<T = RoomState> = { ok: true; data: T } | { ok: false; error: string };

export default function RoomPage() {
  const params = useParams<{ code: string }>();
  const code = params.code?.toUpperCase();
  const socket = useMemo(() => createSocket(code), [code]);
  const storedUsername = useSessionStore((state) => state.username);
  const setUsername = useSessionStore((state) => state.setUsername);
  const setRoomCode = useSessionStore((state) => state.setRoomCode);
  const playerId = useSessionStore((state) => state.playerId);
  const setPlayerId = useSessionStore((state) => state.setPlayerId);
  const [nameInput, setNameInput] = useState(storedUsername);
  const [room, setRoom] = useState<RoomState>();
  const [timeline, setTimeline] = useState<MatchTimelineEvent[]>([]);
  const [matchResult, setMatchResult] = useState<MatchResult>();
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const [connected, setConnected] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);

  useEffect(() => {
    function onConnect() {
      setConnected(true);
    }

    function onDisconnect() {
      setConnected(false);
    }

    function onRoomUpdate(payload: unknown) {
      setRoom(payload as RoomState);
    }

    function onTimeline(payload: unknown) {
      setTimeline(payload as MatchTimelineEvent[]);
    }

    function onMatchComplete(payload: unknown) {
      const result = payload as MatchResult;
      setSimulationComplete(false);
      setMatchResult(result);
      setRoom((current) => (current ? { ...current, currentPhase: "results", matchResult: result } : current));
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("room:update", onRoomUpdate);
    socket.on("match:timeline", onTimeline);
    socket.on("match:complete", onMatchComplete);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("room:update", onRoomUpdate);
      socket.off("match:timeline", onTimeline);
      socket.off("match:complete", onMatchComplete);
      socket.disconnect();
    };
  }, [socket]);

  useEffect(() => {
    if (storedUsername && code && !room && !joining) {
      joinRoom(socket, storedUsername);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, storedUsername, room, joining, socket]);

  function joinRoom(activeSocket: RealtimeClient, username: string) {
    setJoining(true);
    setError("");
    activeSocket.emit("room:join", { username }, (response: RoomAck<{ room: RoomState; playerId: string }>) => {
      setJoining(false);

      if (!response.ok) {
        setError(response.error);
        return;
      }

      setUsername(username);
      setRoomCode(response.data.room.roomCode);
      setPlayerId(response.data.playerId);
      setRoom(response.data.room);
      setMatchResult(response.data.room.matchResult);
      setSimulationComplete(false);
    });
  }

  function submitName() {
    if (!nameInput.trim()) {
      setError("Enter a display name.");
      return;
    }

    joinRoom(socket, nameInput.trim());
  }

  function emitRoomEvent(event: string, payload?: unknown) {
    setError("");
    if (payload === undefined) {
      socket.emit(event, (response: RoomAck) => {
        if (!response.ok) setError(response.error);
      });
      return;
    }

    socket.emit(event, payload, (response: RoomAck) => {
      if (!response.ok) setError(response.error);
    });
  }

  const currentPlayer = getCurrentPlayer(room, playerId);
  const opponent = getOpponent(room, playerId);
  const visibleResult = matchResult ?? room?.matchResult;
  const duelDisabledPlayerIds =
    room?.settings.draftMode === "duel" ? opponent?.draftState.picks.map((pick) => pick.playerId) ?? [] : [];
  const home = room?.host?.draftState.completed ? buildLineup(room.host.username, room.host.draftState) : undefined;
  const away = room?.guest?.draftState.completed ? buildLineup(room.guest.username, room.guest.draftState) : undefined;

  return (
    <main className="stadium-shell min-h-screen px-5 py-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white" href="/">
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Home
          </Link>
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-3 py-2 text-sm text-slate-200">
            {connected ? <span className="h-2 w-2 rounded-full bg-[var(--grass)]" /> : <WifiOff aria-hidden className="h-4 w-4 text-[var(--ruby)]" />}
            {connected ? "Connected" : "Reconnecting"}
          </div>
        </div>

        {!storedUsername || !room ? (
          <section className="glass mx-auto mt-8 max-w-xl rounded-lg p-6">
            <p className="text-xs font-semibold uppercase text-[var(--gold)]">Room {code}</p>
            <h1 className="mt-2 text-3xl font-black text-white">Claim your seat</h1>
            <input
              className="mt-5 w-full rounded-lg border border-white/14 bg-white/8 px-4 py-3 text-white placeholder:text-slate-500"
              maxLength={28}
              onChange={(event) => setNameInput(event.target.value)}
              placeholder="Display name"
              value={nameInput}
            />
            {error ? <p className="mt-4 text-sm text-[var(--ruby)]">{error}</p> : null}
            <button
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[#10140f] transition hover:brightness-110 disabled:opacity-50"
              disabled={joining}
              onClick={submitName}
              type="button"
            >
              {joining ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : null}
              Join room
            </button>
          </section>
        ) : (
          <div className="mt-6 space-y-5">
            {error ? (
              <div className="rounded-lg border border-[var(--ruby)]/40 bg-[var(--ruby)]/12 p-3 text-sm text-rose-100">
                {error}
              </div>
            ) : null}

            {room.currentPhase === "lobby" ? (
              <RoomLobby room={room} currentPlayer={currentPlayer} onReady={() => emitRoomEvent("player:ready")} />
            ) : null}

            {room.currentPhase === "draft" && currentPlayer ? (
              <DraftBoard
                disabled={currentPlayer.draftState.completed}
                disabledPlayerIds={duelDisabledPlayerIds}
                draftState={currentPlayer.draftState}
                hiddenRatings={room.settings.draftMode === "memory"}
                onPick={(playerId, slotId) => emitRoomEvent("draft:pick", { playerId, slotId })}
                onReroll={(mode: RerollMode) => emitRoomEvent("draft:reroll", { mode })}
                onRoll={() => emitRoomEvent("draft:roll")}
                opponentSlot={<OpponentProgress opponent={opponent} />}
                title={`${currentPlayer.username} XI`}
              />
            ) : null}

            {room.currentPhase === "match" ? (
              <MatchSimulator onStart={() => emitRoomEvent("match:start")} timeline={timeline} />
            ) : null}

            {visibleResult ? (
              <>
                <MatchSimulator result={visibleResult} onRevealComplete={() => setSimulationComplete(true)} />
                {simulationComplete ? (
                  <ResultCard
                    homeLineup={home}
                    awayLineup={away}
                    onRematch={() => emitRoomEvent("room:reset")}
                    result={visibleResult}
                    roomCode={room.roomCode}
                  />
                ) : null}
              </>
            ) : null}

            {room.currentPhase !== "lobby" ? (
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                onClick={() => emitRoomEvent("room:reset")}
                type="button"
              >
                <RotateCcw aria-hidden className="h-4 w-4" />
                Reset room
              </button>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}

function getCurrentPlayer(room?: RoomState, playerId?: string): RoomPlayerState | undefined {
  if (!room || !playerId) {
    return undefined;
  }

  return room.host?.id === playerId ? room.host : room.guest?.id === playerId ? room.guest : undefined;
}

function getOpponent(room?: RoomState, playerId?: string): RoomPlayerState | undefined {
  if (!room || !playerId) {
    return undefined;
  }

  return room.host?.id === playerId ? room.guest : room.host;
}
