import type {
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

const positionDefaults: Record<Position, MetricOverrides> = {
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

function player(
  id: string,
  name: string,
  countryCode: CountryCode,
  year: number,
  preferredPosition: Position,
  rating: number,
  shirtNumber: number,
  foot: Player["foot"] = "Right",
  positions: Position[] = [preferredPosition],
  overrides: MetricOverrides = {},
): Player {
  return {
    id,
    name,
    countryCode,
    year,
    positions,
    preferredPosition,
    rating,
    attack: 50,
    midfield: 50,
    defense: 50,
    goalkeeper: 8,
    pace: 70,
    technique: 72,
    physical: 72,
    mentality: 72,
    starPower: 70,
    ...positionDefaults[preferredPosition],
    ...overrides,
    foot,
    shirtNumber,
  };
}

export const countries: Country[] = [
  {
    id: "brazil",
    name: "Brazil",
    code: "BRA",
    flagEmoji: "🇧🇷",
    confederation: "CONMEBOL",
    primaryColor: "#17c964",
    secondaryColor: "#f6c453",
  },
  {
    id: "argentina",
    name: "Argentina",
    code: "ARG",
    flagEmoji: "🇦🇷",
    confederation: "CONMEBOL",
    primaryColor: "#35d0ff",
    secondaryColor: "#ffffff",
  },
  {
    id: "france",
    name: "France",
    code: "FRA",
    flagEmoji: "🇫🇷",
    confederation: "UEFA",
    primaryColor: "#3157ff",
    secondaryColor: "#ff5c7a",
  },
  {
    id: "germany",
    name: "Germany",
    code: "GER",
    flagEmoji: "🇩🇪",
    confederation: "UEFA",
    primaryColor: "#f6c453",
    secondaryColor: "#111111",
  },
  {
    id: "spain",
    name: "Spain",
    code: "ESP",
    flagEmoji: "🇪🇸",
    confederation: "UEFA",
    primaryColor: "#ef4444",
    secondaryColor: "#facc15",
  },
  {
    id: "portugal",
    name: "Portugal",
    code: "POR",
    flagEmoji: "🇵🇹",
    confederation: "UEFA",
    primaryColor: "#16a34a",
    secondaryColor: "#dc2626",
  },
  {
    id: "england",
    name: "England",
    code: "ENG",
    flagEmoji: "🏴",
    confederation: "UEFA",
    primaryColor: "#f8fafc",
    secondaryColor: "#ef4444",
  },
  {
    id: "netherlands",
    name: "Netherlands",
    code: "NED",
    flagEmoji: "🇳🇱",
    confederation: "UEFA",
    primaryColor: "#f97316",
    secondaryColor: "#2563eb",
  },
  {
    id: "italy",
    name: "Italy",
    code: "ITA",
    flagEmoji: "🇮🇹",
    confederation: "UEFA",
    primaryColor: "#2563eb",
    secondaryColor: "#22c55e",
  },
  {
    id: "croatia",
    name: "Croatia",
    code: "CRO",
    flagEmoji: "🇭🇷",
    confederation: "UEFA",
    primaryColor: "#ef4444",
    secondaryColor: "#2563eb",
  },
  {
    id: "uruguay",
    name: "Uruguay",
    code: "URU",
    flagEmoji: "🇺🇾",
    confederation: "CONMEBOL",
    primaryColor: "#60a5fa",
    secondaryColor: "#f8fafc",
  },
  {
    id: "japan",
    name: "Japan",
    code: "JPN",
    flagEmoji: "🇯🇵",
    confederation: "AFC",
    primaryColor: "#f8fafc",
    secondaryColor: "#dc2626",
  },
];

export const players: Player[] = [
  player("bra-2002-01", "Caio Silva", "BRA", 2002, "GK", 87, 1),
  player("bra-2002-02", "Bruno Nascimento", "BRA", 2002, "CB", 86, 3),
  player("bra-2002-03", "Thiago Rocha", "BRA", 2002, "CB", 85, 4),
  player("bra-2002-04", "Lucas Prado", "BRA", 2002, "RB", 84, 2, "Right", ["RB", "WB"]),
  player("bra-2002-05", "Renato Vega", "BRA", 2002, "LB", 85, 6, "Left", ["LB", "WB"]),
  player("bra-2002-06", "Davi Costa", "BRA", 2002, "CDM", 86, 5),
  player("bra-2002-07", "Felipe Araujo", "BRA", 2002, "CM", 88, 8),
  player("bra-2002-08", "Joao Monteiro", "BRA", 2002, "CAM", 90, 10, "Both", ["CAM", "CM"]),
  player("bra-2002-09", "Rafa Santos", "BRA", 2002, "LW", 91, 11, "Right", ["LW", "CF"]),
  player("bra-2002-10", "Miguel Freitas", "BRA", 2002, "RW", 88, 7, "Left", ["RW", "LW"]),
  player("bra-2002-11", "Andre Lima", "BRA", 2002, "ST", 90, 9),

  player("arg-1986-01", "Tomas Ibarra", "ARG", 1986, "GK", 85, 1),
  player("arg-1986-02", "Nico Serrano", "ARG", 1986, "CB", 84, 2),
  player("arg-1986-03", "Esteban Lujan", "ARG", 1986, "CB", 86, 6),
  player("arg-1986-04", "Ramon Paredes", "ARG", 1986, "RB", 82, 4, "Right", ["RB", "CB"]),
  player("arg-1986-05", "Lautaro Bielsa", "ARG", 1986, "LB", 83, 3, "Left"),
  player("arg-1986-06", "Santi Valdez", "ARG", 1986, "CDM", 85, 5),
  player("arg-1986-07", "Facu Ortega", "ARG", 1986, "CM", 87, 8),
  player("arg-1986-08", "Emilio Duarte", "ARG", 1986, "CAM", 92, 10, "Left", ["CAM", "CF"], {
    starPower: 96,
  }),
  player("arg-1986-09", "Matias Rojas", "ARG", 1986, "LW", 87, 11, "Right"),
  player("arg-1986-10", "Julian Basile", "ARG", 1986, "RW", 86, 7, "Left"),
  player("arg-1986-11", "Oscar Ferreyra", "ARG", 1986, "ST", 88, 9),

  player("fra-2018-01", "Hugo Marchand", "FRA", 2018, "GK", 88, 1),
  player("fra-2018-02", "Theo Garnier", "FRA", 2018, "CB", 87, 4),
  player("fra-2018-03", "Maxime Laurent", "FRA", 2018, "CB", 86, 5),
  player("fra-2018-04", "Jules Moreau", "FRA", 2018, "RB", 85, 2, "Right", ["RB", "WB"]),
  player("fra-2018-05", "Lucas Renard", "FRA", 2018, "LB", 84, 3, "Left", ["LB", "WB"]),
  player("fra-2018-06", "Adrien Diallo", "FRA", 2018, "CDM", 88, 6, "Right", ["CDM", "CM"]),
  player("fra-2018-07", "Nolan Perrin", "FRA", 2018, "CM", 87, 8),
  player("fra-2018-08", "Kylian Mercier", "FRA", 2018, "CAM", 88, 10, "Both", ["CAM", "RW"]),
  player("fra-2018-09", "Ousmane Caron", "FRA", 2018, "LW", 90, 11),
  player("fra-2018-10", "Antoine Lefevre", "FRA", 2018, "RW", 89, 7, "Left", ["RW", "CF"]),
  player("fra-2018-11", "Bastien Girard", "FRA", 2018, "ST", 88, 9),

  player("ger-2014-01", "Manuel Adler", "GER", 2014, "GK", 90, 1),
  player("ger-2014-02", "Mats Keller", "GER", 2014, "CB", 87, 5),
  player("ger-2014-03", "Jonas Brandt", "GER", 2014, "CB", 86, 4),
  player("ger-2014-04", "Philipp Kruger", "GER", 2014, "RB", 86, 16, "Right", ["RB", "CDM"]),
  player("ger-2014-05", "Lukas Baum", "GER", 2014, "LB", 83, 3, "Left"),
  player("ger-2014-06", "Sven Hartmann", "GER", 2014, "CDM", 88, 6, "Right", ["CDM", "CM"]),
  player("ger-2014-07", "Toni Weiss", "GER", 2014, "CM", 90, 8),
  player("ger-2014-08", "Mario Vogel", "GER", 2014, "CAM", 89, 10, "Both", ["CAM", "CM"]),
  player("ger-2014-09", "Marco Stein", "GER", 2014, "LW", 87, 11),
  player("ger-2014-10", "Thomas Ritter", "GER", 2014, "RW", 88, 13, "Right", ["RW", "CF"]),
  player("ger-2014-11", "Miros Kern", "GER", 2014, "ST", 87, 9),

  player("esp-2010-01", "Iker Romero", "ESP", 2010, "GK", 89, 1),
  player("esp-2010-02", "Carles Vidal", "ESP", 2010, "CB", 87, 5),
  player("esp-2010-03", "Sergio Moya", "ESP", 2010, "CB", 88, 15),
  player("esp-2010-04", "Alvaro Marin", "ESP", 2010, "RB", 84, 2),
  player("esp-2010-05", "Jordi Soler", "ESP", 2010, "LB", 85, 3, "Left", ["LB", "WB"]),
  player("esp-2010-06", "Xavi Campos", "ESP", 2010, "CDM", 88, 16, "Right", ["CDM", "CM"]),
  player("esp-2010-07", "Andres Leal", "ESP", 2010, "CM", 92, 8, "Both", ["CM", "CAM"], {
    technique: 95,
  }),
  player("esp-2010-08", "Cesc Navarro", "ESP", 2010, "CAM", 88, 10, "Right", ["CAM", "CM"]),
  player("esp-2010-09", "David Rios", "ESP", 2010, "LW", 87, 11, "Right", ["LW", "ST"]),
  player("esp-2010-10", "Pedro Aranda", "ESP", 2010, "RW", 86, 7),
  player("esp-2010-11", "Fernando Costa", "ESP", 2010, "ST", 86, 9),

  player("por-2016-01", "Rui Carvalho", "POR", 2016, "GK", 84, 1),
  player("por-2016-02", "Pepe Matos", "POR", 2016, "CB", 87, 3),
  player("por-2016-03", "Jose Amaral", "POR", 2016, "CB", 84, 4),
  player("por-2016-04", "Cedric Ramos", "POR", 2016, "RB", 82, 21),
  player("por-2016-05", "Raphael Neves", "POR", 2016, "LB", 83, 5, "Left", ["LB", "WB"]),
  player("por-2016-06", "William Soares", "POR", 2016, "CDM", 85, 14),
  player("por-2016-07", "Joao Faria", "POR", 2016, "CM", 86, 8),
  player("por-2016-08", "Bernardo Vale", "POR", 2016, "CAM", 88, 10, "Left", ["CAM", "RW"]),
  player("por-2016-09", "Nani Ferreira", "POR", 2016, "LW", 86, 17, "Right", ["LW", "RW"]),
  player("por-2016-10", "Cristiano Almeida", "POR", 2016, "RW", 93, 7, "Right", ["RW", "ST"], {
    starPower: 98,
  }),
  player("por-2016-11", "Eder Lopes", "POR", 2016, "ST", 84, 9),

  player("eng-1966-01", "Gordon Hart", "ENG", 1966, "GK", 86, 1),
  player("eng-1966-02", "Bobby Stone", "ENG", 1966, "CB", 86, 5),
  player("eng-1966-03", "Jack Charlton", "ENG", 1966, "CB", 85, 6),
  player("eng-1966-04", "George Cohen", "ENG", 1966, "RB", 84, 2),
  player("eng-1966-05", "Ray Wilson", "ENG", 1966, "LB", 84, 3, "Left"),
  player("eng-1966-06", "Nobby Clarke", "ENG", 1966, "CDM", 84, 4),
  player("eng-1966-07", "Alan Ballard", "ENG", 1966, "CM", 86, 7),
  player("eng-1966-08", "Bobby Ward", "ENG", 1966, "CAM", 90, 10, "Right", ["CAM", "CM"], {
    mentality: 91,
  }),
  player("eng-1966-09", "Martin Hunt", "ENG", 1966, "LW", 85, 11),
  player("eng-1966-10", "Geoff Harris", "ENG", 1966, "ST", 88, 9, "Right", ["ST", "CF"]),
  player("eng-1966-11", "Roger Peters", "ENG", 1966, "RW", 85, 8),

  player("ned-1974-01", "Jan Vries", "NED", 1974, "GK", 84, 1),
  player("ned-1974-02", "Ruud Koster", "NED", 1974, "CB", 85, 4),
  player("ned-1974-03", "Wim Dekker", "NED", 1974, "CB", 84, 3),
  player("ned-1974-04", "Arie Smit", "NED", 1974, "RB", 84, 2, "Right", ["RB", "WB"]),
  player("ned-1974-05", "Piet Vos", "NED", 1974, "LB", 83, 5, "Left", ["LB", "WB"]),
  player("ned-1974-06", "Johan Rensen", "NED", 1974, "CDM", 86, 6, "Right", ["CDM", "CM"]),
  player("ned-1974-07", "Rob Kappel", "NED", 1974, "CM", 87, 8),
  player("ned-1974-08", "Hendrik Maas", "NED", 1974, "CAM", 92, 14, "Both", ["CAM", "CF"], {
    starPower: 97,
  }),
  player("ned-1974-09", "Johnny Vermeer", "NED", 1974, "LW", 88, 11),
  player("ned-1974-10", "Rene Bakker", "NED", 1974, "RW", 87, 7),
  player("ned-1974-11", "Willem Jansen", "NED", 1974, "ST", 86, 9),

  player("ita-2006-01", "Gigi Ferraro", "ITA", 2006, "GK", 91, 1),
  player("ita-2006-02", "Fabio Conte", "ITA", 2006, "CB", 90, 5),
  player("ita-2006-03", "Marco Bellini", "ITA", 2006, "CB", 88, 6),
  player("ita-2006-04", "Gianluca Riva", "ITA", 2006, "RB", 85, 2),
  player("ita-2006-05", "Fabio Grosso", "ITA", 2006, "LB", 85, 3, "Left", ["LB", "WB"]),
  player("ita-2006-06", "Andrea Vitale", "ITA", 2006, "CDM", 88, 21, "Right", ["CDM", "CM"]),
  player("ita-2006-07", "Daniele Moretti", "ITA", 2006, "CM", 86, 8),
  player("ita-2006-08", "Francesco Totti", "ITA", 2006, "CAM", 89, 10, "Right", ["CAM", "CF"]),
  player("ita-2006-09", "Alessandro Deluca", "ITA", 2006, "LW", 87, 11, "Right", ["LW", "CF"]),
  player("ita-2006-10", "Mauro Campari", "ITA", 2006, "RW", 84, 7),
  player("ita-2006-11", "Luca Toniolo", "ITA", 2006, "ST", 87, 9),

  player("cro-2018-01", "Dominik Kovac", "CRO", 2018, "GK", 84, 1),
  player("cro-2018-02", "Dejan Baric", "CRO", 2018, "CB", 85, 6),
  player("cro-2018-03", "Vedran Simic", "CRO", 2018, "CB", 84, 21),
  player("cro-2018-04", "Sime Pavic", "CRO", 2018, "RB", 83, 2),
  player("cro-2018-05", "Ivan Strinic", "CRO", 2018, "LB", 82, 3, "Left"),
  player("cro-2018-06", "Marcelo Brodar", "CRO", 2018, "CDM", 86, 11, "Right", ["CDM", "CM"]),
  player("cro-2018-07", "Luka Marin", "CRO", 2018, "CM", 91, 10, "Right", ["CM", "CAM"], {
    technique: 93,
    starPower: 94,
  }),
  player("cro-2018-08", "Ivan Rakitic", "CRO", 2018, "CAM", 88, 7, "Right", ["CAM", "CM"]),
  player("cro-2018-09", "Ante Rebic", "CRO", 2018, "LW", 85, 18),
  player("cro-2018-10", "Ivan Peric", "CRO", 2018, "RW", 87, 4, "Both", ["RW", "LW"]),
  player("cro-2018-11", "Mario Mandaric", "CRO", 2018, "ST", 86, 17),

  player("uru-1950-01", "Roque Castillo", "URU", 1950, "GK", 84, 1),
  player("uru-1950-02", "Obdulio Perez", "URU", 1950, "CB", 86, 5),
  player("uru-1950-03", "Matias Andrade", "URU", 1950, "CB", 84, 4),
  player("uru-1950-04", "Jose Tejera", "URU", 1950, "RB", 82, 2),
  player("uru-1950-05", "Eusebio Martinez", "URU", 1950, "LB", 82, 3, "Left"),
  player("uru-1950-06", "Victor Varela", "URU", 1950, "CDM", 87, 6, "Right", ["CDM", "CM"], {
    mentality: 90,
  }),
  player("uru-1950-07", "Julio Schiaffo", "URU", 1950, "CM", 86, 8),
  player("uru-1950-08", "Ruben Moran", "URU", 1950, "CAM", 87, 10),
  player("uru-1950-09", "Alcides Ghiggia", "URU", 1950, "RW", 88, 7, "Right", ["RW", "LW"]),
  player("uru-1950-10", "Oscar Miguez", "URU", 1950, "ST", 88, 9),
  player("uru-1950-11", "Juan Hohberg", "URU", 1950, "LW", 85, 11),

  player("jpn-2022-01", "Shu Morita", "JPN", 2022, "GK", 82, 1),
  player("jpn-2022-02", "Ko Tanaka", "JPN", 2022, "CB", 81, 4),
  player("jpn-2022-03", "Daichi Hayashi", "JPN", 2022, "CB", 82, 22),
  player("jpn-2022-04", "Hiro Sato", "JPN", 2022, "RB", 82, 2, "Right", ["RB", "WB"]),
  player("jpn-2022-05", "Yuto Kagawa", "JPN", 2022, "LB", 81, 5, "Left", ["LB", "WB"]),
  player("jpn-2022-06", "Ao Endo", "JPN", 2022, "CDM", 83, 6, "Right", ["CDM", "CM"]),
  player("jpn-2022-07", "Riku Nakamura", "JPN", 2022, "CM", 84, 8),
  player("jpn-2022-08", "Takumi Ito", "JPN", 2022, "CAM", 85, 10, "Left", ["CAM", "RW"]),
  player("jpn-2022-09", "Kaoru Fujimoto", "JPN", 2022, "LW", 86, 11),
  player("jpn-2022-10", "Jun Asano", "JPN", 2022, "RW", 84, 14, "Left", ["RW", "LW"]),
  player("jpn-2022-11", "Daizen Maeda", "JPN", 2022, "ST", 83, 9),
];

export const squads: TournamentSquad[] = countries.map((country) => {
  const squadPlayers = players.filter((item) => item.countryCode === country.code);
  const year = squadPlayers[0]?.year ?? 2026;

  return {
    id: `${country.code.toLowerCase()}-${year}`,
    countryId: country.id,
    countryCode: country.code,
    year,
    displayName: `${country.name} ${year}`,
    strengthTier: Math.round(
      squadPlayers.reduce((total, item) => total + item.rating, 0) /
        Math.max(squadPlayers.length, 1) -
        70,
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
