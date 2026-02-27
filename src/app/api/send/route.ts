import { EmailTemplate } from '../../(Components)/EmailTemplate';
import { NextResponse } from "next/server";
import { Resend } from 'resend';

export async function POST(request: Request) {
  const resend = new Resend("re_96QSfErG_9GZPJoHsCbSbynw9Goe35zZY");
  const response = await request.json();
  try {
    const { data, error } = await resend.emails.send({
      from: 'Thiru mangai <onboarding@resend.dev>',
      to: ['kvthirumangai2001@gmail.com'],
      subject: 'Hello world',
      react: EmailTemplate({ name: response.name,email:response.email,message:response.message }),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
  return NextResponse.json({ message: 'Hello from get.js!' })
}