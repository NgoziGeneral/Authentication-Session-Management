import api from "../api/api";

export interface Session {
  id: string;
  sessionToken: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  expiresAt: string;
}

export async function getSessions(): Promise<Session[]> {
  const response = await api.get("/sessions");
  return response.data;
}

export async function revokeSession(id: string) {
  const response = await api.delete(`/sessions/${id}`);
  return response.data;
}

export async function logoutOtherSessions() {
  const response = await api.delete("/sessions");
  return response.data;
}