import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaLock,
  FaLaptop,
  FaHistory,
  FaArrowRight,
} from "react-icons/fa";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a)",
        color: "white",
      }}
    >
      {/* Navbar */}

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "25px 70px",
        }}
      >
        <h2
          style={{
            color: "#3b82f6",
          }}
        >
          Secure Portal
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero */}

      <section
        style={{
          textAlign: "center",
          padding: "90px 30px",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "20px",
          }}
        >
          Secure Authentication
          <br />
          Made Simple
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "18px",
            maxWidth: "700px",
            margin: "auto",
            lineHeight: 1.8,
          }}
        >
          Secure Portal demonstrates
          production-style authentication,
          session management, password
          recovery and audit logging built
          using React, Express and SQLite.
        </p>

        <div
          style={{
            marginTop: "45px",
          }}
        >
          <Link to="/login">
            <button
              style={{
                padding: "15px 35px",
                background: "#2563eb",
                border: "none",
                color: "white",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "17px",
              }}
            >
              Get Started{" "}
              <FaArrowRight />
            </button>
          </Link>
        </div>
      </section>

      {/* Features */}

      <section
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
          padding: "60px 40px",
        }}
      >
        <FeatureCard
          icon={<FaShieldAlt />}
          title="Secure Authentication"
          text="Server-side authentication with encrypted passwords and secure sessions."
        />

        <FeatureCard
          icon={<FaLaptop />}
          title="Session Management"
          text="Monitor every active login session and revoke access from any device."
        />

        <FeatureCard
          icon={<FaHistory />}
          title="Audit Logs"
          text="Track important account activity including login, logout and password changes."
        />

        <FeatureCard
          icon={<FaLock />}
          title="Password Recovery"
          text="Forgot Password and Change Password functionality with secure reset tokens."
        />
      </section>

      <footer
        style={{
          textAlign: "center",
          padding: "35px",
          color: "#94a3b8",
        }}
      >
        © 2026 Secure Portal
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: any) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "30px",
        borderRadius: "15px",
      }}
    >
      <div
        style={{
          fontSize: "38px",
          color: "#3b82f6",
          marginBottom: "20px",
        }}
      >
        {icon}
      </div>

      <h2>{title}</h2>

      <p
        style={{
          color: "#94a3b8",
          lineHeight: 1.7,
        }}
      >
        {text}
      </p>
    </div>
  );
}