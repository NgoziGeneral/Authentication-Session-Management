import prisma from "../config/prisma";

export async function getUserSessions(userId: string) {
  return prisma.session.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      ipAddress: true,
      userAgent: true,
      createdAt: true,
      expiresAt: true,
    },
  });
}

export async function revokeSession(
  sessionId: string,
  userId: string
) {
  const session = await prisma.session.findFirst({
    where: {
      id: sessionId,
      userId,
    },
  });

  if (!session) {
    throw new Error("Session not found.");
  }

  await prisma.session.delete({
    where: {
      id: sessionId,
    },
  });

  return {
    message: "Session revoked successfully.",
  };
}

export async function revokeOtherSessions(
  currentSessionToken: string,
  userId: string
) {
  const currentSession = await prisma.session.findUnique({
    where: {
      sessionToken: currentSessionToken,
    },
  });

  if (!currentSession) {
    throw new Error("Current session not found.");
  }

  await prisma.session.deleteMany({
    where: {
      userId,
      NOT: {
        id: currentSession.id,
      },
    },
  });

  return {
    message: "All other sessions revoked.",
  };
}