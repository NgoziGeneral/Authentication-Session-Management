import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import toast from "react-hot-toast";

import { changePassword } from "../api/changePassword";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPasswords, setShowPasswords] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await changePassword(
        currentPassword,
        newPassword,
        confirmPassword
      );

      toast.success(result.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(
        err.response?.data?.error ??
          "Unable to change password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background: "#1e293b",
          borderRadius: "16px",
          padding: "35px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,.35)",
        }}
      >
        <h1
          style={{
            marginBottom: "10px",
            fontSize: "32px",
            color: "white",
          }}
        >
          Change Password
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Update your account password to
          keep your account secure.
        </p>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                color: "#cbd5e1",
              }}
            >
              Current Password
            </label>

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
                  showPasswords
                    ? "text"
                    : "password"
                }
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(
                    e.target.value
                  )
                }
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                color: "#cbd5e1",
              }}
            >
              New Password
            </label>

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
                  showPasswords
                    ? "text"
                    : "password"
                }
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(
                    e.target.value
                  )
                }
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div
            style={{
              marginBottom: "25px",
            }}
          >
            <label
              style={{
                color: "#cbd5e1",
              }}
            >
              Confirm Password
            </label>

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
                  showPasswords
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                required
                style={inputStyle}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPasswords(
                    !showPasswords
                  )
                }
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "13px",
                  background: "none",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                {showPasswords ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
          >
            {loading
              ? "Updating Password..."
              : "Change Password"}
          </button>
        </form>

        <div
          style={{
            marginTop: "30px",
          }}
        >
          <Link
            to="/dashboard"
            style={{
              color: "#3b82f6",
              textDecoration: "none",
            }}
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "8px",
  padding: "14px 45px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "white",
  fontSize: "15px",
  boxSizing: "border-box",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: 600,
};