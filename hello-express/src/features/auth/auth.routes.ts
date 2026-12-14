import { Router } from "express";
import {
  loginController,
  registerController,
  verifyController,
  logoutController,
} from "./auth.controller.ts";
import { validateBody } from "../../middlewares/validation.middleware.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";
import { authMiddleware } from "../../middlewares/auth-middleware.ts";

const router = Router();

router.post("/login", validateBody(loginSchema), loginController);
router.post("/register", validateBody(registerSchema), registerController);
router.get("/verify", authMiddleware, verifyController);
router.post("/logout", logoutController);

export default router;
