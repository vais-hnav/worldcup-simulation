"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SessionState {
  username: string;
  roomCode: string;
  playerId?: string;
  setUsername: (username: string) => void;
  setRoomCode: (roomCode: string) => void;
  setPlayerId: (playerId?: string) => void;
  reset: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      username: "",
      roomCode: "",
      playerId: undefined,
      setUsername: (username) => set({ username }),
      setRoomCode: (roomCode) => set({ roomCode: roomCode.toUpperCase() }),
      setPlayerId: (playerId) => set({ playerId }),
      reset: () => set({ username: "", roomCode: "", playerId: undefined }),
    }),
    {
      name: "world-xi-clash-session",
    },
  ),
);
