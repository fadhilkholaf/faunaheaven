// Usage: npm run admin:grant -- someone@example.com [--revoke]
// Promotes (or demotes) an existing account. The person must sign up first.
import { prisma } from "../src/lib/prisma";

async function main() {
    const args = process.argv.slice(2);
    const email = args.find((arg) => !arg.startsWith("--"))?.trim().toLowerCase();
    const revoke = args.includes("--revoke");
    if (!email) {
        console.error("Usage: npm run admin:grant -- <email> [--revoke]");
        process.exitCode = 1;
        return;
    }
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        console.error(`No account found for ${email}. Sign up first.`);
        process.exitCode = 1;
        return;
    }
    await prisma.user.update({
        where: { id: user.id },
        data: { role: revoke ? "USER" : "ADMIN" },
    });
    console.log(`${email} is now ${revoke ? "a regular user" : "an admin"}.`);
}

main().finally(() => prisma.$disconnect());
