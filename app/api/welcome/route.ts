import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    const data = await resend.emails.send({
      from: 'newsletter@fahad.email', // Sending from the newsletter address
      to: [email],
      subject: 'Welcome to the inner circle!',
      html: `
        <h1>You're in, ${name}!</h1>
        <p>Thanks for verifying. You will now receive weekly updates.</p>
        <p>See you soon,</p>
        <p>Fahad</p>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}