import { useState } from "react";
import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { resetPassword } from "../services/passwordReset";

export default function ResetPassword() {
  const [searchParams] =
    useSearchParams();

  const token =
    searchParams.get("token") ?? "";

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage(
        "Passwords do not match."
      );
      return;
    }

    try {
      setLoading(true);

      const result =
        await resetPassword(
          token,
          password
        );

      setMessage(result.message);

      setPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setMessage(
        err.response?.data?.error ??
          "Unable to reset password."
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
          Reset Password
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Choose a new secure password.
        </p>

        <form onSubmit={handleSubmit}>
          {[{
            value: password,
            setValue: setPassword,
            placeholder:
              "New Password",
          },{
            value: confirmPassword,
            setValue:
              setConfirmPassword,
            placeholder:
              "Confirm Password",
          }].map((field, index) => (
            <div
              key={index}
              style={{
                position: "relative",
                marginBottom: "18px",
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
                placeholder={
                  field.placeholder
                }
                value={field.value}
                onChange={(e) =>
                  field.setValue(
                    e.target.value
                  )
                }
                required
                style={inputStyle}
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            style={{
              marginBottom: "20px",
              background: "none",
              border: "none",
              color: "#3b82f6",
              cursor: "pointer",
            }}
          >
            {showPassword ? (
              <>
                <FaEyeSlash /> Hide Passwords
              </>
            ) : (
              <>
                <FaEye /> Show Passwords
              </>
            )}
          </button>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
          >
            {loading
              ? "Resetting..."
              : "Reset Password"}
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
            Back to Login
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
  padding: "15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
};