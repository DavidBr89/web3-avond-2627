// const EventController = {
//   findAll: () => {},
//   findById: () => {},
// };
// export default EventController;

// Koppeling tussen routes en controller -> Request handlers
import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
// import EventsService from "./events.services.ts";
import { findAll, createService, updateService } from "./events.services.ts";
import type { TMEvent } from "./events.types.ts";

interface EventIdParams {
  id: string;
}

interface ResponseError {
  msg: string;
}

export const getAll: RequestHandler<
  ParamsDictionary,
  TMEvent[] | ResponseError
> = async (req, res) => {
  //   const events = EventsService.findAll();

  try {
    const events = await findAll();

    res.json(events);
  } catch (error) {
    res.status(500).json({ msg: "Er is iets fout gegaan!" });
  }
};

export const getById: RequestHandler<EventIdParams> = (req, res) => {
  const eventId = req.params.id;
};

export const create: RequestHandler<
  ParamsDictionary,
  TMEvent | ResponseError,
  Omit<TMEvent, "id" | "startsAt">
> = async (req, res) => {
  try {
    const newEvent = req.body;
    const addedEvent = await createService(newEvent);
    res.status(201).json(addedEvent);
  } catch (error) {
    res.status(500).json({ msg: "Er is iets fout gegaan bij het toevoegen." });
  }
};

export const update: RequestHandler<
  EventIdParams,
  TMEvent | ResponseError,
  Omit<TMEvent, "id">
> = async (req, res) => {
  try {
    const { id } = req.params;
    const eventData = req.body;

    const updatedEvent = await updateService(eventData, Number(id));
    res.status(200).json(updatedEvent);
  } catch (error) {
    res.status(500).json({ msg: "Er is iets fout gegaan bij het updaten" });
  }
};

export const partialUpdate: RequestHandler<EventIdParams> = (req, res) => {};

export const remove: RequestHandler<EventIdParams> = (req, res) => {};
