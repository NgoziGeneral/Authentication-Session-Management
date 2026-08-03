import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div>
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "30px",
        }}
      >
        Profile
      </h1>

      <div
        style={{
          background: "#1e293b",
          padding: "35px",
          borderRadius: "14px",
        }}
      >
        <h2
          style={{
            marginBottom: "25px",
          }}
        >
          Account Information
        </h2>

        <Info
          label="Username"
          value={user?.username}
        />

        <Info
          label="Email"
          value={user?.email}
        />

        <Info
          label="Authentication"
          value="Session-Based"
        />

        <Info
          label="Security"
          value="Protected"
        />

        <Info
          label="Status"
          value="Active"
        />
      </div>
    </div>
  );
}

function Info({
  label,
  value,
}: any) {
  return (
    <div
      style={{
        marginBottom: "20px",
      }}
    >
      <strong>{label}</strong>

      <p
        style={{
          color: "#94a3b8",
        }}
      >
        {value}
      </p>
    </div>
  );
}