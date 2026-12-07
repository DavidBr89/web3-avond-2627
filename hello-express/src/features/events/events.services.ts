// Communicatie met Prisma - business logica

import { prisma } from "../../shared/lib/prisma.ts";
import type { TMEvent } from "./events.types.ts";

// const EventsService = {
//   findAll: () => {
//     return [];
//   },
//   findById: () => {},
// };

// export default EventsService;

export const findAll = () => {
  return prisma.event.findMany({
    include: {
      registrations: true,
      // registrations: {
      //   select: {
      //     registeredAt: true,
      //   },
      // },
    },
  });
};

export const createService = (newEvent: Omit<TMEvent, "id" | "startsAt">) => {
  return prisma.event.create({
    data: newEvent,
  });
};

export const updateService = (
  updateEvent: Omit<TMEvent, "id">,
  eventId: number,
) => {
  return prisma.event.update({
    data: updateEvent,
    where: {
      id: eventId,
    },
  });
};
