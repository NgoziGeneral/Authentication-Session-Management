import { useEffect, useState } from "react";
import {
  FaLaptop,
  FaTrashAlt,
} from "react-icons/fa";

import {
  getSessions,
  revokeSession,
  logoutOtherSessions,
} from "../services/session";

import type { Session } from "../services/session";

export default function SessionsPage() {
  const [sessions, setSessions] =
    useState<Session[]>([]);

  async function loadSessions() {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadSessions();
  }, []);

  async function handleRevoke(id: string) {
    await revokeSession(id);
    loadSessions();
  }

  async function handleLogoutOthers() {
    await logoutOtherSessions();
    loadSessions();
  }

  return (
    <div>
      <h1
        style={{
          fontSize: "34px",
          marginBottom: "10px",
        }}
      >
        Active Sessions
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px",
        }}
      >
        Manage every device currently logged
        into your account.
      </p>

      <button
        onClick={handleLogoutOthers}
        style={{
          padding: "14px 24px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "30px",
        }}
      >
        Logout Other Devices
      </button>

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >
        {sessions.map((session) => (
          <div
            key={session.id}
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h2>
                  <FaLaptop /> Device Session
                </h2>

                <p>
                  <strong>IP:</strong>{" "}
                  {session.ipAddress ??
                    "Unknown"}
                </p>

                <p>
                  <strong>User Agent:</strong>{" "}
                  {session.userAgent ??
                    "Unknown"}
                </p>

                <p>
                  <strong>Expires:</strong>{" "}
                  {new Date(
                    session.expiresAt
                  ).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() =>
                  handleRevoke(session.id)
                }
                style={{
                  background: "#dc2626",
                  color: "white",
                  border: "none",
                  padding: "12px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                <FaTrashAlt />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}