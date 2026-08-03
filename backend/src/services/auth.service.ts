import bcrypt from "bcrypt";
import prisma from "../config/prisma";
import { createSession } from "./session.service";
import { createAuditLog } from "./audit.service";

interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
  rememberMe?: boolean;
}

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

export async function registerUser(
  data: RegisterInput,
  ipAddress?: string,
  userAgent?: string
) {
  const { username, email, password } = data;

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new Error("Email already registered.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
    },
    select: {
      id: true,
      username: true,
      email: true,
      createdAt: true,
    },
  });

  await createAuditLog({
    userId: user.id,
    action: "REGISTER_SUCCESS",
    ipAddress: ipAddress ?? null,
    userAgent: userAgent ?? null,
  });

  return user;
}

export async function loginUser(
  data: LoginInput,
  ipAddress?: string,
  userAgent?: string
) {
  const {
    email,
    password,
    rememberMe = false,
  } = data;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    await createAuditLog({
      action: "LOGIN_FAILED",
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ?? null,
    });

    throw new Error("Invalid email or password.");
  }

  // Check if account is locked
  if (
    user.lockedUntil &&
    user.lockedUntil > new Date()
  ) {
    throw new Error(
      "Account is temporarily locked. Please try again later."
    );
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!passwordMatches) {
    const failedAttempts =
      user.failedLoginAttempts + 1;

    if (failedAttempts >= MAX_LOGIN_ATTEMPTS) {
      const lockedUntil = new Date();
      lockedUntil.setMinutes(
        lockedUntil.getMinutes() + LOCKOUT_MINUTES
      );

      await prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          failedLoginAttempts: 0,
          lockedUntil,
        },
      });

      await createAuditLog({
        userId: user.id,
        action: "ACCOUNT_LOCKED",
        ipAddress: ipAddress ?? null,
        userAgent: userAgent ?? null,
      });

      throw new Error(
        "Account locked for 15 minutes due to multiple failed login attempts."
      );
    }

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        failedLoginAttempts: failedAttempts,
      },
    });

    await createAuditLog({
      userId: user.id,
      action: "LOGIN_FAILED",
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ?? null,
    });

    throw new Error("Invalid email or password.");
  }

  // Successful login - reset lock state
  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      failedLoginAttempts: 0,
      lockedUntil: null,
    },
  });

  const session = await createSession(
    user.id,
    rememberMe,
    ipAddress,
    userAgent
  );

  await createAuditLog({
    userId: user.id,
    action: "LOGIN_SUCCESS",
    ipAddress: ipAddress ?? null,
    userAgent: userAgent ?? null,
  });

  return {
    session,
    rememberMe,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    },
  };
}

export async function getCurrentUser(
  userId: string
) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      username: true,
      email: true,
      createdAt: true,
      isActive: true,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  return user;
}