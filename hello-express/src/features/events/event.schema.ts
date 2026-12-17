import { z } from "zod";

export const eventParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const eventQuerySchema = z.object({
  search: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

const startsAtSchema = z.iso
  .datetime({ offset: true })
  .transform((value) => new Date(value));

const availableSeatsSchema = z.number().int().nonnegative();

const eventBaseSchema = z.object({
  title: z.string().trim().min(2).max(50),
  startsAt: startsAtSchema.exactOptional(),
  capacity: z.number().int().positive(),
  // Niet meegegeven? Dan zet de service het gelijk aan capacity.
  availableSeats: availableSeatsSchema.optional(),
});

const seatsWithinCapacity = (data: {
  capacity?: number | undefined;
  availableSeats?: number | null | undefined;
}) =>
  data.availableSeats == null ||
  data.capacity === undefined ||
  data.availableSeats <= data.capacity;

const seatsRefinement = {
  message: "Available seats cannot exceed capacity",
  path: ["availableSeats"],
};

export const createEventSchema = eventBaseSchema.refine(
  seatsWithinCapacity,
  seatsRefinement,
);

// exactOptional() in plaats van partial(): velden mogen ontbreken, maar nooit
// expliciet undefined zijn. Dat sluit aan bij de update-types van Prisma onder
// exactOptionalPropertyTypes.
// availableSeats staat hier bewust niet in: de service berekent het zelf uit
// capacity en het aantal inschrijvingen, zodat het nooit uit de pas loopt.
export const updateEventSchema = z.object({
  title: eventBaseSchema.shape.title.exactOptional(),
  startsAt: startsAtSchema.exactOptional(),
  capacity: eventBaseSchema.shape.capacity.exactOptional(),
});

export type EventParams = z.infer<typeof eventParamsSchema>;
export type EventQuery = z.infer<typeof eventQuerySchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
