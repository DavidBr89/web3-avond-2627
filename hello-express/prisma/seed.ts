/// <reference types="node" />
import { hashPassword } from "../src/shared/lib/password.ts";
import { prisma } from "../src/shared/lib/prisma.ts";

const demoEvents = [
  "Jazz op het plein",
  "Jazz in het park",
  "Jazz in de bibliotheek",
  "Filmavond",
  "Fotowandeling",
  "Workshop keramiek",
  "Boekenmarkt",
  "Kookworkshop",
  "Theateravond",
  "Fietstocht",
  "Openluchtconcert",
  "Quizavond",
];

const readPassword = (name: string) => {
  const password = process.env[name] ?? "Pass123$";
  if (password.length < 8 || password.length > 128) {
    throw new Error(`${name} moet tussen 8 en 128 tekens lang zijn.`);
  }
  return password;
};

try {
  const adminPassword = readPassword("SEED_ADMIN_PASSWORD");
  const userPassword = readPassword("SEED_USER_PASSWORD");
  const [adminHash, userHash] = await Promise.all([
    hashPassword(adminPassword),
    hashPassword(userPassword),
  ]);

  await prisma.$transaction(async (tx) => {
    await tx.user.upsert({
      where: { email: "admin@hogent.be" },
      update: {},
      create: {
        email: "admin@hogent.be",
        password: adminHash,
        role: "ADMIN",
      },
    });

    const user = await tx.user.upsert({
      where: { email: "user@hogent.be" },
      update: {},
      create: {
        email: "user@hogent.be",
        password: userHash,
        role: "USER",
      },
    });

    const firstStart = new Date();
    firstStart.setUTCHours(18, 0, 0, 0);

    for (const [index, name] of demoEvents.entries()) {
      const title = `[Demo] ${name}`;
      const existing = await tx.event.findFirst({ where: { title } });
      if (existing) continue;

      const startsAt = new Date(firstStart);
      startsAt.setUTCDate(startsAt.getUTCDate() + index + 1);
      const soldOut = index === 0;
      const capacity = soldOut ? 1 : 25;

      await tx.event.create({
        data: {
          title,
          startsAt,
          capacity,
          availableSeats: soldOut ? 0 : capacity,
          registrations: soldOut ? { create: { userId: user.id } } : undefined,
        },
      });
    }
  });

  console.log("Demogegevens zijn beschikbaar.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "De seed is mislukt.");
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
