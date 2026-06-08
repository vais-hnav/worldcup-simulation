"use client";

import type { RoomSettings, RoomState } from "@/lib/game/types";

type AckResponse<T = unknown> = { ok: true; data: T } | { ok: false; error: string };
type Ack<T = unknown> = (response: AckResponse<T>) => void;
type Handler = (payload: unknown) => void;

interface PendingMessage {
  event: string;
  payload?: unknown;
  id?: string;
}

function realtimeHttpBase() {
  return process.env.NEXT_PUBLIC_REALTIME_URL?.replace(/\/$/, "") ?? "";
}

function realtimeWebSocketBase() {
  const override = process.env.NEXT_PUBLIC_REALTIME_URL;

  if (override) {
    const url = new URL(override, window.location.origin);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return `${url.protocol}//${url.host}`;
  }

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${window.location.host}`;
}

export class RealtimeClient {
  private socket?: WebSocket;
  private handlers = new Map<string, Set<Handler>>();
  private pendingAcks = new Map<string, Ack>();
  private queue: PendingMessage[] = [];
  private idCounter = 0;
  private manuallyClosed = false;

  constructor(private readonly roomCode?: string) {
    if (roomCode) {
      this.connect();
    }
  }

  on(event: string, handler: Handler) {
    const handlers = this.handlers.get(event) ?? new Set<Handler>();
    handlers.add(handler);
    this.handlers.set(event, handlers);
  }

  off(event: string, handler?: Handler) {
    if (!handler) {
      this.handlers.delete(event);
      return;
    }

    this.handlers.get(event)?.delete(handler);
  }

  emit<T = unknown>(event: string, payloadOrAck?: unknown | Ack<T>, maybeAck?: Ack<T>) {
    const hasPayload = typeof payloadOrAck !== "function";
    const payload = hasPayload ? payloadOrAck : undefined;
    const ack = (hasPayload ? maybeAck : payloadOrAck) as Ack<T> | undefined;
    const id = ack ? this.nextId() : undefined;

    if (id && ack) {
      this.pendingAcks.set(id, ack as Ack);
    }

    this.sendOrQueue({ event, payload, id });
  }

  disconnect() {
    this.manuallyClosed = true;
    this.socket?.close(1000, "client disconnect");
  }

  private connect() {
    if (!this.roomCode || this.socket?.readyState === WebSocket.OPEN || this.socket?.readyState === WebSocket.CONNECTING) {
      return;
    }

    this.socket = new WebSocket(`${realtimeWebSocketBase()}/ws/${encodeURIComponent(this.roomCode)}`);

    this.socket.addEventListener("open", () => {
      this.dispatch("connect", undefined);
      const queued = [...this.queue];
      this.queue = [];
      queued.forEach((message) => this.sendOrQueue(message));
    });

    this.socket.addEventListener("message", (event) => {
      this.handleMessage(event.data);
    });

    this.socket.addEventListener("close", () => {
      this.dispatch("disconnect", undefined);

      if (!this.manuallyClosed) {
        window.setTimeout(() => this.connect(), 900);
      }
    });

    this.socket.addEventListener("error", () => {
      this.dispatch("disconnect", undefined);
    });
  }

  private sendOrQueue(message: PendingMessage) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
      return;
    }

    this.queue.push(message);
    this.connect();
  }

  private handleMessage(data: string) {
    const message = JSON.parse(data) as {
      id?: string;
      ok?: boolean;
      data?: unknown;
      error?: string;
      event?: string;
      payload?: unknown;
    };

    if (message.id) {
      const ack = this.pendingAcks.get(message.id);
      this.pendingAcks.delete(message.id);

      if (ack) {
        ack(
          message.ok
            ? { ok: true, data: message.data }
            : { ok: false, error: message.error ?? "Realtime request failed." },
        );
      }

      return;
    }

    if (message.event) {
      this.dispatch(message.event, message.payload);
    }
  }

  private dispatch(event: string, payload: unknown) {
    this.handlers.get(event)?.forEach((handler) => handler(payload));
  }

  private nextId() {
    this.idCounter += 1;
    return `msg_${Date.now()}_${this.idCounter}`;
  }
}

export function createSocket(roomCode?: string): RealtimeClient {
  return new RealtimeClient(roomCode);
}

export async function createRealtimeRoom(username: string, settings: RoomSettings) {
  const response = await fetch(`${realtimeHttpBase()}/realtime/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, settings }),
  });
  const payload = (await response.json()) as AckResponse<{ room: RoomState; playerId: string }>;

  if (!payload.ok) {
    throw new Error(payload.error);
  }

  return payload.data;
}
