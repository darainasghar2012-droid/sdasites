import crypto from "node:crypto";

const COOKIE_NAME = "sdasites_admin";

export function verifyCredentials(email, password) {
  const expectedEmail = process.env.ADMIN_EMAIL || "SDASites@gmail.com";
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword) return false;

  const emailBuffer = Buffer.from(email.trim().toLowerCase());
  const expectedEmailBuffer = Buffer.from(expectedEmail.trim().toLowerCase());
  const passwordBuffer = Buffer.from(password);
  const expectedPasswordBuffer = Buffer.from(expectedPassword);
  const emailMatches =
    emailBuffer.length === expectedEmailBuffer.length &&
    crypto.timingSafeEqual(emailBuffer, expectedEmailBuffer);
  const passwordMatches =
    passwordBuffer.length === expectedPasswordBuffer.length &&
    crypto.timingSafeEqual(passwordBuffer, expectedPasswordBuffer);
  return emailMatches && passwordMatches;
}

export function createSessionToken() {
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error("SESSION_SECRET is not configured");
  const expires = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const payload = Buffer.from(JSON.stringify({ expires })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  if (signature.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try {
    const { expires } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return expires > Date.now();
  } catch {
    return false;
  }
}

export function getSessionToken(request) {
  return request.cookies.get(COOKIE_NAME)?.value;
}

export function sessionCookie(token) {
  return {
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}
