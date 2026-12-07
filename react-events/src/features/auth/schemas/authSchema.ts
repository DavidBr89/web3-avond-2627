import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Geen geldig emailadres."),
  password: z.string().nonempty("Wachtwoord mag niet leeg zijn."),
});

export type LoginSchema = z.input<typeof loginSchema>;
export type LoginCredentials = z.output<typeof loginSchema>;

export const registerSchema = z
  .object({
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Wachtwoorden moeten overeen komen",
  })
  .transform(({ email, password }) => ({ email, password }));

export type RegisterSchema = z.input<typeof registerSchema>;
export type RegisterCredentials = z.output<typeof registerSchema>;
