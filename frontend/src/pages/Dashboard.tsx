import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  FaLock,
  FaLaptop,
  FaHistory,
  FaShieldAlt,
  FaUser,
  FaArrowRight,
} from "react-icons/fa";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <div
        style={{
          background:
            "linear-gradient(135deg,#1d4ed8,#1e3a8a)",
          borderRadius: "18px",
          padding: "35px",
          marginBottom: "35px",
          color: "white",
        }}
      >
        <h1
          style={{
            fontSize: "36px",
            marginBottom: "10px",
          }}
        >
          Welcome back, {user?.username}
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: 0.9,
          }}
        >
          Your account is protected and all security
          services are operating normally.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <DashboardCard
          title="Account Status"
          value="Protected"
          subtitle="Account is active"
          color="#22c55e"
          icon={<FaShieldAlt />}
        />

        <DashboardCard
          title="Password"
          value="Secured"
          subtitle="Password protection enabled"
          color="#3b82f6"
          icon={<FaLock />}
        />

        <DashboardCard
          title="Sessions"
          value="Manage"
          subtitle="View connected devices"
          color="#f59e0b"
          icon={<FaLaptop />}
        />

        <DashboardCard
          title="Audit Logs"
          value="Tracked"
          subtitle="Security activity recorded"
          color="#ef4444"
          icon={<FaHistory />}
        />
      </div>

      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Quick Actions
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(260px,1fr))",
          gap: "20px",
        }}
      >
        <ActionCard
          title="Profile"
          description="View your account information."
          icon={<FaUser />}
          to="/profile"
        />

        <ActionCard
          title="Change Password"
          description="Update your account password."
          icon={<FaLock />}
          to="/change-password"
        />

        <ActionCard
          title="Active Sessions"
          description="Manage logged in devices."
          icon={<FaLaptop />}
          to="/sessions"
        />

        <ActionCard
          title="Security Activity"
          description="Review your audit logs."
          icon={<FaHistory />}
          to="/activity"
        />
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  subtitle,
  color,
  icon,
}: any) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "16px",
        padding: "25px",
        borderLeft: `5px solid ${color}`,
      }}
    >
      <div
        style={{
          fontSize: "30px",
          color,
          marginBottom: "18px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#94a3b8",
          marginBottom: "8px",
        }}
      >
        {title}
      </h3>

      <h2
        style={{
          marginBottom: "8px",
        }}
      >
        {value}
      </h2>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "14px",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

function ActionCard({
  title,
  description,
  icon,
  to,
}: any) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: "16px",
          padding: "25px",
          transition: "0.2s",
          cursor: "pointer",
          height: "100%",
        }}
      >
        <div
          style={{
            fontSize: "28px",
            color: "#3b82f6",
            marginBottom: "18px",
          }}
        >
          {icon}
        </div>

        <h3>{title}</h3>

        <p
          style={{
            color: "#94a3b8",
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>

        <div
          style={{
            marginTop: "18px",
            color: "#3b82f6",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          Open
          <FaArrowRight />
        </div>
      </div>
    </Link>
  );
}