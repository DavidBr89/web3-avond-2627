import type { RequestHandler } from "express";
import { Prisma } from "../../generated/prisma/client.ts";
import type {
  CreateRegistrationInput,
  RegistrationParams,
} from "./registration.schema.ts";
import * as RegistrationService from "./registration.service.ts";

export const getAll: RequestHandler = async (_req, res) => {
  try {
    const userId: number = res.locals.user.id;

    const registrations = await RegistrationService.getByUserId(userId);

    res.status(200).json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const create: RequestHandler = async (_req, res) => {
  try {
    const userId: number = res.locals.user.id;
    const { eventId }: CreateRegistrationInput = res.locals.body;

    const event = await RegistrationService.create(userId, eventId);

    res.status(201).json(event);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        res.status(409).json({
          msg: "Event not found or sold out",
        });
        return;
      }

      if (error.code === "P2002") {
        res.status(409).json({
          msg: "Already registered",
        });
        return;
      }
    }

    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const remove: RequestHandler = async (_req, res) => {
  try {
    const userId: number = res.locals.user.id;
    const { id }: RegistrationParams = res.locals.params;

    await RegistrationService.remove(id, userId);

    res.status(204).send();
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      res.status(404).json({ msg: "Registration not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
