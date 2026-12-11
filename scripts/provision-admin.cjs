const { PrismaClient } = require("@prisma/client");

const db = new PrismaClient();

async function provisionAdmin() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Usage: npm run auth:provision -- admin@example.com");
  }

  await db.$transaction(async (tx) => {
    const matches = await tx.user.findMany({
      where: { email: { equals: email, mode: "insensitive" } },
      select: { id: true },
      take: 2,
    });
    if (matches.length > 1) {
      throw new Error("More than one existing user matches that email.");
    }

    const existing = matches[0];
    if (existing) {
      await tx.user.update({
        where: { id: existing.id },
        data: { email, isAdmin: true },
      });
    } else {
      await tx.user.create({
        data: { email, name: email.split("@")[0], isAdmin: true },
      });
    }
  });
  console.log("Admin provisioned. Use the password setup link on /sign-in.");
}

provisionAdmin()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
