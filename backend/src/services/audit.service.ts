import prisma from "../config/prisma";

interface AuditLogInput {
  userId?: string | null;
  action: string;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export async function createAuditLog({
  userId,
  action,
  ipAddress,
  userAgent,
}: AuditLogInput) {
  await prisma.auditLog.create({
    data: {
      userId: userId ?? null,
      action,
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ?? null,
    },
  });
}