import type { RequestHandler } from "express";
import { z } from "zod";

export const validateBody = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        msg: "Invalid request body",
        errors: z.flattenError(result.error),
      });
      return;
    }

    res.locals.body = result.data;
    next();
  };
};

export const validateParams = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      res.status(400).json({
        msg: "Invalid route parameters",
        errors: z.flattenError(result.error),
      });
      return;
    }

    res.locals.params = result.data;
    next();
  };
};

export const validateQuery = (schema: z.ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      res.status(400).json({
        msg: "Invalid query parameters",
        errors: z.flattenError(result.error),
      });
      return;
    }

    res.locals.query = result.data;
    next();
  };
};
