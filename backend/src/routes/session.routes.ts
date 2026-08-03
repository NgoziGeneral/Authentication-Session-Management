import { Router } from "express";

import {
  getSessions,
  deleteSession,
  deleteOtherSessions,
} from "../controllers/session.controller";

import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.use(requireAuth);

router.get("/", getSessions);

router.delete("/:id", deleteSession);

router.delete("/", deleteOtherSessions);

export default router;