import { NextResponse } from "next/server";
import { createSessionToken, sessionCookie, verifyCredentials } from "../../../../lib/admin-auth";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!verifyCredentials(String(body.email || ""), String(body.password || ""))) {
      return NextResponse.json({ error: "Invalid login details." }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set(sessionCookie(createSessionToken()));
    return response;
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json({ error: "Login could not be completed." }, { status: 500 });
  }
}
