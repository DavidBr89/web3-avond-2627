// src/lib/password.ts
import { randomBytes } from "node:crypto";
import { argon2id, hash, verify } from "argon2";

export const hashPassword = (password: string): Promise<string> =>
  hash(password, {
    type: argon2id,
    memoryCost: 65_536,
    timeCost: 3,
    parallelism: 4,
  });

export const verifyPassword = (
  passwordHash: string,
  password: string,
): Promise<boolean> => verify(passwordHash, password);

// Eenmalig vóór de server start, met dezelfde parameters als echte accounts.
export const dummyPasswordHash = await hashPassword(
  randomBytes(32).toString("hex"),
);
