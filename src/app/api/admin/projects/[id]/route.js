import { NextResponse } from "next/server";
import { getSessionToken, verifySessionToken } from "../../../../../lib/admin-auth";
import { getProject, updateProject } from "../../../../../lib/project-store";
import { sendEmail } from "../../../../../lib/email";

export async function GET(request, context) {
  if (!verifySessionToken(getSessionToken(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const project = await getProject(id);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PATCH(request, context) {
  if (!verifySessionToken(getSessionToken(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const body = await request.json();
  const project = await getProject(id);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

  if (body.status) {
    const allowed = ["New", "Reviewing", "Proposal Sent", "Active", "Completed"];
    if (!allowed.includes(body.status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const changes = {};
  if (body.status) changes.status = body.status;
  if (typeof body.internal_notes === "string") changes.internal_notes = body.internal_notes;
  if (typeof body.reply === "string" && body.reply.trim()) {
    const message = { direction: "outbound", body: body.reply.trim(), created_at: new Date().toISOString() };
    changes.messages = [...(project.messages || []), message];
    await sendEmail({
      to: project.email,
      subject: `Reply from SDASites regarding ${project.service}`,
      html: `<p>Hi ${project.name},</p><p>${body.reply.replace(/\n/g, "<br>")}</p><p>SDASites</p>`,
    });
  }
  const updated = await updateProject(id, changes);
  return NextResponse.json({ project: updated });
}
