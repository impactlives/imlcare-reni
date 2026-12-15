import { Resend } from "resend";

// Server-only helper: import it from "use server" files, never from client components.

export type EmailSection = { title?: string; rows: [label: string, value: string][] };

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function toHtml(heading: string, intro: string, sections: EmailSection[]) {
  const body = sections
    .map(({ title, rows }) => `
      ${title ? `<h2 style="margin:28px 0 10px;font-size:16px;color:#3b1f6e">${escapeHtml(title)}</h2>` : `<div style="height:20px"></div>`}
      <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows.map(([label, value]) => `
          <tr>
            <td style="padding:8px 12px 8px 0;border-top:1px solid #eee;color:#666;vertical-align:top;width:40%">${escapeHtml(label)}</td>
            <td style="padding:8px 0;border-top:1px solid #eee;color:#111;white-space:pre-wrap">${escapeHtml(value || "Not provided")}</td>
          </tr>`).join("")}
      </table>`)
    .join("");
  return `<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#111">
    <h1 style="font-size:20px;margin:0 0 4px">${escapeHtml(heading)}</h1>
    <p style="margin:0;color:#666;font-size:14px">${escapeHtml(intro)}</p>
    ${body}
  </div>`;
}

function toText(heading: string, sections: EmailSection[]) {
  return [heading, ...sections.map(({ title, rows }) =>
    `\n${title ? `${title.toUpperCase()}\n` : ""}${rows.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n")}`,
  )].join("\n");
}

/** Sends a form submission to the team inbox. Returns false on failure; never logs the submitted content. */
export async function sendTeamEmail(options: {
  subject: string;
  heading: string;
  intro: string;
  sections: EmailSection[];
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("sendTeamEmail: RESEND_API_KEY is not set");
    return false;
  }
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.MAIL_FROM ?? "Impact Lives Care <onboarding@resend.dev>",
    to: process.env.MAIL_TO ?? "admin@imlcare.com",
    subject: options.subject,
    html: toHtml(options.heading, options.intro, options.sections),
    text: toText(options.heading, options.sections),
    ...(options.replyTo ? { replyTo: options.replyTo } : {}),
  });
  if (error) {
    console.error("sendTeamEmail: Resend error", error.name, error.message);
    return false;
  }
  return true;
}
