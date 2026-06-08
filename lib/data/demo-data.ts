import {
  generatedSquadDefinitions,
  type GeneratedBroadRole,
  type GeneratedRosterEntry,
} from "./world-cup-rosters.generated";
import type {
  Confederation,
  Country,
  CountryCode,
  Player,
  Position,
  TournamentSquad,
} from "../game/types";

type MetricOverrides = Partial<
  Pick<
    Player,
    | "attack"
    | "midfield"
    | "defense"
    | "goalkeeper"
    | "pace"
    | "technique"
    | "physical"
    | "mentality"
    | "starPower"
  >
>;

const positionDefaults: Record<Position, Required<MetricOverrides>> = {
  GK: {
    attack: 25,
    midfield: 35,
    defense: 55,
    goalkeeper: 88,
    pace: 58,
    technique: 67,
    physical: 78,
    mentality: 84,
    starPower: 72,
  },
  CB: {
    attack: 42,
    midfield: 58,
    defense: 86,
    goalkeeper: 10,
    pace: 68,
    technique: 71,
    physical: 86,
    mentality: 80,
    starPower: 68,
  },
  LB: {
    attack: 58,
    midfield: 66,
    defense: 80,
    goalkeeper: 8,
    pace: 82,
    technique: 75,
    physical: 76,
    mentality: 77,
    starPower: 66,
  },
  RB: {
    attack: 57,
    midfield: 65,
    defense: 80,
    goalkeeper: 8,
    pace: 83,
    technique: 74,
    physical: 76,
    mentality: 77,
    starPower: 66,
  },
  WB: {
    attack: 66,
    midfield: 72,
    defense: 74,
    goalkeeper: 8,
    pace: 85,
    technique: 78,
    physical: 75,
    mentality: 76,
    starPower: 68,
  },
  CDM: {
    attack: 58,
    midfield: 84,
    defense: 78,
    goalkeeper: 8,
    pace: 70,
    technique: 82,
    physical: 80,
    mentality: 84,
    starPower: 72,
  },
  CM: {
    attack: 68,
    midfield: 86,
    defense: 68,
    goalkeeper: 8,
    pace: 74,
    technique: 86,
    physical: 75,
    mentality: 85,
    starPower: 76,
  },
  CAM: {
    attack: 79,
    midfield: 84,
    defense: 48,
    goalkeeper: 8,
    pace: 77,
    technique: 90,
    physical: 69,
    mentality: 83,
    starPower: 82,
  },
  LW: {
    attack: 86,
    midfield: 75,
    defense: 42,
    goalkeeper: 8,
    pace: 90,
    technique: 88,
    physical: 70,
    mentality: 80,
    starPower: 84,
  },
  RW: {
    attack: 85,
    midfield: 75,
    defense: 42,
    goalkeeper: 8,
    pace: 89,
    technique: 88,
    physical: 70,
    mentality: 80,
    starPower: 84,
  },
  CF: {
    attack: 87,
    midfield: 78,
    defense: 45,
    goalkeeper: 8,
    pace: 82,
    technique: 87,
    physical: 78,
    mentality: 83,
    starPower: 86,
  },
  ST: {
    attack: 90,
    midfield: 62,
    defense: 40,
    goalkeeper: 8,
    pace: 82,
    technique: 84,
    physical: 83,
    mentality: 84,
    starPower: 87,
  },
};

const countryMetadata: Record<
  string,
  Partial<Pick<Country, "flagEmoji" | "confederation" | "primaryColor" | "secondaryColor">>
> = {
  Argentina: { flagEmoji: "🇦🇷", confederation: "CONMEBOL", primaryColor: "#35d0ff", secondaryColor: "#ffffff" },
  Brazil: { flagEmoji: "🇧🇷", confederation: "CONMEBOL", primaryColor: "#17c964", secondaryColor: "#f6c453" },
  France: { flagEmoji: "🇫🇷", confederation: "UEFA", primaryColor: "#3157ff", secondaryColor: "#ff5c7a" },
  Germany: { flagEmoji: "🇩🇪", confederation: "UEFA", primaryColor: "#f6c453", secondaryColor: "#111111" },
  "West Germany": { flagEmoji: "🇩🇪", confederation: "UEFA", primaryColor: "#f6c453", secondaryColor: "#111111" },
  Spain: { flagEmoji: "🇪🇸", confederation: "UEFA", primaryColor: "#ef4444", secondaryColor: "#facc15" },
  Portugal: { flagEmoji: "🇵🇹", confederation: "UEFA", primaryColor: "#16a34a", secondaryColor: "#dc2626" },
  England: { flagEmoji: "🏴", confederation: "UEFA", primaryColor: "#f8fafc", secondaryColor: "#ef4444" },
  Netherlands: { flagEmoji: "🇳🇱", confederation: "UEFA", primaryColor: "#f97316", secondaryColor: "#2563eb" },
  Italy: { flagEmoji: "🇮🇹", confederation: "UEFA", primaryColor: "#2563eb", secondaryColor: "#22c55e" },
  Croatia: { flagEmoji: "🇭🇷", confederation: "UEFA", primaryColor: "#ef4444", secondaryColor: "#2563eb" },
  Uruguay: { flagEmoji: "🇺🇾", confederation: "CONMEBOL", primaryColor: "#60a5fa", secondaryColor: "#f8fafc" },
  Japan: { flagEmoji: "🇯🇵", confederation: "AFC", primaryColor: "#f8fafc", secondaryColor: "#dc2626" },
  Mexico: { flagEmoji: "🇲🇽", confederation: "CONCACAF" },
  "United States": { flagEmoji: "🇺🇸", confederation: "CONCACAF" },
  Canada: { flagEmoji: "🇨🇦", confederation: "CONCACAF" },
  Cuba: { flagEmoji: "🇨🇺", confederation: "CONCACAF" },
  "El Salvador": { flagEmoji: "🇸🇻", confederation: "CONCACAF" },
  Haiti: { flagEmoji: "🇭🇹", confederation: "CONCACAF" },
  Honduras: { flagEmoji: "🇭🇳", confederation: "CONCACAF" },
  "Costa Rica": { flagEmoji: "🇨🇷", confederation: "CONCACAF" },
  Jamaica: { flagEmoji: "🇯🇲", confederation: "CONCACAF" },
  "Trinidad and Tobago": { flagEmoji: "🇹🇹", confederation: "CONCACAF" },
  Panama: { flagEmoji: "🇵🇦", confederation: "CONCACAF" },
  Curaçao: { flagEmoji: "🇨🇼", confederation: "CONCACAF" },
  Belgium: { flagEmoji: "🇧🇪", confederation: "UEFA" },
  Chile: { flagEmoji: "🇨🇱", confederation: "CONMEBOL" },
  Colombia: { flagEmoji: "🇨🇴", confederation: "CONMEBOL" },
  Ecuador: { flagEmoji: "🇪🇨", confederation: "CONMEBOL" },
  Paraguay: { flagEmoji: "🇵🇾", confederation: "CONMEBOL" },
  Peru: { flagEmoji: "🇵🇪", confederation: "CONMEBOL" },
  Bolivia: { flagEmoji: "🇧🇴", confederation: "CONMEBOL" },
  Australia: { flagEmoji: "🇦🇺", confederation: "AFC" },
  "South Korea": { flagEmoji: "🇰🇷", confederation: "AFC" },
  "North Korea": { flagEmoji: "🇰🇵", confederation: "AFC" },
  Qatar: { flagEmoji: "🇶🇦", confederation: "AFC" },
  "Saudi Arabia": { flagEmoji: "🇸🇦", confederation: "AFC" },
  Iran: { flagEmoji: "🇮🇷", confederation: "AFC" },
  Iraq: { flagEmoji: "🇮🇶", confederation: "AFC" },
  China: { flagEmoji: "🇨🇳", confederation: "AFC" },
  "China PR": { flagEmoji: "🇨🇳", confederation: "AFC" },
  "United Arab Emirates": { flagEmoji: "🇦🇪", confederation: "AFC" },
  Kuwait: { flagEmoji: "🇰🇼", confederation: "AFC" },
  Uzbekistan: { flagEmoji: "🇺🇿", confederation: "AFC" },
  Jordan: { flagEmoji: "🇯🇴", confederation: "AFC" },
  "Dutch East Indies": { flagEmoji: "🇮🇩", confederation: "AFC" },
  Morocco: { flagEmoji: "🇲🇦", confederation: "CAF" },
  Egypt: { flagEmoji: "🇪🇬", confederation: "CAF" },
  Ghana: { flagEmoji: "🇬🇭", confederation: "CAF" },
  Nigeria: { flagEmoji: "🇳🇬", confederation: "CAF" },
  Cameroon: { flagEmoji: "🇨🇲", confederation: "CAF" },
  Senegal: { flagEmoji: "🇸🇳", confederation: "CAF" },
  Tunisia: { flagEmoji: "🇹🇳", confederation: "CAF" },
  Algeria: { flagEmoji: "🇩🇿", confederation: "CAF" },
  "South Africa": { flagEmoji: "🇿🇦", confederation: "CAF" },
  "Ivory Coast": { flagEmoji: "🇨🇮", confederation: "CAF" },
  Angola: { flagEmoji: "🇦🇴", confederation: "CAF" },
  Togo: { flagEmoji: "🇹🇬", confederation: "CAF" },
  "DR Congo": { flagEmoji: "🇨🇩", confederation: "CAF" },
  Zaire: { flagEmoji: "🇨🇩", confederation: "CAF" },
  "Cape Verde": { flagEmoji: "🇨🇻", confederation: "CAF" },
  "New Zealand": { flagEmoji: "🇳🇿", confederation: "OFC" },
  Turkey: { flagEmoji: "🇹🇷", confederation: "UEFA" },
  Sweden: { flagEmoji: "🇸🇪", confederation: "UEFA" },
  Switzerland: { flagEmoji: "🇨🇭", confederation: "UEFA" },
  Austria: { flagEmoji: "🇦🇹", confederation: "UEFA" },
  Hungary: { flagEmoji: "🇭🇺", confederation: "UEFA" },
  Poland: { flagEmoji: "🇵🇱", confederation: "UEFA" },
  Denmark: { flagEmoji: "🇩🇰", confederation: "UEFA" },
  Norway: { flagEmoji: "🇳🇴", confederation: "UEFA" },
  Scotland: { flagEmoji: "🏴", confederation: "UEFA" },
  Wales: { flagEmoji: "🏴", confederation: "UEFA" },
  "Northern Ireland": { flagEmoji: "🏴", confederation: "UEFA" },
  "Republic of Ireland": { flagEmoji: "🇮🇪", confederation: "UEFA" },
  Serbia: { flagEmoji: "🇷🇸", confederation: "UEFA" },
  Yugoslavia: { flagEmoji: "🇷🇸", confederation: "UEFA" },
  "FR Yugoslavia": { flagEmoji: "🇷🇸", confederation: "UEFA" },
  "Serbia and Montenegro": { flagEmoji: "🇷🇸", confederation: "UEFA" },
  Slovenia: { flagEmoji: "🇸🇮", confederation: "UEFA" },
  Slovakia: { flagEmoji: "🇸🇰", confederation: "UEFA" },
  Czechoslovakia: { flagEmoji: "🇨🇿", confederation: "UEFA" },
  "Czech Republic": { flagEmoji: "🇨🇿", confederation: "UEFA" },
  Romania: { flagEmoji: "🇷🇴", confederation: "UEFA" },
  Bulgaria: { flagEmoji: "🇧🇬", confederation: "UEFA" },
  Greece: { flagEmoji: "🇬🇷", confederation: "UEFA" },
  Russia: { flagEmoji: "🇷🇺", confederation: "UEFA" },
  "Soviet Union": { flagEmoji: "🇷🇺", confederation: "UEFA" },
  Ukraine: { flagEmoji: "🇺🇦", confederation: "UEFA" },
  "Bosnia and Herzegovina": { flagEmoji: "🇧🇦", confederation: "UEFA" },
  Iceland: { flagEmoji: "🇮🇸", confederation: "UEFA" },
  Israel: { flagEmoji: "🇮🇱", confederation: "UEFA" },
  "East Germany": { flagEmoji: "🇩🇪", confederation: "UEFA" },
};

const eliteCountries = new Set([
  "Argentina",
  "Brazil",
  "France",
  "Germany",
  "West Germany",
  "Italy",
  "Spain",
  "Netherlands",
]);
const strongCountries = new Set([
  "Belgium",
  "Croatia",
  "England",
  "Portugal",
  "Uruguay",
  "Sweden",
  "Yugoslavia",
  "Soviet Union",
  "Czechoslovakia",
  "Hungary",
]);

const positionRatingOffsets: Record<Position, number> = {
  GK: 0,
  CB: 0,
  LB: -1,
  RB: -1,
  WB: 0,
  CDM: 1,
  CM: 2,
  CAM: 3,
  LW: 3,
  RW: 3,
  CF: 3,
  ST: 3,
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function unique<T>(items: T[], key: (item: T) => string) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const itemKey = key(item);

    if (seen.has(itemKey)) {
      return false;
    }

    seen.add(itemKey);
    return true;
  });
}

function colorFromCode(code: string, offset: number) {
  let hash = offset;

  for (const char of code) {
    hash = (hash * 31 + char.charCodeAt(0)) % 360;
  }

  return `hsl(${hash} 72% 52%)`;
}

function metadataForCountry(name: string, code: string) {
  const metadata = countryMetadata[name] ?? {};

  return {
    flagEmoji: metadata.flagEmoji ?? "🏳️",
    confederation: metadata.confederation ?? ("UEFA" satisfies Confederation),
    primaryColor: metadata.primaryColor ?? colorFromCode(code, 19),
    secondaryColor: metadata.secondaryColor ?? colorFromCode(code, 181),
  };
}

function squadBaseRating(countryName: string, year: number) {
  const countryStrength = eliteCountries.has(countryName) ? 84 : strongCountries.has(countryName) ? 81 : 76;
  const eraModifier = year >= 2002 ? 1 : year <= 1950 ? -2 : 0;
  return countryStrength + eraModifier;
}

function rolePosition(entry: GeneratedRosterEntry): { preferredPosition: Position; positions: Position[] } {
  const number = entry.shirtNumber;

  if (entry.role === "GK") {
    return { preferredPosition: "GK", positions: ["GK"] };
  }

  if (entry.role === "DF") {
    if ([2, 13, 22].includes(number)) return { preferredPosition: "RB", positions: ["RB", "WB", "CB"] };
    if ([3, 6, 12].includes(number)) return { preferredPosition: "LB", positions: ["LB", "WB", "CB"] };
    return { preferredPosition: "CB", positions: ["CB", "LB", "RB", "WB"] };
  }

  if (entry.role === "MF") {
    if ([5, 6].includes(number)) return { preferredPosition: "CDM", positions: ["CDM", "CM", "CB"] };
    if ([10, 20].includes(number)) return { preferredPosition: "CAM", positions: ["CAM", "CM", "CF"] };
    return { preferredPosition: "CM", positions: ["CM", "CDM", "CAM"] };
  }

  if ([7, 17].includes(number)) return { preferredPosition: "RW", positions: ["RW", "LW", "CF", "ST"] };
  if ([11, 18].includes(number)) return { preferredPosition: "LW", positions: ["LW", "RW", "CF", "ST"] };
  if ([10, 20].includes(number)) return { preferredPosition: "CF", positions: ["CF", "ST", "CAM", "RW"] };
  return { preferredPosition: "ST", positions: ["ST", "CF", "LW", "RW"] };
}

function computedRating(countryName: string, year: number, shirtNumber: number, preferredPosition: Position) {
  const base = squadBaseRating(countryName, year);
  const shirtModifier = shirtNumber <= 11 ? 1 : shirtNumber <= 18 ? -1 : -3;
  return clamp(base + positionRatingOffsets[preferredPosition] + shirtModifier, 66, 94);
}

function scaledMetrics(preferredPosition: Position, rating: number): MetricOverrides {
  const defaults = positionDefaults[preferredPosition];
  const delta = rating - 84;
  const role =
    preferredPosition === "GK"
      ? "GK"
      : ["CB", "LB", "RB", "WB"].includes(preferredPosition)
        ? "DEF"
        : ["CDM", "CM", "CAM"].includes(preferredPosition)
          ? "MID"
          : "FWD";
  const attackBoost = role === "FWD" ? delta : role === "MID" ? Math.round(delta * 0.55) : Math.round(delta * 0.25);
  const midfieldBoost = role === "MID" ? delta : role === "FWD" ? Math.round(delta * 0.45) : Math.round(delta * 0.35);
  const defenseBoost = role === "DEF" ? delta : role === "MID" ? Math.round(delta * 0.45) : Math.round(delta * 0.2);
  const goalkeeperBoost = role === "GK" ? delta : 0;

  return {
    attack: clamp(defaults.attack + attackBoost, 5, 99),
    midfield: clamp(defaults.midfield + midfieldBoost, 5, 99),
    defense: clamp(defaults.defense + defenseBoost, 5, 99),
    goalkeeper: clamp(defaults.goalkeeper + goalkeeperBoost, 1, 99),
    pace: clamp(defaults.pace + Math.round(delta * 0.45), 25, 99),
    technique: clamp(defaults.technique + Math.round(delta * 0.55), 25, 99),
    physical: clamp(defaults.physical + Math.round(delta * 0.45), 25, 99),
    mentality: clamp(defaults.mentality + Math.round(delta * 0.5), 25, 99),
    starPower: clamp(rating + (rating >= 90 ? 7 : rating >= 86 ? 4 : 1), 35, 99),
  };
}

function footForRole(role: GeneratedBroadRole, shirtNumber: number): Player["foot"] {
  if (role === "GK") return "Right";
  if ([3, 6, 10, 11, 17, 21].includes(shirtNumber)) return "Left";
  if ([7, 8, 14, 20].includes(shirtNumber)) return "Both";
  return "Right";
}

function playerFromRoster(
  squad: (typeof generatedSquadDefinitions)[number],
  entry: GeneratedRosterEntry,
  index: number,
): Player {
  const { preferredPosition, positions } = rolePosition(entry);
  const rating = computedRating(squad.countryName, squad.year, entry.shirtNumber, preferredPosition);

  return {
    id: `${squad.countryCode.toLowerCase()}-${squad.year}-${String(entry.shirtNumber).padStart(2, "0")}-${slug(entry.name) || index}`,
    name: entry.name,
    countryCode: squad.countryCode,
    year: squad.year,
    positions,
    preferredPosition,
    rating,
    ...positionDefaults[preferredPosition],
    ...scaledMetrics(preferredPosition, rating),
    foot: footForRole(entry.role, entry.shirtNumber),
    shirtNumber: entry.shirtNumber,
  };
}

export const countries: Country[] = unique(
  generatedSquadDefinitions.map((squad) => {
    const metadata = metadataForCountry(squad.countryName, squad.countryCode);

    return {
      id: slug(squad.countryName),
      name: squad.countryName,
      code: squad.countryCode,
      ...metadata,
    };
  }),
  (country) => country.code,
);

export const players: Player[] = generatedSquadDefinitions.flatMap((squad) =>
  squad.roster.map((entry, index) => playerFromRoster(squad, entry, index)),
);

export const squads: TournamentSquad[] = generatedSquadDefinitions.map((definition) => {
  const country = countries.find((item) => item.code === definition.countryCode);

  if (!country) {
    throw new Error(`Unknown country code ${definition.countryCode}.`);
  }

  const squadPlayers = players.filter(
    (item) => item.countryCode === definition.countryCode && item.year === definition.year,
  );

  return {
    id: `${definition.countryCode.toLowerCase()}-${definition.year}`,
    countryId: country.id,
    countryCode: definition.countryCode,
    year: definition.year,
    displayName: `${country.name} ${definition.year}`,
    strengthTier: Math.round(
      squadPlayers.reduce((total, item) => total + item.rating, 0) / Math.max(squadPlayers.length, 1) - 70,
    ),
    playerIds: squadPlayers.map((item) => item.id),
  };
});

export function getCountry(code: CountryCode) {
  return countries.find((country) => country.code === code);
}

export function getSquadPlayers(squadId: string) {
  const squad = squads.find((item) => item.id === squadId);

  if (!squad) {
    return [];
  }

  return players.filter((playerItem) => squad.playerIds.includes(playerItem.id));
}

export function getPlayer(playerId: string) {
  return players.find((playerItem) => playerItem.id === playerId);
}
