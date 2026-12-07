import { Router } from "express";
import {
  loginController,
  registerController,
  verifyController,
} from "./auth.controller.ts";

const router = Router();

router.post("/login", loginController);
router.post("/register", registerController);
router.get("/verify", verifyController);

export default router;
