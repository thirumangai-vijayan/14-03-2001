import { EmailTemplate } from '../../(Components)/EmailTemplate';
import { NextResponse } from "next/server";
import { Resend } from 'resend';

// Read env vars dynamically so Next.js/Turbopack can't inline them at build time.
function getEnv(name: string): string | undefined {
  return process.env[name];
}

// TEMPORARY diagnostic — visit /api/send in a browser to inspect env wiring.
// Remove this once email is confirmed working. It never exposes the actual key.
export async function GET() {
  const dynamicKey = getEnv("RESEND_API_KEY");
  const staticKey = process.env.RESEND_API_KEY;
  return NextResponse.json({
    buildMarker: "v3-marker",
    dynamicKeyLength: dynamicKey?.length ?? 0,
    staticKeyLength: staticKey?.length ?? 0,
    keyPrefix: dynamicKey ? dynamicKey.slice(0, 4) : null,
    resendRelatedEnvVars: Object.keys(process.env).filter((k) =>
      k.toUpperCase().includes("RESEND")
    ),
    vercelEnv: process.env.VERCEL_ENV ?? null,
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
  });
}

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are all required." },
      { status: 400 }
    );
  }

  const apiKey = getEnv("RESEND_API_KEY");
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured (missing RESEND_API_KEY)." },
      { status: 500 }
    );
  }
  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      // NOTE: `from` MUST be an address on a domain you have verified at
      // resend.com/domains. Until then, delivery to kvthirumangai2001@gmail.com
      // will be rejected by Resend. Replace with e.g. 'Portfolio <contact@yourdomain.com>'.
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['kvthirumangai2001@gmail.com'],
      replyTo: email,               // so "Reply" goes back to the visitor
      subject: `New enquiry from ${name}`,
      react: EmailTemplate({ name, email, message }),
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ message: "Email sent successfully", id: data?.id });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
