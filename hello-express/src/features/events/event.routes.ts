import { Router } from "express";
import * as EventController from "./event.controller.ts";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../../shared/middlewares/validation.middleware.ts";
import {
  createEventSchema,
  eventParamsSchema,
  eventQuerySchema,
  updateEventSchema,
} from "./event.schema.ts";
import { adminMiddleware } from "../../shared/middlewares/admin.middleware.ts";
import { authMiddleware } from "../../shared/middlewares/auth.middleware.ts";

const router = Router();

router.get("/", validateQuery(eventQuerySchema), EventController.getAllEvents);
router.get(
  "/:id",
  validateParams(eventParamsSchema),
  EventController.getEventById,
);
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  validateBody(createEventSchema),
  EventController.createEvent,
);
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  validateParams(eventParamsSchema),
  validateBody(updateEventSchema),
  EventController.updateEvent,
);
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  validateParams(eventParamsSchema),
  EventController.deleteEvent,
);

export default router;
