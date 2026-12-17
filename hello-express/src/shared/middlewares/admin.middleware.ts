import type { RequestHandler } from "express";

export const adminMiddleware: RequestHandler = (req, res, next) => {
  const user = res.locals.user;

  if (!user) {
    res.status(401).json({ msg: "Unauthorized" });
    return;
  }

  if (user.role !== "ADMIN") {
    res.status(403).json({ msg: "Forbidden" });
    return;
  }

  next();
};
