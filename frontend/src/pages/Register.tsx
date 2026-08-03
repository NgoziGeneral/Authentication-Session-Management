import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { register } from "../services/auth";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await register(form);

      navigate("/login");
    } catch (err: any) {
      setError(
        err.response?.data?.error ??
          "Registration failed."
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
          width: "440px",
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
            marginBottom: "10px",
          }}
        >
          Secure Portal
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "35px",
          }}
        >
          Create your account
        </p>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              position: "relative",
              marginBottom: "18px",
            }}
          >
            <FaUser
              style={{
                position: "absolute",
                left: "15px",
                top: "17px",
                color: "#64748b",
              }}
            />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div
            style={{
              position: "relative",
              marginBottom: "18px",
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
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div
            style={{
              position: "relative",
            }}
          >
            <FaLock
              style={{
                position: "absolute",
                left: "15px",
                top: "17px",
                color: "#64748b",
              }}
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={{
                position: "absolute",
                right: "15px",
                top: "14px",
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>
          </div>

          {error && (
            <div
              style={{
                marginTop: "20px",
                padding: "12px",
                borderRadius: "8px",
                background: "#7f1d1d",
                color: "#fecaca",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "25px",
              padding: "15px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>
        </form>

        <div
          style={{
            marginTop: "30px",
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          Already have an account?
          <br />

          <Link
            to="/login"
            style={{
              color: "#3b82f6",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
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
  fontSize: "15px",
  boxSizing: "border-box",
};