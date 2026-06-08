import { getPlayer } from "../data/demo-data";
import { getFormation, getPositionFit } from "./formations";
import { clamp } from "./random";
import type { DraftPick, Player, TeamLineup, TeamStrength } from "./types";

function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function resolvePickPlayers(lineup: TeamLineup) {
  const formation = getFormation(lineup.formationId);

  return lineup.picks
    .map((pick) => {
      const player = lineup.players.find((item) => item.id === pick.playerId) ?? getPlayer(pick.playerId);
      const slot = formation.slots.find((item) => item.id === pick.slotId);

      if (!player || !slot) {
        return undefined;
      }

      const fit = getPositionFit(player, slot).fit;

      return { pick, player, fit, slot };
    })
    .filter(
      (
        item,
      ): item is {
        pick: DraftPick;
        player: Player;
        fit: number;
        slot: ReturnType<typeof getFormation>["slots"][number];
      } => Boolean(item),
    );
}

export function calculateTeamStrength(lineup: TeamLineup): TeamStrength {
  const formation = getFormation(lineup.formationId);
  const resolved = resolvePickPlayers(lineup);
  const adjustedRating = resolved.map((item) => item.player.rating * item.fit);
  const forwards = resolved.filter((item) => item.slot.role === "FWD");
  const mids = resolved.filter((item) => item.slot.role === "MID");
  const defenders = resolved.filter((item) => item.slot.role === "DEF");
  const goalkeepers = resolved.filter((item) => item.slot.role === "GK");
  const attackingMids = mids.filter((item) => item.player.attack >= item.player.defense);
  const sameCountryCounts = new Map<string, number>();
  const sameYearCounts = new Map<string, number>();

  for (const item of resolved) {
    sameCountryCounts.set(item.player.countryCode, (sameCountryCounts.get(item.player.countryCode) ?? 0) + 1);
    sameYearCounts.set(String(item.player.year), (sameYearCounts.get(String(item.player.year)) ?? 0) + 1);
  }

  const countryBonus = Math.max(...sameCountryCounts.values(), 0) * 0.9;
  const yearBonus = Math.max(...sameYearCounts.values(), 0) * 0.55;
  const fitAverage = average(resolved.map((item) => item.fit)) * 100;
  const roleCoverageBonus = resolved.length >= formation.slots.length ? 5 : resolved.length * 0.35;
  const chemistryScore = clamp(58 + countryBonus + yearBonus + (fitAverage - 80) * 0.26 + roleCoverageBonus, 45, 100);
  const attackScore = clamp(
    average([
      ...forwards.map((item) => item.player.attack * item.fit),
      ...attackingMids.map((item) => item.player.attack * item.fit * 0.88),
    ]),
    35,
    99,
  );
  const midfieldScore = clamp(
    average(mids.map((item) => item.player.midfield * item.fit)) * formation.controlModifier,
    35,
    99,
  );
  const goalkeeperScore = clamp(
    average(goalkeepers.map((item) => item.player.goalkeeper * item.fit)),
    35,
    99,
  );
  const defenseScore = clamp(
    average([
      ...defenders.map((item) => item.player.defense * item.fit),
      ...mids.map((item) => item.player.defense * item.fit * 0.28),
      ...goalkeepers.map((item) => item.player.goalkeeper * item.fit * 0.42),
    ]) * formation.balanceModifier,
    35,
    99,
  );
  const formationBalance = clamp(formation.balanceModifier * fitAverage, 45, 100);
  const starPlayerBonus = clamp(Math.max(...resolved.map((item) => item.player.starPower), 0) * 0.1, 4, 10);
  const overall = clamp(
    average(adjustedRating) * 0.42 +
      attackScore * 0.18 +
      midfieldScore * 0.16 +
      defenseScore * 0.16 +
      chemistryScore * 0.08 +
      starPlayerBonus,
    40,
    99,
  );

  return {
    attackScore: Math.round(attackScore),
    midfieldScore: Math.round(midfieldScore),
    defenseScore: Math.round(defenseScore),
    goalkeeperScore: Math.round(goalkeeperScore),
    chemistryScore: Math.round(chemistryScore),
    formationBalance: Math.round(formationBalance),
    starPlayerBonus: Math.round(starPlayerBonus),
    overall: Math.round(overall),
  };
}

export function getLineupPlayerRating(player: Player, fit: number, memoryMode = false) {
  if (memoryMode) {
    return undefined;
  }

  return Math.round(player.rating * fit);
}
