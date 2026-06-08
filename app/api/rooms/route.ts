import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    transport: "cloudflare-durable-object-websocket",
    events: [
      "room:create",
      "room:join",
      "player:ready",
      "draft:roll",
      "draft:pick",
      "draft:reroll",
      "draft:complete",
      "match:start",
      "match:timeline",
      "match:complete",
      "room:reset",
    ],
  });
}
