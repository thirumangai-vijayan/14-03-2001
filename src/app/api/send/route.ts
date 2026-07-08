import { EmailTemplate } from '../../(Components)/EmailTemplate';
import { NextResponse } from "next/server";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are all required." },
      { status: 400 }
    );
  }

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
