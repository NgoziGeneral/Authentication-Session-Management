import { Request, Response } from "express";

import {
  createPasswordResetToken,
  resetPassword,
} from "../services/passwordReset.service";

export async function forgotPassword(
  req: Request,
  res: Response
) {
  try {
    const { email } = req.body;

    const result =
      await createPasswordResetToken(email);

    res.status(200).json({
      message:
        "If an account exists with that email, a password reset link has been generated.",
      ...(process.env.NODE_ENV !== "production" && {
        resetToken: result?.token,
      }),
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
}

export async function performPasswordReset(
  req: Request,
  res: Response
) {
  try {
    const { token, password } = req.body;

    const result = await resetPassword(
      token,
      password
    );

    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
}