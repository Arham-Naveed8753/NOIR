import "server-only";

interface Email {
  subject: string;
  text: string;
  /** Who a reply goes to. */
  replyTo: string;
}

/** Email the studio through Resend. Returns whether Resend accepted it. Settings are in `.env.example`. */
export async function sendEmail({ subject, text, replyTo }: Email) {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM, RESEND_URL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form: not sent. Set RESEND_API_KEY, CONTACT_TO and CONTACT_FROM.");
    return false;
  }
  try {
    const res = await fetch(RESEND_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Contact form: Resend said ${res.status}.`, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return false;
  }
}
