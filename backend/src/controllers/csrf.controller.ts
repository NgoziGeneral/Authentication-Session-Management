import { Request, Response } from "express";
import { generateCsrfToken } from "../middleware/csrf.middleware";

export function getCsrfToken(
  _req: Request,
  res: Response
) {
  const token = generateCsrfToken();

  res.cookie("csrfToken", token, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.status(200).json({
    csrfToken: token,
  });
}