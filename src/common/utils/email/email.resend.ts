import { EMAIL_FROM, RESEND_API_KEY } from "../../../config/config";

type ResendEmail = {
  to: string | string[];
  subject: string;
  html: string;
};

/**
 * Sends email through Resend's HTTPS API. This avoids SMTP connections, which
 * are commonly blocked or unreliable on cloud hosting platforms.
 */
export const sendResendEmail = async ({ to, subject, html }: ResendEmail) => {
  if (!RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  if (!EMAIL_FROM) {
    throw new Error("EMAIL_FROM is not configured");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
    }),
  });

  const payload: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    console.error("RESEND EMAIL FAILED:", payload);
    throw new Error(`Resend could not send the email (HTTP ${response.status})`);
  }

  console.log("EMAIL SENT THROUGH RESEND:", payload);
  return payload;
};
