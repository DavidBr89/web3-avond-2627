// const EventController = {
//   findAll: () => {},
//   findById: () => {},
// };
// export default EventController;

// Koppeling tussen routes en controller -> Request handlers
import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
// import EventsService from "./events.services.ts";
import { findAll } from "./events.services.ts";
import type { TMEvent } from "./events.types.ts";

interface EventIdParams {
  id: string;
}

export const getAll: RequestHandler<ParamsDictionary, TMEvent[]> = (
  req,
  res,
) => {
  //   const events = EventsService.findAll();
  const events = findAll();

  res.json(events);
};

export const getById: RequestHandler<EventIdParams> = (req, res) => {
  const eventId = req.params.id;
};

export const create: RequestHandler<
  ParamsDictionary,
  TMEvent,
  Omit<TMEvent, "id">
> = (req, res) => {
  const newEvent = req.body;

  console.log(newEvent);

  res.json({ ...newEvent, id: "12" });
};

export const update: RequestHandler<EventIdParams> = (req, res) => {};

export const partialUpdate: RequestHandler<EventIdParams> = (req, res) => {};

export const remove: RequestHandler<EventIdParams> = (req, res) => {};
