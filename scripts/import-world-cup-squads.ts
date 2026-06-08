import { writeFileSync } from "node:fs";
import * as cheerio from "cheerio";

type CheerioNode = NonNullable<Parameters<cheerio.CheerioAPI>[0]>;

const years = [
  1930, 1934, 1938, 1950, 1954, 1958, 1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998,
  2002, 2006, 2010, 2014, 2018, 2022, 2026,
];

const codeOverrides: Record<string, string> = {
  Algeria: "ALG",
  Angola: "ANG",
  Argentina: "ARG",
  Australia: "AUS",
  Austria: "AUT",
  Belgium: "BEL",
  Bolivia: "BOL",
  "Bosnia and Herzegovina": "BIH",
  Brazil: "BRA",
  Bulgaria: "BUL",
  Cameroon: "CMR",
  Canada: "CAN",
  "Cape Verde": "CPV",
  Chile: "CHI",
  China: "CHN",
  Colombia: "COL",
  "Costa Rica": "CRC",
  Croatia: "CRO",
  Cuba: "CUB",
  Curaçao: "CUW",
  "China PR": "CHN",
  "Czech Republic": "CZE",
  Czechoslovakia: "TCH",
  Denmark: "DEN",
  "DR Congo": "COD",
  "Dutch East Indies": "DEI",
  Ecuador: "ECU",
  Egypt: "EGY",
  "East Germany": "GDR",
  "El Salvador": "SLV",
  England: "ENG",
  France: "FRA",
  "FR Yugoslavia": "FRY",
  Germany: "GER",
  Ghana: "GHA",
  Greece: "GRE",
  Haiti: "HAI",
  Honduras: "HON",
  Hungary: "HUN",
  Iceland: "ISL",
  Iran: "IRN",
  Iraq: "IRQ",
  Israel: "ISR",
  Italy: "ITA",
  "Ivory Coast": "CIV",
  Jamaica: "JAM",
  Japan: "JPN",
  Jordan: "JOR",
  Kuwait: "KUW",
  Mexico: "MEX",
  Morocco: "MAR",
  Netherlands: "NED",
  "New Zealand": "NZL",
  Nigeria: "NGA",
  "North Korea": "PRK",
  "Northern Ireland": "NIR",
  Norway: "NOR",
  Panama: "PAN",
  Paraguay: "PAR",
  Peru: "PER",
  Poland: "POL",
  Portugal: "POR",
  Qatar: "QAT",
  Romania: "ROU",
  "Republic of Ireland": "IRL",
  Russia: "RUS",
  "Saudi Arabia": "KSA",
  Scotland: "SCO",
  Senegal: "SEN",
  Serbia: "SRB",
  "Serbia and Montenegro": "SCG",
  Slovakia: "SVK",
  Slovenia: "SVN",
  "South Africa": "RSA",
  "South Korea": "KOR",
  "Soviet Union": "URS",
  Spain: "ESP",
  Sweden: "SWE",
  Switzerland: "SUI",
  Togo: "TOG",
  "Trinidad and Tobago": "TRI",
  Tunisia: "TUN",
  Turkey: "TUR",
  Ukraine: "UKR",
  "United Arab Emirates": "UAE",
  "United States": "USA",
  Uruguay: "URU",
  Uzbekistan: "UZB",
  Wales: "WAL",
  "West Germany": "FRG",
  Yugoslavia: "YUG",
  Zaire: "ZAI",
};

type BroadRole = "GK" | "DF" | "MF" | "FW";

interface ImportedPlayer {
  shirtNumber: number;
  name: string;
  role: BroadRole;
}

interface ImportedSquad {
  countryName: string;
  countryCode: string;
  year: number;
  roster: ImportedPlayer[];
}

function cleanText(value: string) {
  return value
    .replace(/\[[^\]]*]/g, "")
    .replace(/\(captain\)/gi, "")
    .replace(/\(c\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function codeForCountry(countryName: string) {
  const override = codeOverrides[countryName];

  if (override) {
    return override;
  }

  return countryName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function parseRole(value: string): BroadRole | undefined {
  const match = value.match(/\b(GK|DF|MF|FW)\b|(?:^|\d)(GK|DF|MF|FW)$/);
  const role = match?.[1] ?? match?.[2];
  return role === "GK" || role === "DF" || role === "MF" || role === "FW" ? role : undefined;
}

function parseShirtNumber(value: string, fallback: number) {
  const match = value.match(/\d+/);
  return match ? Number(match[0]) : fallback;
}

function tableHeaders($: cheerio.CheerioAPI, table: CheerioNode) {
  return $(table)
    .find("tr")
    .first()
    .find("th,td")
    .map((_, cell) => cleanText($(cell).text()).replace(/\.$/, ""))
    .get();
}

function countryHeading($: cheerio.CheerioAPI, table: CheerioNode) {
  const heading = $(table)
    .prevAll("div.mw-heading")
    .filter((_, element) => {
      const text = cleanText($(element).text().replace(/\[edit]/g, ""));
      return Boolean(text) && !/^Group\b/i.test(text) && !/^(Notes|References|External links|See also)$/i.test(text);
    })
    .first();

  return cleanText(heading.text().replace(/\[edit]/g, ""));
}

function playerNameFromCell($: cheerio.CheerioAPI, cell: CheerioNode) {
  const linkedName = $(cell).find("a").first().text();
  return cleanText(linkedName || $(cell).text());
}

function parseTable($: cheerio.CheerioAPI, table: CheerioNode, year: number): ImportedSquad | undefined {
  const headers = tableHeaders($, table);
  const normalizedHeaders = headers.map((header) => header.toLowerCase());
  const playerIndex = normalizedHeaders.findIndex((header) => header === "player");
  const posIndex = normalizedHeaders.findIndex((header) => header === "pos" || header === "position");
  const noIndex = normalizedHeaders.findIndex((header) => header === "no" || header.startsWith("no."));

  if (playerIndex === -1 || posIndex === -1) {
    return undefined;
  }

  const countryName = countryHeading($, table);

  if (!countryName) {
    return undefined;
  }

  const roster: ImportedPlayer[] = [];

  $(table)
    .find("tr")
    .slice(1)
    .each((rowIndex, row) => {
      const cells = $(row).find("td,th").toArray();

      if (cells.length <= Math.max(playerIndex, posIndex)) {
        return;
      }

      const name = playerNameFromCell($, cells[playerIndex]);
      const roleText = cleanText($(cells[posIndex]).text());
      const role = parseRole(roleText);

      if (!name || !role) {
        return;
      }

      const shirtNumber = parseShirtNumber(
        noIndex >= 0 ? cleanText($(cells[noIndex]).text()) : roleText,
        roster.length + 1,
      );

      roster.push({ shirtNumber, name, role });
    });

  if (roster.length < 11) {
    return undefined;
  }

  return {
    countryName,
    countryCode: codeForCountry(countryName),
    year,
    roster,
  };
}

async function importYear(year: number) {
  const response = await fetch(`https://en.wikipedia.org/wiki/${year}_FIFA_World_Cup_squads`, {
    headers: {
      "user-agent": "WorldXIClashDataImporter/1.0 (educational project)",
    },
  });

  if (!response.ok) {
    throw new Error(`Could not fetch ${year}: ${response.status}`);
  }

  const $ = cheerio.load(await response.text());
  const squads: ImportedSquad[] = [];

  $("table.wikitable").each((_, table) => {
    const squad = parseTable($, table, year);

    if (squad) {
      squads.push(squad);
    }
  });

  return squads;
}

function serializeSquads(squads: ImportedSquad[]) {
  const payload = JSON.stringify(squads, null, 2);

  return `// Generated by scripts/import-world-cup-squads.ts from public Wikipedia squad tables.\n` +
    `// Do not edit by hand; rerun pnpm data:import-world-cups.\n\n` +
    `export type GeneratedBroadRole = "GK" | "DF" | "MF" | "FW";\n\n` +
    `export interface GeneratedRosterEntry {\n` +
    `  shirtNumber: number;\n` +
    `  name: string;\n` +
    `  role: GeneratedBroadRole;\n` +
    `}\n\n` +
    `export interface GeneratedSquadDefinition {\n` +
    `  countryName: string;\n` +
    `  countryCode: string;\n` +
    `  year: number;\n` +
    `  roster: GeneratedRosterEntry[];\n` +
    `}\n\n` +
    `export const generatedSquadDefinitions = ${payload} satisfies GeneratedSquadDefinition[];\n`;
}

async function main() {
  const imported = (await Promise.all(years.map(importYear))).flat();
  imported.sort((left, right) => left.year - right.year || left.countryName.localeCompare(right.countryName));

  writeFileSync("lib/data/world-cup-rosters.generated.ts", serializeSquads(imported));
  console.log(
    `Imported ${imported.length} squads and ${imported.reduce((sum, squad) => sum + squad.roster.length, 0)} players.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
