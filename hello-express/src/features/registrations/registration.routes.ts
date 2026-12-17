import { Router } from "express";
import * as RegistrationController from "./registration.controller.ts";
import {
  createRegistrationSchema,
  registrationParamsSchema,
} from "./registration.schema.ts";

import { authMiddleware } from "../../shared/middlewares/auth.middleware.ts";
import {
  validateBody,
  validateParams,
} from "../../shared/middlewares/validation.middleware.ts";

const router = Router();

router.use(authMiddleware);

router.get("/", RegistrationController.getAll);

router.post(
  "/",
  validateBody(createRegistrationSchema),
  RegistrationController.create,
);

router.delete(
  "/:id",
  validateParams(registrationParamsSchema),
  RegistrationController.remove,
);

export default router;
