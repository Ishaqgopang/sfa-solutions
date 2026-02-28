import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getResend, ADMIN_EMAIL, FROM_EMAIL } from '@/lib/resend';
import { contactSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body.botcheck) {
      return NextResponse.json({ success: true }); // silent accept for bots
    }

    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, phone, practiceName, specialty, message } = result.data;

    const submission = await prisma.contactSubmission.create({
      data: { name, email, phone, practiceName, specialty, message },
    });

    // Send notification email (non-blocking — don't fail the request if email fails)
    getResend().emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Contact Inquiry from ${name}`,
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        ${practiceName ? `<p><strong>Practice:</strong> ${practiceName}</p>` : ''}
        ${specialty ? `<p><strong>Specialty:</strong> ${specialty}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Submission ID: ${submission.id}</small></p>
      `,
    }).catch(() => {
      // Email failure should not break the API response
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
