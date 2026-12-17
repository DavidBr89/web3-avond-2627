import type { CookieOptions, RequestHandler } from "express";
import * as AuthService from "./auth.service.ts";
import type { LoginInput, RegisterInput } from "./auth.schema.ts";
import { Prisma } from "../../generated/prisma/client.ts";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 1000,
};

export const login: RequestHandler = async (req, res) => {
  try {
    const inputData: LoginInput = res.locals.body;
    const result = await AuthService.login(inputData);

    if (!result) {
      res.status(401).json({ msg: "Invalid email or password" });
      return;
    }

    res.cookie("token", result.token, cookieOptions);

    res.status(200).json(result.user);
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
export const register: RequestHandler = async (req, res) => {
  try {
    const inputData: RegisterInput = res.locals.body;

    const { token, user } = await AuthService.register(inputData);

    res.cookie("token", token, cookieOptions);
    res.status(201).json(user);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      res.status(409).json({
        msg: "Email already in use",
      });
      return;
    }

    res.status(500).json({ msg: "Internal server error" });
  }
};
export const verify: RequestHandler = async (req, res) => {
  const user = res.locals.user;
  res.status(200).json(user);
};
export const logout: RequestHandler = async (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
  res.sendStatus(204);
};
