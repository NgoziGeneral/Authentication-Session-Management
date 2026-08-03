import { Router } from "express";

import {
  register,
  login,
  logoutUser,
  me,
} from "../controllers/auth.controller";

import { requireAuth } from "../middleware/auth.middleware";
import { loginLimiter } from "../middleware/rateLimit.middleware";
import { validate } from "../middleware/validate.middleware";

import {
  registerSchema,
  loginSchema,
} from "../validation/auth.validation";

const router = Router();

// Register
router.post(
  "/register",
  validate(registerSchema),
  register
);

// Login
router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  login
);

// Current user
router.get(
  "/me",
  requireAuth,
  me
);

// Logout
router.post(
  "/logout",
  requireAuth,
  logoutUser
);

export default router;