import prisma from "../config/prisma";

export async function getUserAuditLogs(
  userId: string
) {
  return prisma.auditLog.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });
}