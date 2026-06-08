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

type RosterEntry = readonly [
  shirtNumber: number,
  name: string,
  preferredPosition: Position,
  rating?: number,
  positions?: readonly Position[],
  foot?: Player["foot"],
];

interface SquadDefinition {
  countryCode: CountryCode;
  year: number;
  ratingBase: number;
  roster: readonly RosterEntry[];
}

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

const squadDefinitions: SquadDefinition[] = [
  {
    countryCode: "BRA",
    year: 2002,
    ratingBase: 84,
    roster: [
      [1, "Marcos", "GK", 87],
      [2, "Cafu", "RB", 90, ["RB", "WB"]],
      [3, "Lucio", "CB", 88],
      [4, "Roque Junior", "CB", 84],
      [5, "Edmilson", "CB", 86, ["CB", "CDM"]],
      [6, "Roberto Carlos", "LB", 91, ["LB", "WB"], "Left"],
      [7, "Ricardinho", "CM", 82, ["CM", "CAM"]],
      [8, "Gilberto Silva", "CDM", 86, ["CDM", "CM", "CB"]],
      [9, "Ronaldo", "ST", 95, ["ST", "CF"]],
      [10, "Rivaldo", "CF", 92, ["CF", "CAM", "LW"], "Left"],
      [11, "Ronaldinho", "CAM", 93, ["CAM", "LW", "RW", "CF"]],
      [12, "Dida", "GK", 84],
      [13, "Belletti", "RB", 81, ["RB", "WB"]],
      [14, "Anderson Polga", "CB", 80],
      [15, "Kleberson", "CM", 83, ["CM", "CDM"]],
      [16, "Junior", "LB", 82, ["LB", "WB", "LW"], "Left"],
      [17, "Denilson", "LW", 84, ["LW", "RW"]],
      [18, "Vampeta", "CM", 80, ["CM", "CDM"]],
      [19, "Juninho Paulista", "CAM", 83, ["CAM", "CM"]],
      [20, "Edilson", "CF", 81, ["CF", "RW"]],
      [21, "Luizao", "ST", 80],
      [22, "Rogerio Ceni", "GK", 82],
      [23, "Kaka", "CAM", 88, ["CAM", "CM", "RW", "CF"]],
    ],
  },
  {
    countryCode: "ARG",
    year: 2022,
    ratingBase: 83,
    roster: [
      [1, "Franco Armani", "GK", 80],
      [2, "Juan Foyth", "RB", 80, ["RB", "CB"]],
      [3, "Nicolas Tagliafico", "LB", 83, ["LB", "WB"], "Left"],
      [4, "Gonzalo Montiel", "RB", 82],
      [5, "Leandro Paredes", "CDM", 84, ["CDM", "CM"]],
      [6, "German Pezzella", "CB", 82],
      [7, "Rodrigo De Paul", "CM", 86, ["CM", "CDM", "RW"]],
      [8, "Marcos Acuna", "LB", 84, ["LB", "WB", "LW"], "Left"],
      [9, "Julian Alvarez", "ST", 87, ["ST", "CF", "LW"]],
      [10, "Lionel Messi", "CF", 96, ["CF", "RW", "CAM", "ST"], "Left"],
      [11, "Angel Di Maria", "RW", 90, ["RW", "LW", "CAM", "CM"], "Left"],
      [12, "Geronimo Rulli", "GK", 81],
      [13, "Cristian Romero", "CB", 86],
      [14, "Exequiel Palacios", "CM", 82],
      [15, "Angel Correa", "RW", 83, ["RW", "CF", "ST"]],
      [16, "Thiago Almada", "CAM", 81, ["CAM", "LW"]],
      [17, "Alejandro Gomez", "CAM", 82, ["CAM", "LW"]],
      [18, "Guido Rodriguez", "CDM", 82],
      [19, "Nicolas Otamendi", "CB", 86],
      [20, "Alexis Mac Allister", "CM", 86, ["CM", "CAM", "CDM"]],
      [21, "Paulo Dybala", "CF", 85, ["CF", "CAM", "RW"], "Left"],
      [22, "Lautaro Martinez", "ST", 88, ["ST", "CF"]],
      [23, "Emiliano Martinez", "GK", 89],
      [24, "Enzo Fernandez", "CM", 86, ["CM", "CDM", "CAM"]],
      [25, "Lisandro Martinez", "CB", 84, ["CB", "LB"], "Left"],
      [26, "Nahuel Molina", "RB", 84, ["RB", "WB"]],
    ],
  },
  {
    countryCode: "FRA",
    year: 2018,
    ratingBase: 84,
    roster: [
      [1, "Hugo Lloris", "GK", 88],
      [2, "Benjamin Pavard", "RB", 84, ["RB", "CB"]],
      [3, "Presnel Kimpembe", "CB", 82],
      [4, "Raphael Varane", "CB", 89],
      [5, "Samuel Umtiti", "CB", 87],
      [6, "Paul Pogba", "CM", 89, ["CM", "CAM", "CDM"]],
      [7, "Antoine Griezmann", "CF", 91, ["CF", "CAM", "ST", "RW"], "Left"],
      [8, "Thomas Lemar", "LW", 83, ["LW", "CAM"], "Left"],
      [9, "Olivier Giroud", "ST", 86, ["ST", "CF"]],
      [10, "Kylian Mbappe", "RW", 93, ["RW", "ST", "LW", "CF"]],
      [11, "Ousmane Dembele", "RW", 84, ["RW", "LW"], "Both"],
      [12, "Corentin Tolisso", "CM", 83, ["CM", "CDM"]],
      [13, "N'Golo Kante", "CDM", 90, ["CDM", "CM"]],
      [14, "Blaise Matuidi", "CM", 84, ["CM", "CDM", "LW", "LB"], "Left"],
      [15, "Steven Nzonzi", "CDM", 82],
      [16, "Steve Mandanda", "GK", 82],
      [17, "Adil Rami", "CB", 80],
      [18, "Nabil Fekir", "CAM", 84, ["CAM", "CF"], "Left"],
      [19, "Djibril Sidibe", "RB", 81],
      [20, "Florian Thauvin", "RW", 82, ["RW", "LW"], "Left"],
      [21, "Lucas Hernandez", "LB", 84, ["LB", "CB", "WB"], "Left"],
      [22, "Benjamin Mendy", "LB", 81, ["LB", "WB"], "Left"],
      [23, "Alphonse Areola", "GK", 80],
    ],
  },
  {
    countryCode: "GER",
    year: 2014,
    ratingBase: 84,
    roster: [
      [1, "Manuel Neuer", "GK", 92],
      [2, "Kevin Grosskreutz", "RB", 81, ["RB", "WB", "CM"]],
      [3, "Matthias Ginter", "CB", 80, ["CB", "RB"]],
      [4, "Benedikt Howedes", "LB", 84, ["LB", "CB", "RB"]],
      [5, "Mats Hummels", "CB", 88],
      [6, "Sami Khedira", "CM", 86, ["CM", "CDM"]],
      [7, "Bastian Schweinsteiger", "CM", 90, ["CM", "CDM"]],
      [8, "Mesut Ozil", "CAM", 90, ["CAM", "RW", "LW"], "Left"],
      [9, "Andre Schurrle", "LW", 86, ["LW", "RW", "ST"]],
      [10, "Lukas Podolski", "LW", 84, ["LW", "ST"], "Left"],
      [11, "Miroslav Klose", "ST", 88],
      [12, "Ron-Robert Zieler", "GK", 78],
      [13, "Thomas Muller", "RW", 90, ["RW", "CF", "ST", "CAM"]],
      [14, "Julian Draxler", "LW", 82, ["LW", "CAM"]],
      [15, "Erik Durm", "LB", 79, ["LB", "RB"]],
      [16, "Philipp Lahm", "RB", 91, ["RB", "LB", "CDM", "CM"]],
      [17, "Per Mertesacker", "CB", 84],
      [18, "Toni Kroos", "CM", 91, ["CM", "CDM", "CAM"]],
      [19, "Mario Gotze", "CAM", 87, ["CAM", "CF", "RW", "LW"]],
      [20, "Jerome Boateng", "CB", 86, ["CB", "RB"]],
      [21, "Shkodran Mustafi", "CB", 80, ["CB", "RB"]],
      [22, "Roman Weidenfeller", "GK", 82],
      [23, "Christoph Kramer", "CDM", 80, ["CDM", "CM"]],
    ],
  },
  {
    countryCode: "ESP",
    year: 2010,
    ratingBase: 85,
    roster: [
      [1, "Iker Casillas", "GK", 91],
      [2, "Raul Albiol", "CB", 82],
      [3, "Gerard Pique", "CB", 89],
      [4, "Carlos Marchena", "CB", 82, ["CB", "CDM"]],
      [5, "Carles Puyol", "CB", 90, ["CB", "RB"]],
      [6, "Andres Iniesta", "CM", 94, ["CM", "CAM", "LW"]],
      [7, "David Villa", "ST", 91, ["ST", "LW", "CF"], "Right"],
      [8, "Xavi", "CM", 93, ["CM", "CDM", "CAM"]],
      [9, "Fernando Torres", "ST", 88],
      [10, "Cesc Fabregas", "CAM", 88, ["CAM", "CM", "CF"]],
      [11, "Joan Capdevila", "LB", 84, ["LB", "WB"], "Left"],
      [12, "Victor Valdes", "GK", 84],
      [13, "Juan Mata", "LW", 84, ["LW", "CAM"], "Left"],
      [14, "Xabi Alonso", "CDM", 90, ["CDM", "CM"]],
      [15, "Sergio Ramos", "RB", 90, ["RB", "CB"]],
      [16, "Sergio Busquets", "CDM", 89, ["CDM", "CM", "CB"]],
      [17, "Alvaro Arbeloa", "RB", 82, ["RB", "LB"]],
      [18, "Pedro", "RW", 84, ["RW", "LW", "ST"]],
      [19, "Fernando Llorente", "ST", 83],
      [20, "Javi Martinez", "CDM", 82, ["CDM", "CB"]],
      [21, "David Silva", "CAM", 87, ["CAM", "LW", "RW"], "Left"],
      [22, "Jesus Navas", "RW", 83],
      [23, "Pepe Reina", "GK", 84],
    ],
  },
  {
    countryCode: "POR",
    year: 2006,
    ratingBase: 82,
    roster: [
      [1, "Ricardo", "GK", 84],
      [2, "Paulo Ferreira", "RB", 84, ["RB", "LB"]],
      [3, "Caneira", "CB", 79, ["CB", "LB"]],
      [4, "Ricardo Costa", "CB", 78],
      [5, "Fernando Meira", "CB", 82],
      [6, "Costinha", "CDM", 83],
      [7, "Luis Figo", "RW", 91, ["RW", "LW", "CAM"]],
      [8, "Petit", "CDM", 83, ["CDM", "CM"]],
      [9, "Pauleta", "ST", 86],
      [10, "Hugo Viana", "CM", 80, ["CM", "CAM"], "Left"],
      [11, "Simao", "LW", 85, ["LW", "RW"]],
      [12, "Quim", "GK", 79],
      [13, "Miguel", "RB", 84, ["RB", "WB"]],
      [14, "Nuno Valente", "LB", 82, ["LB", "WB"], "Left"],
      [15, "Boa Morte", "LW", 79, ["LW", "ST"], "Left"],
      [16, "Ricardo Carvalho", "CB", 89],
      [17, "Cristiano Ronaldo", "LW", 93, ["LW", "RW", "ST", "CF"]],
      [18, "Maniche", "CM", 86, ["CM", "CDM", "CAM"]],
      [19, "Tiago", "CM", 82, ["CM", "CDM"]],
      [20, "Deco", "CAM", 90, ["CAM", "CM", "RW"]],
      [21, "Nuno Gomes", "ST", 83, ["ST", "CF"]],
      [22, "Paulo Santos", "GK", 77],
      [23, "Helder Postiga", "ST", 82],
    ],
  },
  {
    countryCode: "ENG",
    year: 2018,
    ratingBase: 81,
    roster: [
      [1, "Jordan Pickford", "GK", 84],
      [2, "Kyle Walker", "RB", 86, ["RB", "CB", "WB"]],
      [3, "Danny Rose", "LB", 81, ["LB", "WB"], "Left"],
      [4, "Eric Dier", "CDM", 82, ["CDM", "CB", "CM"]],
      [5, "John Stones", "CB", 85],
      [6, "Harry Maguire", "CB", 84],
      [7, "Jesse Lingard", "CAM", 82, ["CAM", "CM", "RW", "LW"]],
      [8, "Jordan Henderson", "CM", 84, ["CM", "CDM"]],
      [9, "Harry Kane", "ST", 90],
      [10, "Raheem Sterling", "LW", 87, ["LW", "RW", "CF", "ST"]],
      [11, "Jamie Vardy", "ST", 84],
      [12, "Kieran Trippier", "RB", 84, ["RB", "LB", "WB"]],
      [13, "Jack Butland", "GK", 80],
      [14, "Danny Welbeck", "LW", 80, ["LW", "ST"]],
      [15, "Gary Cahill", "CB", 81],
      [16, "Phil Jones", "CB", 80, ["CB", "RB"]],
      [17, "Fabian Delph", "CM", 80, ["CM", "LB"]],
      [18, "Ashley Young", "LB", 81, ["LB", "RB", "WB", "LW"]],
      [19, "Marcus Rashford", "LW", 84, ["LW", "ST", "RW"]],
      [20, "Dele Alli", "CAM", 85, ["CAM", "CM", "CF"]],
      [21, "Ruben Loftus-Cheek", "CM", 80, ["CM", "CAM"]],
      [22, "Trent Alexander-Arnold", "RB", 82, ["RB", "WB", "CM"]],
      [23, "Nick Pope", "GK", 78],
    ],
  },
  {
    countryCode: "NED",
    year: 2010,
    ratingBase: 82,
    roster: [
      [1, "Maarten Stekelenburg", "GK", 84],
      [2, "Gregory van der Wiel", "RB", 82, ["RB", "WB"]],
      [3, "John Heitinga", "CB", 84, ["CB", "CDM"]],
      [4, "Joris Mathijsen", "CB", 83],
      [5, "Giovanni van Bronckhorst", "LB", 84, ["LB", "CM", "CDM", "WB"], "Left"],
      [6, "Mark van Bommel", "CDM", 86, ["CDM", "CM"]],
      [7, "Dirk Kuyt", "RW", 85, ["RW", "LW", "ST"]],
      [8, "Nigel de Jong", "CDM", 85],
      [9, "Robin van Persie", "ST", 90, ["ST", "CF"], "Left"],
      [10, "Wesley Sneijder", "CAM", 91, ["CAM", "CM", "LW"]],
      [11, "Arjen Robben", "RW", 92, ["RW", "LW"], "Left"],
      [12, "Khalid Boulahrouz", "CB", 80, ["CB", "RB"]],
      [13, "Andre Ooijer", "CB", 80, ["CB", "RB"]],
      [14, "Demy de Zeeuw", "CM", 81, ["CM", "CDM"]],
      [15, "Edson Braafheid", "LB", 78, ["LB", "CB"], "Left"],
      [16, "Michel Vorm", "GK", 79],
      [17, "Eljero Elia", "LW", 81, ["LW", "RW"]],
      [18, "Stijn Schaars", "CM", 80, ["CM", "CDM"]],
      [19, "Ryan Babel", "LW", 80, ["LW", "ST"]],
      [20, "Ibrahim Afellay", "CAM", 82, ["CAM", "RW", "LW"]],
      [21, "Klaas-Jan Huntelaar", "ST", 84],
      [22, "Sander Boschker", "GK", 76],
      [23, "Rafael van der Vaart", "CAM", 88, ["CAM", "CM", "LW"], "Left"],
    ],
  },
  {
    countryCode: "ITA",
    year: 2006,
    ratingBase: 83,
    roster: [
      [1, "Gianluigi Buffon", "GK", 92],
      [2, "Cristian Zaccardo", "RB", 82, ["RB", "CB"]],
      [3, "Fabio Grosso", "LB", 85, ["LB", "WB"], "Left"],
      [4, "Daniele De Rossi", "CDM", 86, ["CDM", "CM", "CB"]],
      [5, "Fabio Cannavaro", "CB", 92],
      [6, "Andrea Barzagli", "CB", 83],
      [7, "Alessandro Del Piero", "CF", 88, ["CF", "LW", "CAM", "ST"]],
      [8, "Gennaro Gattuso", "CDM", 87, ["CDM", "CM"]],
      [9, "Luca Toni", "ST", 87],
      [10, "Francesco Totti", "CAM", 90, ["CAM", "CF", "ST", "CM"]],
      [11, "Alberto Gilardino", "ST", 84],
      [12, "Angelo Peruzzi", "GK", 83],
      [13, "Alessandro Nesta", "CB", 89],
      [14, "Marco Amelia", "GK", 80],
      [15, "Vincenzo Iaquinta", "ST", 82, ["ST", "RW", "LW"]],
      [16, "Mauro Camoranesi", "RW", 84, ["RW", "CM"]],
      [17, "Simone Barone", "CM", 80],
      [18, "Filippo Inzaghi", "ST", 84],
      [19, "Gianluca Zambrotta", "RB", 88, ["RB", "LB", "WB", "CM"]],
      [20, "Simone Perrotta", "CM", 82, ["CM", "CAM"]],
      [21, "Andrea Pirlo", "CM", 91, ["CM", "CDM", "CAM"]],
      [22, "Massimo Oddo", "RB", 81],
      [23, "Marco Materazzi", "CB", 86],
    ],
  },
  {
    countryCode: "CRO",
    year: 2018,
    ratingBase: 82,
    roster: [
      [1, "Dominik Livakovic", "GK", 80],
      [2, "Sime Vrsaljko", "RB", 83, ["RB", "WB", "RW"]],
      [3, "Ivan Strinic", "LB", 81, ["LB", "WB"], "Left"],
      [4, "Ivan Perisic", "LW", 88, ["LW", "RW", "ST", "WB"], "Both"],
      [5, "Vedran Corluka", "CB", 80],
      [6, "Dejan Lovren", "CB", 84],
      [7, "Ivan Rakitic", "CM", 89, ["CM", "CAM", "CDM"]],
      [8, "Mateo Kovacic", "CM", 86, ["CM", "CAM"]],
      [9, "Andrej Kramaric", "CF", 84, ["CF", "ST", "CAM", "RW"]],
      [10, "Luka Modric", "CM", 93, ["CM", "CAM", "CDM"]],
      [11, "Marcelo Brozovic", "CDM", 87, ["CDM", "CM"]],
      [12, "Lovre Kalinic", "GK", 79],
      [13, "Tin Jedvaj", "CB", 79, ["CB", "RB"]],
      [14, "Filip Bradaric", "CM", 78, ["CM", "CDM"]],
      [15, "Duje Caleta-Car", "CB", 78],
      [16, "Nikola Kalinic", "ST", 81],
      [17, "Mario Mandzukic", "ST", 87, ["ST", "LW", "RW"]],
      [18, "Ante Rebic", "RW", 84, ["RW", "LW", "ST", "CF"]],
      [19, "Milan Badelj", "CDM", 80, ["CDM", "CM"]],
      [20, "Marko Pjaca", "LW", 79, ["LW", "RW"]],
      [21, "Domagoj Vida", "CB", 84, ["CB", "RB", "LB"]],
      [22, "Josip Pivaric", "LB", 79, ["LB", "WB"], "Left"],
      [23, "Danijel Subasic", "GK", 84],
    ],
  },
  {
    countryCode: "URU",
    year: 2010,
    ratingBase: 81,
    roster: [
      [1, "Fernando Muslera", "GK", 84],
      [2, "Diego Lugano", "CB", 85],
      [3, "Diego Godin", "CB", 86],
      [4, "Jorge Fucile", "RB", 82, ["RB", "LB"]],
      [5, "Walter Gargano", "CM", 82, ["CM", "CDM"]],
      [6, "Mauricio Victorino", "CB", 80],
      [7, "Edinson Cavani", "ST", 86, ["ST", "RW", "LW"]],
      [8, "Sebastian Eguren", "CDM", 79, ["CDM", "CM"]],
      [9, "Luis Suarez", "ST", 90, ["ST", "CF", "RW"]],
      [10, "Diego Forlan", "CF", 91, ["CF", "ST", "CAM", "LW"]],
      [11, "Alvaro Pereira", "LB", 83, ["LB", "WB", "CM"], "Left"],
      [12, "Juan Castillo", "GK", 78],
      [13, "Sebastian Abreu", "ST", 80],
      [14, "Nicolas Lodeiro", "CAM", 80, ["CAM", "CM", "RW"], "Left"],
      [15, "Diego Perez", "CDM", 82, ["CDM", "CM"]],
      [16, "Maximiliano Pereira", "RB", 83, ["RB", "WB"]],
      [17, "Egidio Arevalo Rios", "CDM", 82, ["CDM", "CM"]],
      [18, "Ignacio Gonzalez", "CM", 78, ["CM", "CAM"]],
      [19, "Andres Scotti", "CB", 78, ["CB", "RB"]],
      [20, "Alvaro Fernandez", "CM", 79, ["CM", "LW"]],
      [21, "Sebastian Fernandez", "CF", 78, ["CF", "ST"]],
      [22, "Martin Caceres", "CB", 83, ["CB", "LB", "RB", "WB"]],
      [23, "Martin Silva", "GK", 77],
    ],
  },
  {
    countryCode: "JPN",
    year: 2022,
    ratingBase: 79,
    roster: [
      [1, "Eiji Kawashima", "GK", 78],
      [2, "Miki Yamane", "RB", 77, ["RB", "WB"]],
      [3, "Shogo Taniguchi", "CB", 78],
      [4, "Ko Itakura", "CB", 82, ["CB", "CDM"]],
      [5, "Yuto Nagatomo", "LB", 80, ["LB", "WB"]],
      [6, "Wataru Endo", "CDM", 84, ["CDM", "CM", "CB"]],
      [7, "Gaku Shibasaki", "CM", 78, ["CM", "CDM"]],
      [8, "Ritsu Doan", "RW", 84, ["RW", "CAM"], "Left"],
      [9, "Kaoru Mitoma", "LW", 85, ["LW", "WB", "RW"]],
      [10, "Takumi Minamino", "CAM", 84, ["CAM", "LW", "CF", "ST"]],
      [11, "Takefusa Kubo", "RW", 84, ["RW", "CAM", "LW"], "Left"],
      [12, "Shuichi Gonda", "GK", 80],
      [13, "Hidemasa Morita", "CM", 81, ["CM", "CDM"]],
      [14, "Junya Ito", "RW", 84, ["RW", "WB", "LW"]],
      [15, "Daichi Kamada", "CAM", 85, ["CAM", "CM", "CF"]],
      [16, "Takehiro Tomiyasu", "CB", 85, ["CB", "RB", "LB"]],
      [17, "Ao Tanaka", "CM", 81, ["CM", "CDM"]],
      [18, "Takuma Asano", "ST", 80, ["ST", "RW"]],
      [19, "Hiroki Sakai", "RB", 80],
      [20, "Shuto Machino", "ST", 76],
      [21, "Ayase Ueda", "ST", 78],
      [22, "Maya Yoshida", "CB", 83],
      [23, "Daniel Schmidt", "GK", 79],
      [24, "Yuki Soma", "LW", 77, ["LW", "WB"]],
      [25, "Daizen Maeda", "ST", 81, ["ST", "LW", "RW"]],
      [26, "Hiroki Ito", "LB", 80, ["LB", "CB"], "Left"],
    ],
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function computedRating(
  squad: SquadDefinition,
  shirtNumber: number,
  preferredPosition: Position,
  explicitRating?: number,
) {
  if (explicitRating) {
    return explicitRating;
  }

  const shirtModifier = shirtNumber <= 11 ? 1 : shirtNumber <= 18 ? -1 : -3;
  return clamp(squad.ratingBase + positionRatingOffsets[preferredPosition] + shirtModifier, 72, 90);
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

function playerFromRoster(squad: SquadDefinition, entry: RosterEntry): Player {
  const [shirtNumber, name, preferredPosition, explicitRating, positions = [preferredPosition], foot = "Right"] = entry;
  const rating = computedRating(squad, shirtNumber, preferredPosition, explicitRating);

  return {
    id: `${squad.countryCode.toLowerCase()}-${squad.year}-${String(shirtNumber).padStart(2, "0")}`,
    name,
    countryCode: squad.countryCode,
    year: squad.year,
    positions: [...positions],
    preferredPosition,
    rating,
    ...positionDefaults[preferredPosition],
    ...scaledMetrics(preferredPosition, rating),
    foot,
    shirtNumber,
  };
}

export const players: Player[] = squadDefinitions.flatMap((squad) =>
  squad.roster.map((entry) => playerFromRoster(squad, entry)),
);

export const squads: TournamentSquad[] = squadDefinitions.map((definition) => {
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
