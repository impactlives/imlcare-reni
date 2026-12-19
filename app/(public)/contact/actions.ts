"use server";

import { z } from "zod";
import { sendTeamEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(150),
  email: z.email().trim().max(254),
  phone: z.string().trim().max(50),
  message: z.string().trim().min(1).max(2000),
});

export type ContactInput = z.input<typeof contactSchema>;
export type SubmitContactResult = { ok: true } | { ok: false; error: "invalid" | "send-failed" };

export async function submitContact(input: ContactInput): Promise<SubmitContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { name, email, phone, message } = parsed.data;
  const sent = await sendTeamEmail({
    senderName: "IML Website Enquiries",
    subject: `Website enquiry from ${name}`,
    heading: "New website enquiry",
    intro: "Sent through the Contact form on the website. Reply to this email to answer them directly.",
    replyTo: email,
    sections: [
      { rows: [["Full Name", name], ["Email", email], ["Phone", phone]] },
      { title: "Message", rows: [["Message", message]] },
    ],
  });
  return sent ? { ok: true } : { ok: false, error: "send-failed" };
}
