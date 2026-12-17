import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import * as AuthController from "./auth.controller.ts";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.ts";
import { validateBody } from "../../shared/middlewares/validation.middleware.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";

const router = Router();

// Max. 10 pogingen per kwartier per IP-adres, tegen brute force op wachtwoorden.
// Enkel op login en register: /verify wordt bij elke paginalading opgeroepen.
// Geslaagde requests (status < 400) tellen niet mee: enkel foute pogingen.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { msg: "Too many attempts, try again later" },
});

// Login route
router.post(
  "/login",
  authLimiter,
  validateBody(loginSchema),
  AuthController.login,
);

// Register route
router.post(
  "/register",
  authLimiter,
  validateBody(registerSchema),
  AuthController.register,
);

// Verify route
router.get("/verify", authMiddleware, AuthController.verify);

// Logout route
router.post("/logout", AuthController.logout);

export default router;
