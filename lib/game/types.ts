export type CountryCode =
  | "BRA"
  | "ARG"
  | "FRA"
  | "GER"
  | "ESP"
  | "POR"
  | "ENG"
  | "NED"
  | "ITA"
  | "CRO"
  | "URU"
  | "JPN";

export type Confederation =
  | "CONMEBOL"
  | "UEFA"
  | "AFC"
  | "CAF"
  | "CONCACAF"
  | "OFC";

export type Position =
  | "GK"
  | "CB"
  | "LB"
  | "RB"
  | "WB"
  | "CDM"
  | "CM"
  | "CAM"
  | "LW"
  | "RW"
  | "CF"
  | "ST";

export type SlotRole = "GK" | "DEF" | "MID" | "FWD";
export type FormationId =
  | "4-3-3"
  | "4-4-2"
  | "4-2-3-1"
  | "3-5-2"
  | "5-3-2"
  | "4-2-4";

export type DraftMode = "classic" | "memory" | "duel";
export type RerollMode = "any" | "same-year";
export type MatchMode = "friendly-final" | "mini-cup";
export type CurrentPhase = "lobby" | "draft" | "match" | "results";

export interface Country {
  id: string;
  name: string;
  code: CountryCode;
  flagEmoji: string;
  confederation: Confederation;
  primaryColor: string;
  secondaryColor: string;
}

export interface TournamentSquad {
  id: string;
  countryId: string;
  countryCode: CountryCode;
  year: number;
  displayName: string;
  strengthTier: number;
  playerIds: string[];
}

export interface Player {
  id: string;
  name: string;
  countryCode: CountryCode;
  year: number;
  positions: Position[];
  preferredPosition: Position;
  rating: number;
  attack: number;
  midfield: number;
  defense: number;
  goalkeeper: number;
  pace: number;
  technique: number;
  physical: number;
  mentality: number;
  starPower: number;
  foot: "Left" | "Right" | "Both";
  shirtNumber: number;
}

export interface LineupSlot {
  id: string;
  label: string;
  role: SlotRole;
  x: number;
  y: number;
}

export interface Formation {
  id: FormationId;
  name: string;
  slots: LineupSlot[];
  controlModifier: number;
  balanceModifier: number;
  description: string;
}

export interface DraftPick {
  id: string;
  playerId: string;
  slotId: string;
  fit: number;
  pickedAt: string;
}

export interface DraftState {
  formationId: FormationId;
  picks: DraftPick[];
  rerollsRemaining: number;
  currentRoll?: RolledSquad;
  completed: boolean;
}

export interface RolledSquad {
  squadId: string;
  country: Country;
  squad: TournamentSquad;
  players: Player[];
  rolledAt: string;
}

export interface TeamLineup {
  name: string;
  formationId: FormationId;
  picks: DraftPick[];
  players: Player[];
}

export interface TeamStrength {
  attackScore: number;
  midfieldScore: number;
  defenseScore: number;
  goalkeeperScore: number;
  chemistryScore: number;
  formationBalance: number;
  starPlayerBonus: number;
  overall: number;
}

export interface MatchTimelineEvent {
  id: string;
  minute: number;
  team: "home" | "away" | "neutral";
  type: "kickoff" | "chance" | "goal" | "card" | "save" | "subtext" | "penalty" | "final";
  title: string;
  description: string;
  playerName?: string;
  assistName?: string;
}

export interface MatchStats {
  possessionHome: number;
  possessionAway: number;
  xgHome: number;
  xgAway: number;
  shotsHome: number;
  shotsAway: number;
  cardsHome: number;
  cardsAway: number;
}

export interface MatchResult {
  id: string;
  homeName: string;
  awayName: string;
  homeScore: number;
  awayScore: number;
  winner: "home" | "away" | "draw";
  mvp: string;
  homeStrength: TeamStrength;
  awayStrength: TeamStrength;
  stats: MatchStats;
  timeline: MatchTimelineEvent[];
  penaltyShootout?: {
    home: number;
    away: number;
    winner: "home" | "away";
  };
  createdAt: string;
}

export interface RoomSettings {
  formationId: FormationId;
  draftMode: DraftMode;
  matchMode: MatchMode;
  openDraft: boolean;
  timerSeconds?: number;
}

export interface RoomPlayerState {
  id: string;
  username: string;
  role: "host" | "guest";
  connected: boolean;
  ready: boolean;
  draftState: DraftState;
}

export interface RoomState {
  roomCode: string;
  host?: RoomPlayerState;
  guest?: RoomPlayerState;
  settings: RoomSettings;
  currentPhase: CurrentPhase;
  matchResult?: MatchResult;
  createdAt: string;
  expiresAt: string;
}
