import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getEmailTemplate } from '@/lib/email-template';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, firstName, lastName } = await request.json();

    const htmlContent = getEmailTemplate(
      `<h1>You're in, ${firstName}!</h1>
       <p>Welcome to the inner circle. You have successfully subscribed to the newsletter.</p>
       <p>Expect insights, trends, and resources delivered to your inbox weekly.</p>`,
      "Visit Website",
      "https://fahad.email"
    );

    // 1. Send Email
    await resend.emails.send({
      from: 'newsletter@fahad.email',
      to: [email],
      subject: 'Welcome to the inner circle',
      html: htmlContent,
    });

    // 2. Save Contact
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (audienceId) {
      await resend.contacts.create({
        email: email,
        firstName: firstName,
        lastName: lastName,
        unsubscribed: false,
        audienceId: audienceId,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}