import { countries, getCountry, getPlayer, getSquadPlayers, players, squads } from "../data/demo-data";
import { getFormation, getPositionFit } from "./formations";
import { choice, createId, type RandomSource } from "./random";
import type {
  CountryCode,
  DraftMode,
  DraftPick,
  DraftState,
  FormationId,
  LineupSlot,
  Player,
  RerollMode,
  RolledSquad,
  TeamLineup,
} from "./types";

export function getRerollLimit(draftMode: DraftMode = "classic") {
  return draftMode === "memory" ? 1 : 3;
}

export function createDraftState(formationId: FormationId, draftMode: DraftMode = "classic"): DraftState {
  return {
    formationId,
    picks: [],
    rerollsRemaining: getRerollLimit(draftMode),
    completed: false,
  };
}

export function getOpenSlots(state: DraftState) {
  const usedSlots = new Set(state.picks.map((pick) => pick.slotId));
  return getFormation(state.formationId).slots.filter((slot) => !usedSlots.has(slot.id));
}

export function rollSquad(
  excludedPlayerIds: string[] = [],
  random: RandomSource = Math.random,
  filters: { countryCode?: CountryCode; year?: number; excludeCountryCode?: CountryCode; excludeSquadId?: string } = {},
): RolledSquad {
  const candidateSquads = squads.filter((squad) => {
    if (filters.countryCode && squad.countryCode !== filters.countryCode) return false;
    if (filters.year && squad.year !== filters.year) return false;
    if (filters.excludeCountryCode && squad.countryCode === filters.excludeCountryCode) return false;
    if (filters.excludeSquadId && squad.id === filters.excludeSquadId) return false;
    return true;
  });
  const selectedSquad = choice(candidateSquads.length > 0 ? candidateSquads : squads, random);
  const country = getCountry(selectedSquad.countryCode) ?? countries[0];
  const excluded = new Set(excludedPlayerIds);
  const availablePlayers = getSquadPlayers(selectedSquad.id).filter(
    (player) => !excluded.has(player.id),
  );

  return {
    squadId: selectedSquad.id,
    country,
    squad: selectedSquad,
    players: availablePlayers.length > 0 ? availablePlayers : getSquadPlayers(selectedSquad.id),
    rolledAt: new Date().toISOString(),
  };
}

export function canRerollSameNation(state: DraftState) {
  if (!state.currentRoll) {
    return false;
  }

  return squads.some(
    (squad) => squad.countryCode === state.currentRoll?.country.code && squad.year !== state.currentRoll.squad.year,
  );
}

export function rerollCurrentSquad(
  state: DraftState,
  mode: RerollMode = "any",
  random: RandomSource = Math.random,
): DraftState {
  if (!state.currentRoll) {
    throw new Error("Roll a squad before using a reroll.");
  }

  if (state.rerollsRemaining <= 0) {
    throw new Error("No rerolls remaining.");
  }

  if (mode === "same-nation" && !canRerollSameNation(state)) {
    throw new Error("No other World Cup year is available for this nation.");
  }

  const taken = state.picks.map((pick) => pick.playerId);
  const currentRoll = rollSquad(
    taken,
    random,
    mode === "same-nation"
      ? {
          countryCode: state.currentRoll.country.code,
          excludeSquadId: state.currentRoll.squadId,
        }
      : { excludeSquadId: state.currentRoll.squadId },
  );

  return {
    ...state,
    currentRoll,
    rerollsRemaining: state.rerollsRemaining - 1,
  };
}

export function findBestSlotForPlayer(player: Player, openSlots: LineupSlot[]) {
  return openSlots
    .map((slot) => ({ slot, fit: getPositionFit(player, slot) }))
    .filter((candidate) => candidate.fit.canAssign)
    .sort((left, right) => right.fit.fit - left.fit.fit)[0];
}

export function makeDraftPick(
  state: DraftState,
  playerId: string,
  slotId?: string,
): { state: DraftState; pick: DraftPick } {
  if (state.completed) {
    throw new Error("Draft is already complete.");
  }

  if (state.picks.some((pick) => pick.playerId === playerId)) {
    throw new Error("That player is already in this XI.");
  }

  const player = getPlayer(playerId);

  if (!player) {
    throw new Error("Unknown player.");
  }

  const openSlots = getOpenSlots(state);

  if (openSlots.length === 0) {
    throw new Error("No open lineup slots remain.");
  }

  const selectedSlot = slotId
    ? openSlots.find((slot) => slot.id === slotId)
    : findBestSlotForPlayer(player, openSlots)?.slot;

  if (!selectedSlot) {
    throw new Error(slotId ? "Selected slot is not open." : "No compatible open slot for this player.");
  }

  const fit = getPositionFit(player, selectedSlot);

  if (!fit.canAssign) {
    throw new Error(fit.reason);
  }

  const pick: DraftPick = {
    id: createId("pick"),
    playerId,
    slotId: selectedSlot.id,
    fit: fit.fit,
    pickedAt: new Date().toISOString(),
  };

  const nextPicks = [...state.picks, pick];

  return {
    pick,
    state: {
      ...state,
      picks: nextPicks,
      currentRoll: undefined,
      completed: nextPicks.length >= getFormation(state.formationId).slots.length,
    },
  };
}

export function buildLineup(name: string, state: DraftState): TeamLineup {
  return {
    name,
    formationId: state.formationId,
    picks: state.picks,
    players: state.picks
      .map((pick) => getPlayer(pick.playerId))
      .filter((player): player is Player => Boolean(player)),
  };
}

export function createCpuDraft(
  name: string,
  formationId: FormationId,
  random: RandomSource = Math.random,
): TeamLineup {
  let state = createDraftState(formationId);
  const usedIds = new Set<string>();

  while (!state.completed) {
    const slot = getOpenSlots(state)[0];
    const candidates = players
      .filter((player) => !usedIds.has(player.id))
      .map((player) => ({ player, fit: getPositionFit(player, slot) }))
      .filter((candidate) => candidate.fit.canAssign)
      .sort(
        (left, right) =>
          right.player.rating * right.fit.fit +
          right.player.starPower * 0.08 -
          (left.player.rating * left.fit.fit + left.player.starPower * 0.08),
      )
      .slice(0, 18);

    const selected = choice(candidates.slice(0, Math.max(4, Math.ceil(candidates.length / 2))), random)
      .player;
    usedIds.add(selected.id);
    state = makeDraftPick(state, selected.id, slot.id).state;
  }

  return buildLineup(name, state);
}
