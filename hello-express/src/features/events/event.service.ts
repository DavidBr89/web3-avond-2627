import type { Prisma } from "../../generated/prisma/client.ts";
import { prisma } from "../../shared/lib/prisma.ts";
import type {
  CreateEventInput,
  EventQuery,
  UpdateEventInput,
} from "./event.schema.ts";

export const getAll = async ({ search, page, limit }: EventQuery) => {
  const where: Prisma.EventWhereInput = search
    ? { title: { contains: search } }
    : {};
  const skip = (page - 1) * limit;
  const total = await prisma.event.count({ where });
  const events =
    skip >= total
      ? []
      : await prisma.event.findMany({
          where,
          orderBy: [{ startsAt: "asc" }, { id: "asc" }],
          skip,
          take: limit,
        });

  return { events, total };
};

export const getById = async (id: number) => {
  return prisma.event.findUnique({
    where: {
      id: id,
    },
  });
};

export const create = (data: CreateEventInput) => {
  return prisma.event.create({
    data: {
      ...data,
      availableSeats: data.availableSeats ?? data.capacity,
    },
  });
};

export class CapacityTooLowError extends Error {}

export const update = async (id: number, data: UpdateEventInput) => {
  // Capaciteit niet gewijzigd? Dan gewoon de andere velden updaten.
  if (data.capacity === undefined) {
    return prisma.event.update({ where: { id }, data });
  }

  // Capaciteit gewijzigd: vrije plaatsen herberekenen uit de inschrijvingen.
  const registrationCount = await prisma.registration.count({
    where: { eventId: id },
  });

  if (data.capacity < registrationCount) {
    throw new CapacityTooLowError();
  }

  return prisma.event.update({
    where: { id },
    data: {
      ...data,
      availableSeats: data.capacity - registrationCount,
    },
  });
};

export const remove = (id: number) => {
  return prisma.event.delete({
    where: {
      id,
    },
  });
};
