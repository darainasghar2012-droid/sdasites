import { NextResponse } from "next/server";
import { createProject } from "../../../lib/project-store";
import { sendEmail } from "../../../lib/email";

export async function POST(request) {
  try {
    const form = await request.formData();
    if (String(form.get("website") || "").trim()) {
      return NextResponse.json({ ok: true });
    }

    const name = String(form.get("name") || "").trim();
    const business = String(form.get("business") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const service = String(form.get("service") || "").trim();
    const budget = String(form.get("budget") || "").trim();
    const details = String(form.get("details") || "").trim();

    if (!name || !email || !service || !details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please complete all required fields with a valid email address." }, { status: 400 });
    }

    const project = await createProject({
      name,
      business,
      email,
      phone,
      service,
      budget,
      details,
    });

    const adminEmail = process.env.ADMIN_EMAIL || "SDASites@gmail.com";
    await sendEmail({
      to: email,
      subject: "We received your project enquiry",
      html: `<p>Hi ${name},</p><p>Thank you for contacting SDASites. We received your project enquiry and will reply soon.</p><p><strong>Project summary:</strong><br>${details.replace(/\n/g, "<br>")}</p>`,
    });
    await sendEmail({
      to: adminEmail,
      subject: `New project enquiry from ${name}`,
      html: `<p><strong>New SDASites enquiry</strong></p><p>Name: ${name}<br>Business: ${business || "Not provided"}<br>Email: ${email}<br>Phone: ${phone || "Not provided"}<br>Service: ${service}<br>Budget: ${budget || "Not provided"}</p><p>${details.replace(/\n/g, "<br>")}</p>`,
    });

    return NextResponse.json({ ok: true, id: project.id });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json({ error: "The enquiry could not be submitted. Please try again." }, { status: 500 });
  }
}
