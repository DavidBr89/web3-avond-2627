import type { RequestHandler } from "express";

export const requestLoggerMiddleware: RequestHandler = (req, res, next) => {
  console.log(req.ip);
  //   Verdergaan in de cyclus - next
  next();
};

export const authMiddleware: RequestHandler = (req, res, next) => {
  const isValid = true;
  const cookies = req.cookies;

  //   const token = cookies.auth;

  if (!isValid) {
    return res.sendStatus(401);
  }

  next();
};
