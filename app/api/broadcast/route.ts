import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getEmailTemplate } from '../../../lib/email-template';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { subject, message, password } = await request.json();

    // 1. Check Security
    if (password !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Get All Contacts
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!audienceId) return NextResponse.json({ error: "No Audience ID" }, { status: 500 });

    // FIX 1: We add "as any" here to stop TypeScript from complaining about the data structure
    const contactsResponse = await resend.contacts.list({ audienceId }) as any;
    
    if (!contactsResponse.data || contactsResponse.data.length === 0) {
      return NextResponse.json({ error: "No contacts found" }, { status: 400 });
    }

    // 3. Prepare the HTML
    const htmlContent = getEmailTemplate(message, "Read More", "https://fahad.email");

    // 4. Send the Emails
    // FIX 2: We add "(contact: any)" to fix the "Implicit Any" error
    const emailPromises = contactsResponse.data.map((contact: any) => {
        if (contact.email) {
            return resend.emails.send({
                from: 'newsletter@fahad.email',
                to: contact.email,
                subject: subject,
                html: htmlContent,
            });
        }
    });

    await Promise.all(emailPromises);

    return NextResponse.json({ success: true, count: contactsResponse.data.length });

  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}