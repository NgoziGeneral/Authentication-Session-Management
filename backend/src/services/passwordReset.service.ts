import crypto from "crypto";
import bcrypt from "bcrypt";
import prisma from "../config/prisma";

const RESET_TOKEN_MINUTES = 15;

export function generateResetToken() {
  return crypto.randomBytes(32).toString("hex");
}

export function hashResetToken(token: string) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

export async function createPasswordResetToken(
  email: string
) {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  // Prevent email enumeration
  if (!user) {
    return null;
  }

  await prisma.passwordResetToken.deleteMany({
    where: {
      userId: user.id,
    },
  });

  const token = generateResetToken();

  const tokenHash = hashResetToken(token);

  const expiresAt = new Date();

  expiresAt.setMinutes(
    expiresAt.getMinutes() + RESET_TOKEN_MINUTES
  );

  await prisma.passwordResetToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt,
    },
  });

  return {
    token,
    expiresAt,
  };
}

export async function resetPassword(
  token: string,
  newPassword: string
) {
  const tokenHash = hashResetToken(token);

  const resetRecord =
    await prisma.passwordResetToken.findUnique({
      where: {
        tokenHash,
      },
      include: {
        user: true,
      },
    });

  if (!resetRecord) {
    throw new Error("Invalid reset token.");
  }

  if (resetRecord.expiresAt < new Date()) {
    throw new Error("Reset token has expired.");
  }

  const passwordHash = await bcrypt.hash(
    newPassword,
    12
  );

  await prisma.user.update({
    where: {
      id: resetRecord.userId,
    },
    data: {
      passwordHash,
      failedLoginAttempts: 0,
      lockedUntil: null,
    },
  });

  // Logout from every device
  await prisma.session.deleteMany({
    where: {
      userId: resetRecord.userId,
    },
  });

  // Remove every reset token
  await prisma.passwordResetToken.deleteMany({
    where: {
      userId: resetRecord.userId,
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: resetRecord.userId,
      action: "PASSWORD_RESET_SUCCESS",
    },
  });

  return {
    message: "Password reset successfully.",
  };
}