import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getEmailTemplate } from '@/lib/email-template'; // Import the design

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Use the template function
    const htmlContent = getEmailTemplate(
      `<p>You are one step away. Here is your verification code to join the list:</p>
       <h2 style="text-align: center; font-size: 32px; letter-spacing: 5px; color: #60a5fa; margin: 20px 0;">${code}</h2>
       <p>If you didn't request this, you can safely ignore this email.</p>`,
      "Verify Now",
      "https://fahad.email" // Just a dummy link for the button visual
    );

    const data = await resend.emails.send({
      from: 'verify@fahad.email',
      to: [email],
      subject: 'Your Verification Code',
      html: htmlContent,
    });

    if (data.error) return NextResponse.json({ error: data.error }, { status: 500 });
    return NextResponse.json({ success: true, signature: code });

  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}