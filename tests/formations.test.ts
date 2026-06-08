import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getFormation, getPositionFit } from "../lib/game/formations";
import type { Player } from "../lib/game/types";

const basePlayer: Player = {
  id: "test-player",
  name: "Test Player",
  countryCode: "BRA",
  year: 2002,
  positions: ["CM"],
  preferredPosition: "CM",
  rating: 85,
  attack: 70,
  midfield: 88,
  defense: 68,
  goalkeeper: 8,
  pace: 72,
  technique: 84,
  physical: 76,
  mentality: 82,
  starPower: 80,
  foot: "Right",
  shirtNumber: 8,
};

describe("formation and position compatibility", () => {
  it("keeps every supported formation at XI size", () => {
    assert.equal(getFormation("4-3-3").slots.length, 11);
    assert.equal(getFormation("4-4-2").slots.length, 11);
    assert.equal(getFormation("4-2-3-1").slots.length, 11);
    assert.equal(getFormation("3-5-2").slots.length, 11);
    assert.equal(getFormation("5-3-2").slots.length, 11);
    assert.equal(getFormation("4-2-4").slots.length, 11);
  });

  it("only allows goalkeepers in goalkeeper slots", () => {
    const gkSlot = getFormation("4-3-3").slots.find((slot) => slot.id === "gk");

    assert.ok(gkSlot);
    assert.equal(getPositionFit(basePlayer, gkSlot).canAssign, false);
    assert.equal(
      getPositionFit({ ...basePlayer, positions: ["GK"], preferredPosition: "GK" }, gkSlot!).canAssign,
      true,
    );
  });

  it("allows flexible outfield assignment with a penalty", () => {
    const stSlot = getFormation("4-3-3").slots.find((slot) => slot.id === "st");
    const fit = getPositionFit(basePlayer, stSlot!);

    assert.equal(fit.canAssign, true);
    assert.equal(fit.fit < 1, true);
  });
});
