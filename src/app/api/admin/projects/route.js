import { NextResponse } from "next/server";
import { getSessionToken, verifySessionToken } from "../../../../lib/admin-auth";
import { listProjects } from "../../../../lib/project-store";

export async function GET(request) {
  if (!verifySessionToken(getSessionToken(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ projects: await listProjects() });
}
