import { Router } from "express";

import {
  forgotPassword,
  performPasswordReset,
} from "../controllers/passwordReset.controller";

import { verifyCsrf } from "../middleware/verifyCsrf.middleware";

const router = Router();

router.post(
  "/forgot-password",
  verifyCsrf,
  forgotPassword
);

router.post(
  "/reset-password",
  verifyCsrf,
  performPasswordReset
);

export default router;