import type { RequestHandler } from "express";
import { loginService, registerService } from "./auth.service.ts";
import { createAccessToken } from "../../shared/lib/token.ts";

export const loginController: RequestHandler = async (req, res) => {
  try {
    const credentials = req.body;
    const user = await loginService(credentials);

    const token = await createAccessToken({ userId: user.id, role: user.role });

    res
      .status(200)
      .cookie("acces_token", token, {
        httpOnly: true,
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

export const verifyController: RequestHandler = (req, res) => {};
