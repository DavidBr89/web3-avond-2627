// src/lib/auth-token.ts
import "dotenv/config";
import { SignJWT } from "jose";

export type AuthUser = {
  userId: number;
  role: "USER" | "ADMIN";
};

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  throw new Error("JWT_SECRET ontbreekt");
}

export const jwtKey = new TextEncoder().encode(jwtSecret);
if (jwtKey.byteLength < 32) {
  throw new Error("JWT_SECRET moet minstens 32 bytes lang zijn");
}

export const issuer = "events-api";
export const audience = "event-web";

export const createAccessToken = async (user: AuthUser): Promise<string> => {
  return new SignJWT({ role: user.role })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(String(user.userId))
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(jwtKey);
};
