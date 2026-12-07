import { Router } from "express";
import {
  getAll,
  create,
  remove,
  update,
  partialUpdate,
  getById,
} from "./events.controllers.ts";
import { requestLoggerMiddleware } from "../../middlewares/request-logger.ts";
import { authMiddleware } from "../../middlewares/auth-middleware.ts";

const router = Router();

// Router level middlewares - router.use
router.use(authMiddleware);

router.get("/", getAll);

router.get("/:id", getById);

router.post("/", create);

router.put("/:id", update);

router.patch("/:id", partialUpdate);

router.delete("/:id", remove);

export default router;
