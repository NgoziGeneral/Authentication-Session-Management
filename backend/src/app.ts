import "dotenv/config";

import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";
import sessionRoutes from "./routes/session.routes";
import csrfRoutes from "./routes/csrf.routes";
import passwordResetRoutes from "./routes/passwordReset.routes";
import auditLogRoutes from "./routes/auditLog.routes";

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

app.get("/", (_req, res) => {
  res.json({
    message: "Secure Portal Backend Running",
    environment: process.env.NODE_ENV,
  });
});

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

app.use("/api/auth", authRoutes);

app.use("/api/auth", passwordResetRoutes);

app.use("/api/sessions", sessionRoutes);

app.use("/api/csrf", csrfRoutes);

app.use("/api/audit-logs", auditLogRoutes);

export default app;