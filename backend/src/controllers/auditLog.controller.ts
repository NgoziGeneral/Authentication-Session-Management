import { Request, Response } from "express";

import { getUserAuditLogs } from "../services/auditLog.service";

export async function getAuditLogs(
  req: Request,
  res: Response
) {
  try {
    const logs = await getUserAuditLogs(
      req.userId!
    );

    res.json(logs);
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
}