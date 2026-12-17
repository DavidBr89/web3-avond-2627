// .env inladen (prisma.config.ts doet dit enkel voor de Prisma CLI, niet voor je app)
import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// Importeren van PrismaClient vanuit gegenereerde output

import { PrismaClient } from "../../generated/prisma/client.ts";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST || "localhost",
  port: Number(process.env.DATABASE_PORT) || 3306,
  user: process.env.DATABASE_USER || "",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "",
  connectionLimit: 5,
});

export const prisma = new PrismaClient({
  adapter,
  log: ["query", "info", "warn", "error"],
});
