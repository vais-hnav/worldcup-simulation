import { createRequire } from "node:module";
import { countries, players, squads } from "../lib/data/demo-data";

type PrismaClientShape = {
  country: {
    upsert: (args: unknown) => Promise<unknown>;
  };
  tournamentSquad: {
    upsert: (args: unknown) => Promise<unknown>;
  };
  player: {
    upsert: (args: unknown) => Promise<unknown>;
  };
  $disconnect: () => Promise<void>;
};

const require = createRequire(import.meta.url);
const { PrismaClient } = require("@prisma/client") as {
  PrismaClient: new () => PrismaClientShape;
};

const prisma = new PrismaClient();

async function main() {
  for (const country of countries) {
    await prisma.country.upsert({
      where: { id: country.id },
      update: country,
      create: country,
    });
  }

  for (const squad of squads) {
    await prisma.tournamentSquad.upsert({
      where: { id: squad.id },
      update: {
        countryId: squad.countryId,
        year: squad.year,
        displayName: squad.displayName,
        strengthTier: squad.strengthTier,
      },
      create: {
        id: squad.id,
        countryId: squad.countryId,
        year: squad.year,
        displayName: squad.displayName,
        strengthTier: squad.strengthTier,
      },
    });
  }

  for (const player of players) {
    const squad = squads.find(
      (item) => item.countryCode === player.countryCode && item.year === player.year,
    );

    if (!squad) {
      throw new Error(`No squad found for ${player.name}.`);
    }

    await prisma.player.upsert({
      where: { id: player.id },
      update: {
        ...player,
        squadId: squad.id,
      },
      create: {
        ...player,
        squadId: squad.id,
      },
    });
  }

  console.log(`Seeded ${countries.length} countries, ${squads.length} squads, ${players.length} players.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
