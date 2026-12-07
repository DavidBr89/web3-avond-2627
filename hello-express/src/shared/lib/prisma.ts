import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// Importeren van PrismaClient vanuit gegenereerde output

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST || "",
  port: Number(process.env.PORT) || 3306,
  user: process.env.DATABASE_USER || "",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "",
  connectionLimit: 5,
});

export const prisma = new PrismaClient({ adapter });
