import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getCountry, getSquadPlayers, squads } from "../lib/data/demo-data";
import {
  createDraftState,
  makeDraftPick,
  rerollCurrentSquad,
} from "../lib/game/draft";

describe("draft rerolls and pick safety", () => {
  it("uses mode-specific reroll limits", () => {
    assert.equal(createDraftState("4-3-3", "classic").rerollsRemaining, 3);
    assert.equal(createDraftState("4-3-3", "duel").rerollsRemaining, 3);
    assert.equal(createDraftState("4-3-3", "memory").rerollsRemaining, 1);
  });

  it("rerolls within the same nation but changes tournament year", () => {
    const squad = squads.find((item) => item.id === "bra-2002");
    const country = getCountry("BRA");

    assert.ok(squad);
    assert.ok(country);

    const state = {
      ...createDraftState("4-3-3", "memory"),
      currentRoll: {
        squadId: squad.id,
        country,
        squad,
        players: getSquadPlayers(squad.id),
        rolledAt: new Date().toISOString(),
      },
    };
    const next = rerollCurrentSquad(state, "same-nation", () => 0);

    assert.equal(next.rerollsRemaining, 0);
    assert.equal(next.currentRoll?.country.code, "BRA");
    assert.notEqual(next.currentRoll?.squad.year, 2002);
  });

  it("rejects a goalkeeper after the goalkeeper slot is already filled", () => {
    const squad = squads.find((item) => item.id === "bra-2002");

    assert.ok(squad);

    const goalkeepers = getSquadPlayers(squad.id).filter((player) => player.positions.includes("GK"));

    assert.ok(goalkeepers.length >= 2);

    const withGoalkeeper = makeDraftPick(createDraftState("4-3-3"), goalkeepers[0].id, "gk").state;

    assert.throws(
      () => makeDraftPick(withGoalkeeper, goalkeepers[1].id),
      /No compatible open slot/,
    );
  });
});
