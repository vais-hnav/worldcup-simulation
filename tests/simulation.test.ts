import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createCpuDraft } from "../lib/game/draft";
import { calculateTeamStrength } from "../lib/game/ratings";
import { simulateMatch } from "../lib/game/simulation";

describe("match simulation", () => {
  it("is deterministic for the same seed", () => {
    const home = createCpuDraft("Home", "4-3-3", () => 0.2);
    const away = createCpuDraft("Away", "4-4-2", () => 0.7);
    const first = simulateMatch(home, away, { seed: "fixed-final", knockout: true });
    const second = simulateMatch(home, away, { seed: "fixed-final", knockout: true });

    assert.equal(first.homeScore, second.homeScore);
    assert.equal(first.awayScore, second.awayScore);
    assert.equal(first.stats.xgHome, second.stats.xgHome);
  });

  it("calculates transparent team strength buckets", () => {
    const lineup = createCpuDraft("Ratings", "4-2-3-1", () => 0.42);
    const strength = calculateTeamStrength(lineup);

    assert.equal(strength.overall > 70, true);
    assert.equal(strength.attackScore > 50, true);
    assert.equal(strength.midfieldScore > 50, true);
    assert.equal(strength.defenseScore > 50, true);
  });
});
