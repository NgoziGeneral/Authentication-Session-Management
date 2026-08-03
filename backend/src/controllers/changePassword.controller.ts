import { Request, Response } from "express";

import { changePasswordSchema } from "../validation/changePassword.validation";

import { changePassword } from "../services/changePassword.service";

export async function updatePassword(
  req: Request,
  res: Response
) {
  try {
    const validated =
      changePasswordSchema.parse(req.body);

    const sessionToken =
      req.cookies.session;

    if (!sessionToken) {
      return res.status(401).json({
        error: "No active session.",
      });
    }

    const result =
      await changePassword(
        req.userId!,
        validated.currentPassword,
        validated.newPassword,
        sessionToken
      );

    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({
      error:
        error.errors?.[0]?.message ??
        error.message,
    });
  }
}