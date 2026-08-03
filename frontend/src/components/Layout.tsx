import {
  Outlet,
  NavLink,
} from "react-router-dom";

import {
  FaHome,
  FaChartLine,
  FaLaptop,
  FaHistory,
  FaLock,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { logout } = useAuth();

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
      }}
    >
      {/* Sidebar */}

      <aside
        style={{
          width: "260px",
          background: "#111827",
          display: "flex",
          flexDirection: "column",
          borderRight: "1px solid #1e293b",
        }}
      >
        {/* Logo */}

        <div
          style={{
            padding: "30px",
            borderBottom:
              "1px solid #1e293b",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
              margin: 0,
            }}
          >
            <FaShieldAlt /> Secure Portal
          </h2>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginTop: "8px",
            }}
          >
            Authentication Dashboard
          </p>
        </div>

        {/* Navigation */}

        <div
          style={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <SidebarLink
            to="/"
            icon={<FaHome />}
            text="Home"
          />

          <SidebarLink
            to="/dashboard"
            icon={<FaChartLine />}
            text="Dashboard"
          />

          <SidebarLink
            to="/sessions"
            icon={<FaLaptop />}
            text="Active Sessions"
          />

          <SidebarLink
            to="/activity"
            icon={<FaHistory />}
            text="Security Activity"
          />

          <SidebarLink
            to="/change-password"
            icon={<FaLock />}
            text="Change Password"
          />
        </div>

        {/* Logout */}

        <div
          style={{
            marginTop: "auto",
            padding: "20px",
          }}
        >
          <button
            onClick={logout}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: "#dc2626",
              color: "white",
              cursor: "pointer",
              fontSize: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}

      <main
        style={{
          flex: 1,
          padding: "40px",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

interface SidebarProps {
  to: string;
  icon: React.ReactNode;
  text: string;
}

function SidebarLink({
  to,
  icon,
  text,
}: SidebarProps) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 16px",
        borderRadius: "10px",
        textDecoration: "none",
        transition: "0.25s",
        background: isActive
          ? "#2563eb"
          : "transparent",
        color: "white",
        fontWeight: isActive
          ? 600
          : 400,
      })}
    >
      {icon}
      {text}
    </NavLink>
  );
}