import { hashPassword, verifyPassword } from "../../shared/lib/password.ts";
import { prisma } from "../../shared/lib/prisma.ts";
import type { User, UserCredential } from "./auth.types.ts";

export const loginService = async (credentials: UserCredential) => {
  try {
    const foundUser = await prisma.user.findUnique({
      where: {
        email: credentials.email,
      },
    });

    if (foundUser) {
      // Wachtwoord vergelijken
      const result = await verifyPassword(
        foundUser.password,
        credentials.password,
      );

      if (result) {
        // Ingelogd

        return {
          email: foundUser.email,
          id: foundUser.id,
          name: foundUser.name,
          role: foundUser.role,
        };
      } else {
        throw new Error("Wachtwoorden komen niet overeen");
      }
    } else {
      throw new Error("Gebruiker bestaat niet!");
    }
  } catch (error) {
    throw new Error("Er is iets misgegaan bij het inloggen.");
  }
};

export const registerService = async (newUser: Omit<User, "role" | "id">) => {
  try {
    const hashedPassword = await hashPassword(newUser.password);

    return prisma.user.create({
      data: { ...newUser, password: hashedPassword },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
  } catch (error) {
    throw new Error("Fout met de hash");
  }
};

export const verifyService = async (id: number) => {
  return await prisma.user.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });
};
