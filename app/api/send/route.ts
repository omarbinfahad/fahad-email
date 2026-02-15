import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    console.log(`Attempting to send email to ${email}...`);

    const data = await resend.emails.send({
      // Use the default Resend sender until you verify your domain
      from: 'onboarding@resend.dev', 
      to: [email],
      subject: 'Action Required: Verify your email',
      html: `
        <h2>Hi ${name},</h2>
        <p>Please verify your email to join the newsletter.</p>
        <p>
          <a href="http://localhost:3000/confirm?email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}">
            Verify Email
          </a>
        </p>
      `,
    });

    if (data.error) {
      console.error("Resend Error:", data.error);
      return NextResponse.json({ error: data.error }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error }, { status: 500 });
  }
}