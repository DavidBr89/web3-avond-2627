// src/middleware/require-authentication.ts
import type { RequestHandler } from "express";
import { errors, jwtVerify } from "jose";
import { audience, issuer, jwtKey } from "../shared/lib/token.ts";

export const authMiddleware: RequestHandler = async (
  request,
  response,
  next,
) => {
  // 1. Lees het token uit de cookie.
  const token: unknown = request.cookies?.access_token;

  if (typeof token !== "string" || token.length === 0) {
    response.status(401).json({ message: "Authenticatie vereist" });
    return;
  }

  try {
    // 2. Laat jose de handtekening en standaardclaims controleren.
    const { payload } = await jwtVerify(token, jwtKey, {
      algorithms: ["HS256"],
      issuer,
      audience,
      typ: "JWT",
      requiredClaims: ["sub", "exp", "role"],
    });

    // 3. Controleer de gegevens die onze applicatie nodig heeft.
    const userId = Number(payload.sub);
    if (
      !Number.isSafeInteger(userId) ||
      userId <= 0 ||
      (payload.role !== "USER" && payload.role !== "ADMIN")
    ) {
      response.status(401).json({ message: "Ongeldige gebruikersgegevens" });
      return;
    }

    // 4. Maak de gecontroleerde identiteit beschikbaar.
    request.auth = { userId, role: payload.role };
  } catch (error: unknown) {
    if (error instanceof errors.JOSEError) {
      response.status(401).json({ message: "Ongeldig of verlopen token" });
      return;
    }

    next(error);
    return;
  }

  next();
};
