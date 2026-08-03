import { Router } from "express";

import { getAuditLogs } from "../controllers/auditLog.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.get(
  "/",
  requireAuth,
  getAuditLogs
);

export default router;