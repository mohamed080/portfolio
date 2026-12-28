import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contactSchema, HONEYPOT_FIELD, MIN_FILL_TIME_MS } from "@/lib/contact-schema";

const resend = new Resend(process.env.RESEND_API_KEY);
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "mohayman080@gmail.com";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Spam: honeypot filled, or submitted faster than a human could type.
  // Answer 200 so bots get no signal, but send nothing.
  const honeypot = body[HONEYPOT_FIELD];
  const startedAt = Number(body.startedAt);
  // A real visitor always focuses a field first, so a missing timestamp means a script.
  const tooFast = !Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < MIN_FILL_TIME_MS;
  if ((typeof honeypot === "string" && honeypot.trim() !== "") || tooFast) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: parsed.error.issues.map((i) => i.path.join(".")) },
      { status: 400 },
    );
  }

  const { name, email, subject, message } = parsed.data;
  // Strip line breaks so user input can't inject email headers.
  const safeSubject = subject.replace(/[\r\n]+/g, " ");

  try {
    // Plain text only: user input is never interpreted as HTML.
    const { data, error } = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>", // Use a verified domain later
      to: CONTACT_TO_EMAIL,
      subject: `New Message: ${safeSubject}`,
      replyTo: email,
      text: [
        "New Contact Form Submission",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${safeSubject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    // The Resend SDK reports failures in `error` instead of throwing.
    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Email delivery failed" }, { status: 502 });
    }

    return NextResponse.json({ id: data?.id });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
