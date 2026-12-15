"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "./actions";

type Status = "idle" | "sending" | "sent" | "error" | "invalid";

const linkClass = "rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const result = await submitContact({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
    }).catch(() => ({ ok: false as const, error: "send-failed" as const }));
    if (result.ok) {
      form.reset();
      setStatus("sent");
    } else {
      setStatus(result.error === "invalid" ? "invalid" : "error");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <div className="space-y-2.5">
        <Label htmlFor="contact-name" className="text-foreground">Full Name</Label>
        <Input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={150} placeholder="Your full name" className="h-12 rounded-xl px-4 text-base" />
      </div>
      <div className="space-y-2.5">
        <Label htmlFor="contact-email" className="text-foreground">Email</Label>
        <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="h-12 rounded-xl px-4 text-base" />
      </div>
      <div className="space-y-2.5">
        <Label htmlFor="contact-phone" className="text-foreground">Phone <span className="font-normal text-muted-foreground">(optional)</span></Label>
        <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={50} placeholder="Your phone number" className="h-12 rounded-xl px-4 text-base" />
      </div>
      <div className="space-y-2.5">
        <Label htmlFor="contact-message" className="text-foreground">Message</Label>
        <Textarea id="contact-message" name="message" required maxLength={2000} rows={5} placeholder="How can we help you?" className="min-h-36 resize-y rounded-xl px-4 py-3 text-base" />
      </div>
      <Button type="submit" variant="emphasis" disabled={sending} className="h-12 w-full gap-3 rounded-xl px-7 sm:w-auto">
        {sending ? "Sending…" : "Send Message"} <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
      <div role="status" className="text-sm leading-relaxed">
        {status === "sent" && (
          <p className="flex items-start gap-2 text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            Thank you. Your message has been sent, and our team will get back to you soon.
          </p>
        )}
        {status === "invalid" && <p className="text-destructive">Please check your details and try again.</p>}
        {status === "error" && (
          <p className="text-destructive">
            Sorry, we couldn&apos;t send your message. Please try again, or email us at <a href="mailto:admin@imlcare.com" className={linkClass}>admin@imlcare.com</a>.
          </p>
        )}
      </div>
    </form>
  );
}
