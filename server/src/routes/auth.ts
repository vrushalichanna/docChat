import bcrypt from "bcrypt";
import { Router } from "express";
import { type AuthedRequest, clearAuthCookie, requireAuth, setAuthCookie, signToken } from "../auth.js";
import { User } from "../models/User.js";

const router = Router();
const BCRYPT_COST = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readCredentials(body: unknown): { email: string; password: string } | { error: string } {
  if (typeof body !== "object" || body === null) {
    return { error: "Email and password are required" };
  }
  const record = body as { email?: unknown; password?: unknown };
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const password = typeof record.password === "string" ? record.password : "";

  if (!email || !password) {
    return { error: "Email and password are required" };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { error: "Enter a valid email address" };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" };
  }
  return { email, password };
}

router.post("/signup", async (req, res) => {
  const credentials = readCredentials(req.body);
  if ("error" in credentials) {
    res.status(400).json({ error: credentials.error });
    return;
  }

  const passwordHash = await bcrypt.hash(credentials.password, BCRYPT_COST);

  try {
    const user = await User.create({
      email: credentials.email,
      passwordHash,
    });
    setAuthCookie(res, signToken(user.id));
    res.status(201).json({ id: user.id, email: user.email });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({ error: "An account with that email already exists" });
      return;
    }
    console.error("Signup failed");
    res.status(500).json({ error: "Could not create account" });
  }
});

router.post("/login", async (req, res) => {
  const credentials = readCredentials(req.body);
  if ("error" in credentials) {
    res.status(400).json({ error: credentials.error });
    return;
  }

  const user = await User.findOne({ email: credentials.email });
  const passwordMatches = user
    ? await bcrypt.compare(credentials.password, user.passwordHash)
    : false;

  if (!user || !passwordMatches) {
    res.status(401).json({ error: "Email or password is incorrect" });
    return;
  }

  setAuthCookie(res, signToken(user.id));
  res.json({ id: user.id, email: user.email });
});

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById((req as AuthedRequest).userId).select("email");
  if (!user) {
    clearAuthCookie(res);
    res.status(401).json({ error: "Not signed in" });
    return;
  }
  res.json({ id: user.id, email: user.email });
});

export default router;
