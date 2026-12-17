import { prisma } from "../../shared/lib/prisma.ts";

export const getByUserId = (userId: number) => {
  return prisma.registration.findMany({
    where: { userId },
    include: {
      event: true,
    },
  });
};

export const create = (userId: number, eventId: number) => {
  return prisma.event.update({
    where: {
      id: eventId,
      availableSeats: { gt: 0 },
    },
    data: {
      availableSeats: {
        decrement: 1,
      },
      registrations: {
        create: {
          userId,
        },
      },
    },
    include: {
      registrations: {
        where: {
          userId,
        },
      },
    },
  });
};

export const remove = (id: number, userId: number) => {
  // Beide queries slagen samen of geen van beide: zo gaat er geen plaats verloren.
  return prisma.$transaction(async (tx) => {
    const registration = await tx.registration.delete({
      where: { id, userId },
    });

    await tx.event.update({
      where: { id: registration.eventId },
      data: {
        availableSeats: { increment: 1 },
      },
    });

    return registration;
  });
};
