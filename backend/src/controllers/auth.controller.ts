import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/auth.service";

import { logout } from "../services/logout.service";

export async function register(
  req: Request,
  res: Response
) {
  try {
    const result = await registerUser(
      req.body,
      req.ip,
      req.get("user-agent")
    );

    res.status(201).json({
      message: "User registered successfully.",
      user: result,
    });
  } catch (error: any) {
    res.status(400).json({
      error: error.message,
    });
  }
}

export async function login(
  req: Request,
  res: Response
) {
  try {
    const result = await loginUser(
      req.body,
      req.ip,
      req.get("user-agent")
    );

    res.cookie("session", result.session.sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: result.rememberMe
        ? 1000 * 60 * 60 * 24 * 30
        : 1000 * 60 * 60 * 24,
    });

    res.status(200).json({
      message: "Login successful.",
      user: result.user,
    });
  } catch (error: any) {
    res.status(401).json({
      error: error.message,
    });
  }
}

export async function me(
  req: Request,
  res: Response
) {
  try {
    const user = await getCurrentUser(req.userId!);

    res.status(200).json(user);
  } catch (error: any) {
    res.status(401).json({
      error: error.message,
    });
  }
}

export async function logoutUser(
  req: Request,
  res: Response
) {
  try {
    const sessionToken = req.cookies.session;

    if (sessionToken) {
      await logout(
        sessionToken,
        req.ip,
        req.get("user-agent")
      );
    }

    res.clearCookie("session");

    res.status(200).json({
      message: "Logout successful.",
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
}