"use client";

import { io, type Socket } from "socket.io-client";

export function createSocket(): Socket {
  const url =
    process.env.NEXT_PUBLIC_SOCKET_URL ??
    (typeof window === "undefined" ? "http://localhost:3000" : window.location.origin);

  return io(url, {
    autoConnect: true,
    reconnectionAttempts: 8,
    transports: ["websocket", "polling"],
  });
}
