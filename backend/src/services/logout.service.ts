import prisma from "../config/prisma";
import { createAuditLog } from "./audit.service";

export async function logout(
  sessionToken: string,
  ipAddress?: string,
  userAgent?: string
) {
  const session = await prisma.session.findUnique({
    where: {
      sessionToken,
    },
  });

  if (!session) {
    return;
  }

  await createAuditLog({
    userId: session.userId,
    action: "LOGOUT",
    ipAddress: ipAddress ?? null,
    userAgent: userAgent ?? null,
  });

  await prisma.session.delete({
    where: {
      id: session.id,
    },
  });
}