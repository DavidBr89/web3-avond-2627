import type { RequestHandler } from "express";
import { Prisma } from "../../generated/prisma/client.ts";
import * as EventService from "./event.service.ts";
import type {
  CreateEventInput,
  EventParams,
  EventQuery,
  UpdateEventInput,
} from "./event.schema.ts";

export const getAllEvents: RequestHandler = async (_req, res) => {
  try {
    const query: EventQuery = res.locals.query;
    const { events, total } = await EventService.getAll(query);
    res.status(200).json({
      events,
      meta: {
        total,
        page: query.page,
        limit: query.limit,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
export const getEventById: RequestHandler = async (_req, res) => {
  try {
    const { id }: EventParams = res.locals.params;

    const event = await EventService.getById(id);

    if (event === null) {
      res.status(404).json({ msg: "Event not found" });
      return;
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};
export const createEvent: RequestHandler = async (_req, res) => {
  try {
    const inputData: CreateEventInput = res.locals.body;

    const event = await EventService.create(inputData);
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const updateEvent: RequestHandler = async (_req, res) => {
  try {
    const { id }: EventParams = res.locals.params;
    const inputData: UpdateEventInput = res.locals.body;

    const event = await EventService.update(id, inputData);
    res.status(200).json(event);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      res.status(404).json({ msg: "Event not found" });
      return;
    }

    if (error instanceof EventService.CapacityTooLowError) {
      res.status(409).json({
        msg: "Capacity cannot be lower than the number of registrations",
      });
      return;
    }

    res.status(500).json({ msg: "Internal server error" });
  }
};
export const deleteEvent: RequestHandler = async (_req, res) => {
  try {
    const { id }: EventParams = res.locals.params;
    await EventService.remove(id);
    res.sendStatus(204);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        res.status(404).json({ msg: "Event not found" });
        return;
      }

      // Foreign key: er zijn nog inschrijvingen voor dit event.
      if (error.code === "P2003") {
        res.status(409).json({ msg: "Event still has registrations" });
        return;
      }
    }

    res.status(500).json({ msg: "Internal server error" });
  }
};
