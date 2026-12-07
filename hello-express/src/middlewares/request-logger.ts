import type { RequestHandler } from "express";

export const requestLoggerMiddleware: RequestHandler = (req, res, next) => {
  console.log(req.ip);
  //   Verdergaan in de cyclus - next
  next();
};
