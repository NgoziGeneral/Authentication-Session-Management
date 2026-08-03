import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaArrowLeft,
} from "react-icons/fa";

import { forgotPassword } from "../services/passwordReset";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const result =
        await forgotPassword(email);

      setMessage(result.message);
    } catch (err: any) {
      setMessage(
        err.response?.data?.error ??
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a)",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "430px",
          background: "#1e293b",
          borderRadius: "18px",
          padding: "40px",
          color: "white",
          boxShadow:
            "0 20px 50px rgba(0,0,0,.4)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#3b82f6",
          }}
        >
          Forgot Password
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Enter your email address to
          receive a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              position: "relative",
            }}
          >
            <FaEnvelope
              style={{
                position: "absolute",
                left: "15px",
                top: "17px",
                color: "#64748b",
              }}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              background: "#0f172a",
              borderRadius: "8px",
              border:
                "1px solid #334155",
              textAlign: "center",
            }}
          >
            {message}
          </div>
        )}

        <div
          style={{
            marginTop: "25px",
            textAlign: "center",
          }}
        >
          <Link
            to="/login"
            style={{
              color: "#3b82f6",
              textDecoration: "none",
            }}
          >
            <FaArrowLeft /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "15px 45px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "white",
  boxSizing: "border-box",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "25px",
  padding: "15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
};