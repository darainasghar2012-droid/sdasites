export async function sendEmail({ to, subject, html }) {
  if (!process.env.RESEND_API_KEY) return { configured: false };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "SDASites <onboarding@resend.dev>",
      to: [to],
      subject,
      html,
    }),
  });
  if (!response.ok) throw new Error(`Email delivery failed: ${await response.text()}`);
  return { configured: true };
}
