import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

function createClient() {
    const adapter = new PrismaPg({
        connectionString: `${process.env.DATABASE_URL}`,
    });
    return new PrismaClient({ adapter });
}

// Reuse one client across hot reloads in development so each edit does not
// open a new connection pool.
const globalForPrisma = globalThis as unknown as {
    prisma?: ReturnType<typeof createClient>;
};

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
