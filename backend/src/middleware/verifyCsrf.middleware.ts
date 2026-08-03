import { Request, Response, NextFunction } from "express";

export function verifyCsrf(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const cookieToken = req.cookies.csrfToken;
  const headerToken = req.header("x-csrf-token");

  if (!cookieToken || !headerToken) {
    return res.status(401).json({
      error: "CSRF token missing.",
    });
  }

  if (cookieToken !== headerToken) {
    return res.status(403).json({
      error: "Invalid CSRF token.",
    });
  }

  next();
}