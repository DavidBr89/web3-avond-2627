import { z } from "zod";

export const createRegistrationSchema = z.object({
  eventId: z.number().int().positive(),
});

export const registrationParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>;

export type RegistrationParams = z.infer<typeof registrationParamsSchema>;
