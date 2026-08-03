import { Router } from "express";

import { updatePassword } from "../controllers/changePassword.controller";

import { requireAuth } from "../middleware/auth.middleware";
import { verifyCsrf } from "../middleware/verifyCsrf.middleware";

const router = Router();

router.post(
  "/change-password",
  requireAuth,
  verifyCsrf,
  updatePassword
);

export default router;