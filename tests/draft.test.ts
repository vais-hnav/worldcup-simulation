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

  it("rerolls within the same tournament year but changes nation", () => {
    const squad = squads.find((item) => item.id === "fra-2018");
    const country = getCountry("FRA");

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
    const next = rerollCurrentSquad(state, "same-year", () => 0);

    assert.equal(next.rerollsRemaining, 0);
    assert.equal(next.currentRoll?.squad.year, 2018);
    assert.notEqual(next.currentRoll?.country.code, "FRA");
  });

  it("rejects a goalkeeper after the goalkeeper slot is already filled", () => {
    const withGoalkeeper = makeDraftPick(createDraftState("4-3-3"), "bra-2002-01", "gk").state;

    assert.throws(() => makeDraftPick(withGoalkeeper, "bra-2002-12"), /No compatible open slot/);
  });
});
