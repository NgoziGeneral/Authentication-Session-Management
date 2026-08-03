import type { Session } from "../services/session";

interface Props {
  sessions: Session[];
  onRevoke: (id: string) => void;
}

export default function SessionList({
  sessions,
  onRevoke,
}: Props) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead
          style={{
            background: "#0f172a",
          }}
        >
          <tr>
            <th style={th}>IP Address</th>
            <th style={th}>Browser</th>
            <th style={th}>Created</th>
            <th style={th}>Expires</th>
            <th style={th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <td style={td}>
                {session.ipAddress ?? "-"}
              </td>

              <td style={td}>
                {session.userAgent ?? "-"}
              </td>

              <td style={td}>
                {new Date(
                  session.createdAt
                ).toLocaleString()}
              </td>

              <td style={td}>
                {new Date(
                  session.expiresAt
                ).toLocaleString()}
              </td>

              <td style={td}>
                <button
                  onClick={() =>
                    onRevoke(session.id)
                  }
                  style={button}
                >
                  Revoke
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th: React.CSSProperties = {
  padding: "16px",
  textAlign: "left",
  color: "#94a3b8",
};

const td: React.CSSProperties = {
  padding: "16px",
  borderTop: "1px solid #334155",
};

const button: React.CSSProperties = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};