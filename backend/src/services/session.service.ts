import { v4 as uuid } from "uuid";
import prisma from "../config/prisma";

const DEFAULT_SESSION_DAYS = 1;
const REMEMBER_ME_DAYS = 30;

export async function createSession(
  userId: string,
  rememberMe = false,
  ipAddress?: string,
  userAgent?: string
) {
  const sessionToken = uuid();

  const sessionDays = rememberMe
    ? REMEMBER_ME_DAYS
    : DEFAULT_SESSION_DAYS;

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + sessionDays);

  const session = await prisma.session.create({
    data: {
      sessionToken,
      userId,
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ?? null,
      expiresAt,
    },
  });

  return session;
}