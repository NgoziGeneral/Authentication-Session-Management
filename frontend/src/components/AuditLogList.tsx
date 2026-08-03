import {
  FaCheckCircle,
  FaSignInAlt,
  FaSignOutAlt,
  FaKey,
  FaHistory,
} from "react-icons/fa";

import type { AuditLog } from "../services/auditLog";

interface Props {
  logs: AuditLog[];
}

export default function AuditLogList({
  logs,
}: Props) {
  if (logs.length === 0) {
    return (
      <div
        style={{
          background: "#1e293b",
          padding: "40px",
          borderRadius: "15px",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        <FaHistory
          size={40}
          style={{
            marginBottom: "15px",
            color: "#3b82f6",
          }}
        />

        <h2>No Activity Yet</h2>

        <p>
          Security activity will appear
          here after you start using the
          application.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gap: "18px",
      }}
    >
      {logs.map((log) => (
        <div
          key={log.id}
          style={{
            background: "#1e293b",
            borderRadius: "14px",
            padding: "22px",
            borderLeft: `5px solid ${getColor(
              log.action
            )}`,
            boxShadow:
              "0 5px 18px rgba(0,0,0,.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontSize: "26px",
                  color: getColor(
                    log.action
                  ),
                }}
              >
                {getIcon(log.action)}
              </div>

              <div>
                <h3
                  style={{
                    margin: 0,
                  }}
                >
                  {formatAction(
                    log.action
                  )}
                </h3>

                <p
                  style={{
                    marginTop: "8px",
                    color: "#94a3b8",
                  }}
                >
                  {new Date(
                    log.createdAt
                  ).toLocaleString()}
                </p>
              </div>
            </div>

            <div
              style={{
                textAlign: "right",
              }}
            >
              <p>
                <strong>IP</strong>
              </p>

              <p
                style={{
                  color: "#94a3b8",
                }}
              >
                {log.ipAddress ??
                  "Unknown"}
              </p>
            </div>
          </div>

          <hr
            style={{
              margin: "20px 0",
              borderColor: "#334155",
            }}
          />

          <div>
            <strong>
              Browser / Device
            </strong>

            <p
              style={{
                color: "#94a3b8",
                wordBreak:
                  "break-word",
              }}
            >
              {log.userAgent ??
                "Unknown Device"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function formatAction(
  action: string
) {
  return action
    .replace(/_/g, " ")
    .replace(/\b\w/g, (l) =>
      l.toUpperCase()
    );
}

function getColor(
  action: string
) {
  const value =
    action.toLowerCase();

  if (value.includes("login"))
    return "#22c55e";

  if (value.includes("logout"))
    return "#ef4444";

  if (value.includes("password"))
    return "#3b82f6";

  return "#f59e0b";
}

function getIcon(
  action: string
) {
  const value =
    action.toLowerCase();

  if (value.includes("login"))
    return <FaSignInAlt />;

  if (value.includes("logout"))
    return <FaSignOutAlt />;

  if (value.includes("password"))
    return <FaKey />;

  return <FaCheckCircle />;
}