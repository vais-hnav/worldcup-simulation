import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { countries, getSquadPlayers, players, squads } from "../lib/data/demo-data";

describe("world cup roster data", () => {
  const normalizeName = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  it("uses public full-tournament roster coverage instead of XI-only pools", () => {
    const years = [...new Set(squads.map((squad) => squad.year))].sort((left, right) => left - right);
    const countryCodes = new Set(squads.map((squad) => squad.countryCode));

    assert.deepEqual(years, [
      1930, 1934, 1938, 1950, 1954, 1958, 1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998,
      2002, 2006, 2010, 2014, 2018, 2022, 2026,
    ]);
    assert.ok(squads.length >= 500, `Expected broad World Cup coverage, got ${squads.length} squads`);
    assert.ok(players.length >= 12000, `Expected expanded player coverage, got ${players.length} players`);
    assert.ok(countryCodes.size >= 90, `Expected many national teams, got ${countryCodes.size}`);
    assert.equal(countries.filter((country) => country.flagEmoji === "🏳️").length, 0);
    assert.equal(countries.filter((country) => country.code.includes("_")).length, 0);

    for (const squad of squads) {
      const squadPlayers = getSquadPlayers(squad.id);

      assert.ok(
        squadPlayers.length >= 11,
        `${squad.displayName} should have enough players for a playable XI, got ${squadPlayers.length}`,
      );
    }
  });

  it("contains public real-name roster anchors", () => {
    const names = new Set(players.map((player) => normalizeName(player.name)));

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
    ].forEach((name) => assert.ok(names.has(normalizeName(name)), `Missing ${name}`));
  });
});
