import { getPlayer } from "../data/demo-data";
import { getFormation } from "./formations";
import { calculateTeamStrength } from "./ratings";
import {
  choice,
  clamp,
  createId,
  createSeededRandom,
  poisson,
  randomInt,
  weightedChoice,
  type RandomSource,
} from "./random";
import type { MatchResult, MatchTimelineEvent, Player, TeamLineup } from "./types";

function attackingWeight(player: Player) {
  return player.attack * 1.2 + player.starPower * 0.55 + player.technique * 0.25;
}

function assistWeight(player: Player) {
  return player.midfield * 1.1 + player.technique * 0.5 + player.attack * 0.25;
}

function rolePlayers(lineup: TeamLineup, roles: Array<"FWD" | "MID" | "DEF" | "GK">) {
  const formation = getFormation(lineup.formationId);

  return lineup.picks
    .map((pick) => {
      const slot = formation.slots.find((item) => item.id === pick.slotId);
      const player = lineup.players.find((item) => item.id === pick.playerId) ?? getPlayer(pick.playerId);
      return slot && player && roles.includes(slot.role) ? player : undefined;
    })
    .filter((player): player is Player => Boolean(player));
}

function expectedGoals(
  attack: number,
  defense: number,
  midfield: number,
  opponentMidfield: number,
  chemistry: number,
  random: RandomSource,
) {
  const quality = (attack - defense) * 0.042;
  const control = (midfield - opponentMidfield) * 0.018;
  const chemistryLift = (chemistry - 70) * 0.012;
  const variance = (random() - 0.5) * 0.62;

  return clamp(1.25 + quality + control + chemistryLift + variance, 0.18, 4.15);
}

function goalsFromXg(xg: number, strengthGap: number, random: RandomSource) {
  let goals = poisson(xg, random);

  if (strengthGap > 18 && random() > 0.93) {
    goals += randomInt(random, 1, 3);
  }

  if (xg > 3.2 && random() > 0.88) {
    goals += randomInt(random, 1, 2);
  }

  return clamp(goals, 0, 8);
}

function createGoalEvents(
  count: number,
  team: "home" | "away",
  teamName: string,
  attackers: Player[],
  creators: Player[],
  random: RandomSource,
): MatchTimelineEvent[] {
  return Array.from({ length: count }, (_, index) => {
    const scorer = weightedChoice(attackers, attackingWeight, random);
    const assisterPool = creators.filter((player) => player.id !== scorer.id);
    const assister = assisterPool.length > 0 ? weightedChoice(assisterPool, assistWeight, random) : undefined;
    const minute = clamp(randomInt(random, 3, 90) + index, 1, 90);

    return {
      id: createId("goal", random),
      minute,
      team,
      type: "goal",
      title: `${teamName} goal`,
      description: assister
        ? `${scorer.name} finishes after a slick pass from ${assister.name}.`
        : `${scorer.name} finds space and buries the chance.`,
      playerName: scorer.name,
      assistName: assister?.name,
    };
  });
}

function createChanceEvent(
  minute: number,
  team: "home" | "away",
  teamName: string,
  random: RandomSource,
): MatchTimelineEvent {
  const phrases = [
    "clips the outside of the post",
    "forces a sharp save",
    "drives just over the bar",
    "turns a half chance into pressure",
  ];

  return {
    id: createId("chance", random),
    minute,
    team,
    type: random() > 0.72 ? "save" : "chance",
    title: `${teamName} chance`,
    description: `${teamName} ${choice(phrases, random)}.`,
  };
}

export function simulateMatch(
  home: TeamLineup,
  away: TeamLineup,
  options: { seed?: string; knockout?: boolean } = {},
): MatchResult {
  const random = createSeededRandom(options.seed ?? `${home.name}-${away.name}-${Date.now()}`);
  const homeStrength = calculateTeamStrength(home);
  const awayStrength = calculateTeamStrength(away);
  const xgHome = expectedGoals(
    homeStrength.attackScore,
    awayStrength.defenseScore,
    homeStrength.midfieldScore,
    awayStrength.midfieldScore,
    homeStrength.chemistryScore,
    random,
  );
  const xgAway = expectedGoals(
    awayStrength.attackScore,
    homeStrength.defenseScore,
    awayStrength.midfieldScore,
    homeStrength.midfieldScore,
    awayStrength.chemistryScore,
    random,
  );
  let homeScore = goalsFromXg(xgHome, homeStrength.overall - awayStrength.overall, random);
  let awayScore = goalsFromXg(xgAway, awayStrength.overall - homeStrength.overall, random);

  if (homeScore + awayScore > 8 && random() > 0.72) {
    homeScore = Math.max(0, Math.round(homeScore * 0.78));
    awayScore = Math.max(0, Math.round(awayScore * 0.78));
  }

  const homeAttackers = rolePlayers(home, ["FWD", "MID"]);
  const awayAttackers = rolePlayers(away, ["FWD", "MID"]);
  const homeCreators = rolePlayers(home, ["MID", "FWD"]);
  const awayCreators = rolePlayers(away, ["MID", "FWD"]);
  const kickoff: MatchTimelineEvent = {
    id: createId("kickoff", random),
    minute: 0,
    team: "neutral",
    type: "kickoff",
    title: "Kickoff",
    description: "The final begins under the lights.",
  };
  const timeline: MatchTimelineEvent[] = [
    kickoff,
    ...Array.from({ length: randomInt(random, 4, 7) }, () => {
      const chanceTeam: "home" | "away" =
        random() > xgAway / (xgHome + xgAway || 1) ? "home" : "away";

      return createChanceEvent(
        randomInt(random, 8, 88),
        chanceTeam,
        chanceTeam === "home" ? home.name : away.name,
        random,
      );
    }),
    ...createGoalEvents(homeScore, "home", home.name, homeAttackers, homeCreators, random),
    ...createGoalEvents(awayScore, "away", away.name, awayAttackers, awayCreators, random),
  ].sort((left, right) => left.minute - right.minute);

  const cardsHome = randomInt(random, 0, 3);
  const cardsAway = randomInt(random, 0, 3);

  for (let index = 0; index < cardsHome; index += 1) {
    timeline.push({
      id: createId("card", random),
      minute: randomInt(random, 20, 87),
      team: "home",
      type: "card",
      title: `${home.name} booking`,
      description: "A tactical foul stops the break.",
    });
  }

  for (let index = 0; index < cardsAway; index += 1) {
    timeline.push({
      id: createId("card", random),
      minute: randomInt(random, 20, 87),
      team: "away",
      type: "card",
      title: `${away.name} booking`,
      description: "The referee reaches for the card after a late challenge.",
    });
  }

  timeline.sort((left, right) => left.minute - right.minute);

  let penaltyShootout: MatchResult["penaltyShootout"];
  let winner: MatchResult["winner"] = homeScore > awayScore ? "home" : awayScore > homeScore ? "away" : "draw";

  if (winner === "draw" && options.knockout) {
    const homePens = randomInt(random, 3, 5);
    let awayPens = randomInt(random, 2, 5);

    if (awayPens === homePens) {
      awayPens = clamp(awayPens + (random() > 0.5 ? 1 : -1), 0, 6);
    }

    penaltyShootout = {
      home: homePens,
      away: awayPens,
      winner: homePens > awayPens ? "home" : "away",
    };
    winner = penaltyShootout.winner;
    timeline.push({
      id: createId("penalty", random),
      minute: 120,
      team: winner,
      type: "penalty",
      title: "Penalty shootout",
      description: `${winner === "home" ? home.name : away.name} survives from the spot.`,
    });
  }

  const scorerEvents = timeline.filter((event) => event.type === "goal" && event.playerName);
  const mvp =
    scorerEvents.length > 0
      ? (choice(scorerEvents, random).playerName as string)
      : weightedChoice([...home.players, ...away.players], (player) => player.rating + player.starPower, random).name;
  const possessionHome = clamp(
    Math.round(50 + (homeStrength.midfieldScore - awayStrength.midfieldScore) * 0.45 + (random() - 0.5) * 8),
    35,
    65,
  );

  timeline.push({
    id: createId("final", random),
    minute: penaltyShootout ? 121 : 90,
    team: "neutral",
    type: "final",
    title: "Final whistle",
    description:
      winner === "draw"
        ? "Nothing separates the sides."
        : `${winner === "home" ? home.name : away.name} lifts the night.`,
  });

  return {
    id: createId("match", random),
    homeName: home.name,
    awayName: away.name,
    homeScore,
    awayScore,
    winner,
    mvp,
    homeStrength,
    awayStrength,
    stats: {
      possessionHome,
      possessionAway: 100 - possessionHome,
      xgHome: Number(xgHome.toFixed(2)),
      xgAway: Number(xgAway.toFixed(2)),
      shotsHome: clamp(Math.round(xgHome * 4 + randomInt(random, 2, 7)), 1, 24),
      shotsAway: clamp(Math.round(xgAway * 4 + randomInt(random, 2, 7)), 1, 24),
      cardsHome,
      cardsAway,
    },
    timeline: timeline.sort((left, right) => left.minute - right.minute),
    penaltyShootout,
    createdAt: new Date().toISOString(),
  };
}

export function simulateMiniCup(
  home: TeamLineup,
  away: TeamLineup,
  seed = `${home.name}-${away.name}-mini-cup`,
) {
  const legs = [0, 1, 2].map((index) =>
    simulateMatch(home, away, {
      seed: `${seed}-${index}`,
      knockout: index === 2,
    }),
  );
  const homeWins = legs.filter((match) => match.winner === "home").length;
  const awayWins = legs.filter((match) => match.winner === "away").length;

  return {
    legs,
    winner: homeWins === awayWins ? legs.at(-1)?.winner ?? "draw" : homeWins > awayWins ? "home" : "away",
  };
}
