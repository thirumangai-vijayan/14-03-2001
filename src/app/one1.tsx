import type { NextApiRequest, NextApiResponse } from 'next'
 
type ResponseData = {
  message: string
}
 
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method === 'POST') {
    // Process a POST request
    res.status(200).json({ message: 'Hello from Next.js!' })
  } else {
    // Handle any other HTTP method
    res.status(200).json({ message: 'Hello from Next.js!' })
  }
}

// import { EmailTemplate } from '../../(Components)/EmailTemplate';
import { Resend } from 'resend';
// import type { Request } from 'next/server'

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

// export async function POST(request: Request,{ params }: { params: Promise<{ name: string,email: string,message: string }>}) {
export async function POST(request: Request) {
  const data = await request.json();
  return new Response(JSON.stringify({ success: true }), { status: 200 });
  // const { name,email,message } = await params
  // try {
  //   console.log(name,email,message);
  // //   const { data, error } = await resend.emails.send({
  // //     from: 'Thiru mangai <onboarding@resend.dev>',
  // //     to: ['@gmail.com'],
  // //     subject: 'Hello world',
  // //     react: EmailTemplate({ name: name,email:email,message:message }),
  // //   });

  // //   if (error) {
  // //     return Response.json({ error }, { status: 500 });
  // //   }

  //   return Response.json({ name,email,message });
  // } catch (error) {
  //   return Response.json({ error }, { status: 500 });
  // }
}