import type { RequestHandler } from "express";
import {
  loginService,
  registerService,
  verifyService,
} from "./auth.service.ts";
import { createAccessToken } from "../../shared/lib/token.ts";

export const loginController: RequestHandler = async (req, res) => {
  try {
    const credentials = req.body;
    const user = await loginService(credentials);

    const token = await createAccessToken({ userId: user.id, role: user.role });

    res
      .status(200)
      .cookie("access_token", token, {
        httpOnly: true,
        // secure: true, // Normaal enkel voor productie zodanig dat cookie enkel via HTTPS verstuurd wordt
        maxAge: 60 * 60 * 1000,
      })
      .json(user);
  } catch (error) {
    res.sendStatus(500);
  }
};

export const registerController: RequestHandler = async (req, res) => {
  try {
    const userData = req.body;

    const newUser = await registerService(userData);

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ msg: "Fout bij het registreren" });
  }
};

export const verifyController: RequestHandler = async (req, res) => {
  const auth = req.auth;

  if (!auth) {
    res.sendStatus(401);
    return;
  }

  try {
    const user = await verifyService(auth.userId);

    res.json(user);
  } catch (error) {
    res.sendStatus(500);
  }
};

export const logoutController: RequestHandler = async (req, res) => {
  res.clearCookie("access_token").sendStatus(200);
};
