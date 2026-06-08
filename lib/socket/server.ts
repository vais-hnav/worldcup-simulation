import type { Server as HttpServer } from "node:http";
import { Server as SocketServer, type Socket } from "socket.io";
import { buildLineup, createDraftState, makeDraftPick, rerollCurrentSquad, rollSquad } from "../game/draft";
import { simulateMatch } from "../game/simulation";
import type { DraftPick, RerollMode, RoomPlayerState, RoomSettings, RoomState } from "../game/types";

type Ack<T> = (response: { ok: true; data: T } | { ok: false; error: string }) => void;

const rooms = new Map<string, RoomState>();
const socketPlayers = new Map<string, { roomCode: string; playerId: string }>();

const defaultSettings: RoomSettings = {
  formationId: "4-3-3",
  draftMode: "classic",
  matchMode: "friendly-final",
  openDraft: false,
};

function generateRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  return Array.from({ length: 5 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}

function createRoomCode() {
  let code = generateRoomCode();

  while (rooms.has(code)) {
    code = generateRoomCode();
  }

  return code;
}

function createRoomPlayer(
  socket: Socket,
  username: string,
  role: RoomPlayerState["role"],
  settings: RoomSettings,
): RoomPlayerState {
  return {
    id: socket.id,
    username: username.trim().slice(0, 28) || (role === "host" ? "Host" : "Guest"),
    role,
    connected: true,
    ready: false,
    draftState: createDraftState(settings.formationId, settings.draftMode),
  };
}

function getPlayerBySocket(socket: Socket) {
  const identity = socketPlayers.get(socket.id);

  if (!identity) {
    return undefined;
  }

  const room = rooms.get(identity.roomCode);
  const player =
    room?.host?.id === identity.playerId
      ? room.host
      : room?.guest?.id === identity.playerId
        ? room.guest
        : undefined;

  return room && player ? { room, player } : undefined;
}

function hideDraftPicks(picks: DraftPick[]) {
  return picks.map((pick, index) => ({
    ...pick,
    id: `hidden-${index}`,
    playerId: `hidden-${index}`,
  }));
}

function sanitizeRoom(room: RoomState, viewerId?: string): RoomState {
  const bothComplete = Boolean(room.host?.draftState.completed && room.guest?.draftState.completed);

  function sanitizePlayer(player?: RoomPlayerState) {
    if (!player) {
      return undefined;
    }

    const canSee = player.id === viewerId || room.settings.openDraft || bothComplete;

    return {
      ...player,
      draftState: {
        ...player.draftState,
        picks: canSee ? player.draftState.picks : hideDraftPicks(player.draftState.picks),
        currentRoll: canSee ? player.draftState.currentRoll : undefined,
      },
    };
  }

  return {
    ...room,
    host: sanitizePlayer(room.host),
    guest: sanitizePlayer(room.guest),
  };
}

function emitRoom(io: SocketServer, room: RoomState) {
  for (const player of [room.host, room.guest]) {
    if (player) {
      io.to(player.id).emit("room:update", sanitizeRoom(room, player.id));
    }
  }
}

function startDraftIfReady(room: RoomState) {
  if (room.host?.ready && room.guest?.ready && room.currentPhase === "lobby") {
    room.currentPhase = "draft";
  }
}

function completeIfReady(io: SocketServer, room: RoomState) {
  if (room.host?.draftState.completed && room.guest?.draftState.completed) {
    room.currentPhase = "match";
    io.to(room.roomCode).emit("draft:complete", sanitizeRoom(room));
  }
}

function startMatch(io: SocketServer, room: RoomState) {
  if (!room.host?.draftState.completed || !room.guest?.draftState.completed) {
    throw new Error("Both squads must be complete before the match.");
  }

  const result = simulateMatch(
    buildLineup(room.host.username, room.host.draftState),
    buildLineup(room.guest.username, room.guest.draftState),
    {
      seed: `${room.roomCode}-${room.host.draftState.picks.length}-${room.guest.draftState.picks.length}`,
      knockout: true,
    },
  );

  room.currentPhase = "results";
  room.matchResult = result;
  io.to(room.roomCode).emit("match:timeline", result.timeline);
  io.to(room.roomCode).emit("match:complete", result);
  emitRoom(io, room);
}

function isDuelDuplicate(room: RoomState, playerId: string) {
  if (room.settings.draftMode !== "duel") {
    return false;
  }

  return [room.host, room.guest].some((player) =>
    player?.draftState.picks.some((pick) => pick.playerId === playerId),
  );
}

export function attachSocketServer(httpServer: HttpServer) {
  const existing = Reflect.get(httpServer, "worldXiSocketServer") as SocketServer | undefined;

  if (existing) {
    return existing;
  }

  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
    },
  });

  Reflect.set(httpServer, "worldXiSocketServer", io);

  io.on("connection", (socket) => {
    socket.on(
      "room:create",
      (
        payload: {
          username: string;
          settings?: Partial<RoomSettings>;
        },
        ack?: Ack<{ room: RoomState; playerId: string }>,
      ) => {
        try {
          const settings = { ...defaultSettings, ...payload.settings };
          const roomCode = createRoomCode();
          const host = createRoomPlayer(socket, payload.username, "host", settings);
          const room: RoomState = {
            roomCode,
            host,
            settings,
            currentPhase: "lobby",
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString(),
          };

          rooms.set(roomCode, room);
          socketPlayers.set(socket.id, { roomCode, playerId: host.id });
          socket.join(roomCode);
          ack?.({ ok: true, data: { room: sanitizeRoom(room, host.id), playerId: host.id } });
          emitRoom(io, room);
        } catch (error) {
          ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not create room." });
        }
      },
    );

    socket.on(
      "room:join",
      (
        payload: {
          roomCode: string;
          username: string;
        },
        ack?: Ack<{ room: RoomState; playerId: string }>,
      ) => {
        try {
          const roomCode = payload.roomCode.trim().toUpperCase();
          const room = rooms.get(roomCode);

          if (!room) {
            throw new Error("Invalid room code.");
          }

          const reconnect = [room.host, room.guest].find(
            (player) => player?.username.toLowerCase() === payload.username.trim().toLowerCase(),
          );

          if (reconnect) {
            reconnect.connected = true;
            socketPlayers.delete(reconnect.id);
            reconnect.id = socket.id;
            socketPlayers.set(socket.id, { roomCode, playerId: reconnect.id });
            socket.join(roomCode);
            ack?.({ ok: true, data: { room: sanitizeRoom(room, reconnect.id), playerId: reconnect.id } });
            emitRoom(io, room);
            return;
          }

          if (room.guest) {
            throw new Error("Room is already full.");
          }

          const guest = createRoomPlayer(socket, payload.username, "guest", room.settings);
          room.guest = guest;
          socketPlayers.set(socket.id, { roomCode, playerId: guest.id });
          socket.join(roomCode);
          ack?.({ ok: true, data: { room: sanitizeRoom(room, guest.id), playerId: guest.id } });
          emitRoom(io, room);
        } catch (error) {
          ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not join room." });
        }
      },
    );

    socket.on("player:ready", (ack?: Ack<RoomState>) => {
      try {
        const identity = getPlayerBySocket(socket);

        if (!identity) {
          throw new Error("Join a room first.");
        }

        identity.player.ready = true;
        startDraftIfReady(identity.room);
        ack?.({ ok: true, data: sanitizeRoom(identity.room, identity.player.id) });
        emitRoom(io, identity.room);
      } catch (error) {
        ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not mark ready." });
      }
    });

    socket.on("draft:roll", (ack?: Ack<RoomState>) => {
      try {
        const identity = getPlayerBySocket(socket);

        if (!identity) {
          throw new Error("Join a room first.");
        }

        if (identity.room.currentPhase !== "draft") {
          throw new Error("Draft is not active.");
        }

        if (identity.player.draftState.currentRoll) {
          throw new Error("Pick from the current roll or use a reroll.");
        }

        const taken = identity.player.draftState.picks.map((pick) => pick.playerId);
        identity.player.draftState = {
          ...identity.player.draftState,
          currentRoll: rollSquad(taken),
        };
        ack?.({ ok: true, data: sanitizeRoom(identity.room, identity.player.id) });
        emitRoom(io, identity.room);
      } catch (error) {
        ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not roll." });
      }
    });

    socket.on(
      "draft:pick",
      (payload: { playerId: string; slotId?: string }, ack?: Ack<RoomState>) => {
        try {
          const identity = getPlayerBySocket(socket);

          if (!identity) {
            throw new Error("Join a room first.");
          }

          if (identity.room.currentPhase !== "draft") {
            throw new Error("Draft is not active.");
          }

          if (identity.player.draftState.completed) {
            throw new Error("You already completed your XI.");
          }

          if (isDuelDuplicate(identity.room, payload.playerId)) {
            throw new Error("That player has already been stolen in Draft Duel.");
          }

          const available = identity.player.draftState.currentRoll?.players.some(
            (player) => player.id === payload.playerId,
          );

          if (!available) {
            throw new Error("Pick from the current roll.");
          }

          identity.player.draftState = makeDraftPick(
            identity.player.draftState,
            payload.playerId,
            payload.slotId,
          ).state;

          completeIfReady(io, identity.room);
          ack?.({ ok: true, data: sanitizeRoom(identity.room, identity.player.id) });
          emitRoom(io, identity.room);
        } catch (error) {
          ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not pick player." });
        }
      },
    );

    function rerollDraft(payload: { mode?: RerollMode } | undefined, ack?: Ack<RoomState>) {
      try {
        const identity = getPlayerBySocket(socket);

        if (!identity) {
          throw new Error("Join a room first.");
        }

        identity.player.draftState = rerollCurrentSquad(identity.player.draftState, payload?.mode ?? "any");
        ack?.({ ok: true, data: sanitizeRoom(identity.room, identity.player.id) });
        emitRoom(io, identity.room);
      } catch (error) {
        ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not reroll." });
      }
    }

    socket.on("draft:reroll", rerollDraft);
    socket.on("draft:skip", (ack?: Ack<RoomState>) => rerollDraft(undefined, ack));

    socket.on("match:start", (ack?: Ack<RoomState>) => {
      try {
        const identity = getPlayerBySocket(socket);

        if (!identity) {
          throw new Error("Join a room first.");
        }

        startMatch(io, identity.room);
        ack?.({ ok: true, data: sanitizeRoom(identity.room, identity.player.id) });
      } catch (error) {
        ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not start match." });
      }
    });

    socket.on("room:reset", (ack?: Ack<RoomState>) => {
      try {
        const identity = getPlayerBySocket(socket);

        if (!identity) {
          throw new Error("Join a room first.");
        }

        const { room } = identity;
        room.currentPhase = "lobby";
        room.matchResult = undefined;

        if (room.host) {
          room.host.ready = false;
          room.host.draftState = createDraftState(room.settings.formationId, room.settings.draftMode);
        }

        if (room.guest) {
          room.guest.ready = false;
          room.guest.draftState = createDraftState(room.settings.formationId, room.settings.draftMode);
        }

        ack?.({ ok: true, data: sanitizeRoom(room, identity.player.id) });
        emitRoom(io, room);
      } catch (error) {
        ack?.({ ok: false, error: error instanceof Error ? error.message : "Could not reset room." });
      }
    });

    socket.on("disconnect", () => {
      const identity = getPlayerBySocket(socket);
      socketPlayers.delete(socket.id);

      if (!identity) {
        return;
      }

      identity.player.connected = false;

      emitRoom(io, identity.room);
    });
  });

  return io;
}
