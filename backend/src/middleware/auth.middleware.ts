import { Request, Response, NextFunction } from "express";
import prisma from "../config/prisma";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const sessionToken = req.cookies?.session;

    if (!sessionToken) {
      res.status(401).json({
        message: "Authentication required.",
      });
      return;
    }

    const session = await prisma.session.findUnique({
      where: {
        sessionToken,
      },
    });

    if (!session) {
      res.status(401).json({
        message: "Invalid session.",
      });
      return;
    }

    if (session.expiresAt < new Date()) {
      await prisma.session.delete({
        where: {
          id: session.id,
        },
      });

      res.status(401).json({
        message: "Session has expired.",
      });
      return;
    }

    req.userId = session.userId;

    next();
  } catch (error) {
    console.error("Authentication Error:", error);

    res.status(500).json({
      message: "Authentication failed.",
    });
  }
}