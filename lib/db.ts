type PrismaClientInstance = {
  $disconnect: () => Promise<void>;
};

declare global {
  var prismaClient: PrismaClientInstance | undefined;
}

function createPrismaClient() {
  try {
    // Prisma Client is generated after `pnpm db:generate`.
    // This runtime require keeps the app previewable before a database exists.
    const runtimeRequire = eval("require") as NodeRequire;
    const { PrismaClient } = runtimeRequire("@prisma/client") as {
      PrismaClient: new () => PrismaClientInstance;
    };

    return new PrismaClient();
  } catch {
    return undefined;
  }
}

export const prisma = globalThis.prismaClient ?? createPrismaClient();

if (process.env.NODE_ENV !== "production" && prisma) {
  globalThis.prismaClient = prisma;
}
