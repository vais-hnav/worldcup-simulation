import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getSquadPlayers, players, squads } from "../lib/data/demo-data";

describe("world cup roster data", () => {
  it("uses full campaign squads instead of XI-only pools", () => {
    for (const squad of squads) {
      const squadPlayers = getSquadPlayers(squad.id);

      assert.ok(
        squadPlayers.length >= 23,
        `${squad.displayName} should have a full World Cup squad, got ${squadPlayers.length}`,
      );

      if (squad.year === 2022) {
        assert.equal(squadPlayers.length, 26, `${squad.displayName} should use the 26-player 2022 squad size`);
      }
    }
  });

  it("contains public real-name roster anchors", () => {
    const names = new Set(players.map((player) => player.name));

    [
      "Ronaldo",
      "Lionel Messi",
      "Kylian Mbappe",
      "Manuel Neuer",
      "Andres Iniesta",
      "Cristiano Ronaldo",
      "Harry Kane",
      "Arjen Robben",
      "Gianluigi Buffon",
      "Luka Modric",
      "Luis Suarez",
      "Kaoru Mitoma",
    ].forEach((name) => assert.ok(names.has(name), `Missing ${name}`));
  });
});
