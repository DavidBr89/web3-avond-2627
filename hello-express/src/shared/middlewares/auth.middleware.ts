import type { RequestHandler } from "express";
import { verifyAccessToken, type AuthUser } from "../lib/token.ts";
import * as AuthService from "../../features/auth/auth.service.ts";

export const authMiddleware: RequestHandler = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    res.status(401).json({ msg: "Unauthorized" });
    return;
  }

  let authUser: AuthUser;

  try {
    authUser = await verifyAccessToken(token);
  } catch (error) {
    res.status(401).json({ msg: "Unauthorized" });
    return;
  }

  try {
    const user = await AuthService.getUserById(authUser.userId);

    if (!user) {
      res.status(401).json({ msg: "Unauthorized" });
      return;
    }

    res.locals.user = user;
    next();
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
