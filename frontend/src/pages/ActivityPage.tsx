import { useEffect, useState } from "react";
import {
  FaHistory,
} from "react-icons/fa";

import {
  getAuditLogs,
} from "../services/auditLog";

import type {
  AuditLog,
} from "../services/auditLog";

export default function ActivityPage() {
  const [logs, setLogs] =
    useState<AuditLog[]>([]);

  async function loadLogs() {
    try {
      const data = await getAuditLogs();
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <div>
      <h1
        style={{
          fontSize: "34px",
          marginBottom: "10px",
        }}
      >
        Security Activity
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px",
        }}
      >
        Review authentication and account
        activity.
      </p>

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >
        {logs.map((log) => (
          <div
            key={log.id}
            style={{
              background: "#1e293b",
              borderRadius: "15px",
              padding: "25px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <FaHistory
                size={26}
                color="#3b82f6"
              />

              <div>
                <h3>{log.action}</h3>

                <p>
                  <strong>IP:</strong>{" "}
                  {log.ipAddress ??
                    "Unknown"}
                </p>

                <p>
                  <strong>Browser:</strong>{" "}
                  {log.userAgent ??
                    "Unknown"}
                </p>

                <p
                  style={{
                    color: "#94a3b8",
                  }}
                >
                  {new Date(
                    log.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}