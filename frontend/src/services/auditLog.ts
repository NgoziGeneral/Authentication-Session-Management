import api from "./api";

export interface AuditLog {
  id: string;
  action: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  const response = await api.get("/audit-logs");

  return response.data;
}