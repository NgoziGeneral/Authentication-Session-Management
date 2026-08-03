import bcrypt from "bcrypt";

import prisma from "../config/prisma";

import { createAuditLog } from "./audit.service";

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
  currentSessionToken: string
) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const validPassword =
    await bcrypt.compare(
      currentPassword,
      user.passwordHash
    );

  if (!validPassword) {
    throw new Error(
      "Current password is incorrect."
    );
  }

  const samePassword =
    await bcrypt.compare(
      newPassword,
      user.passwordHash
    );

  if (samePassword) {
    throw new Error(
      "New password must be different from the current password."
    );
  }

  const passwordHash =
    await bcrypt.hash(newPassword, 12);

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      passwordHash,
    },
  });

  await prisma.session.deleteMany({
    where: {
      userId,
      NOT: {
        sessionToken:
          currentSessionToken,
      },
    },
  });

  await createAuditLog({
    userId,
    action: "PASSWORD_CHANGED",
  });

  return {
    message:
      "Password changed successfully.",
  };
}