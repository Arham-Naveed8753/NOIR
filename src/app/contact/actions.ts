"use server";

import { z } from "zod";
import {
  budgetOptions,
  MAX_MESSAGE,
  MAX_NAME,
  serviceOptions,
  startOptions,
} from "@/content/contact";
import { sendEmail } from "@/lib/email";

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

const enquirySchema = z.object({
  name: z.string().max(MAX_NAME).transform(oneLine).pipe(z.string().min(1)),
  service: z.array(z.enum(serviceOptions)).min(1).max(serviceOptions.length),
  budget: z.enum(budgetOptions).or(z.literal("")),
  when: z.enum(startOptions).or(z.literal("")),
  email: z.string().trim().max(254).pipe(z.email()),
  msg: z.string().max(MAX_MESSAGE).trim(),
  /** Hidden from people. Only bots fill it in. */
  website: z.string().max(1000),
});

export type SendResult = { ok: true } | { ok: false; reason: "email" | "failed" };

/** Check the contact form's answers and email them to the studio. Anyone can call this, so trust nothing. */
export async function sendEnquiry(input: unknown): Promise<SendResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    const badEmail = parsed.error.issues.some((issue) => issue.path[0] === "email");
    return { ok: false, reason: badEmail ? "email" : "failed" };
  }
  const { name, service, budget, when, email, msg, website } = parsed.data;
  // Let a bot think it worked
  if (website) {
    console.warn("Contact form: ignored a message that filled in the hidden field.");
    return { ok: true };
  }

  const sent = await sendEmail({
    subject: `New project: ${name}`,
    replyTo: email,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Needs: ${service.join(", ")}`,
      `Budget: ${budget || "Not given"}`,
      `Start: ${when || "Not given"}`,
      "",
      msg || "No message.",
    ].join("\n"),
  });
  return sent ? { ok: true } : { ok: false, reason: "failed" };
}
