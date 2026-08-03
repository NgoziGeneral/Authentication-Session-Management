import { Request, Response } from "express";

import {
  getUserSessions,
  revokeSession,
  revokeOtherSessions,
} from "../services/sessionManagement.service";

export async function getSessions(
  req: Request,
  res: Response
) {
  try {
    const sessions = await getUserSessions(req.userId!);

    res.status(200).json(sessions);
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
}

export async function deleteSession(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({
        error: "Invalid session ID.",
      });
    }

    const result = await revokeSession(
      id,
      req.userId!
    );

    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
}

export async function deleteOtherSessions(
  req: Request,
  res: Response
) {
  try {
    const sessionToken = req.cookies.session;

    if (!sessionToken) {
      return res.status(401).json({
        error: "No active session.",
      });
    }

    const result = await revokeOtherSessions(
      sessionToken,
      req.userId!
    );

    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
}