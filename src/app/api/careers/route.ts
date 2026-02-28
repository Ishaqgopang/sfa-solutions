import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { prisma } from '@/lib/prisma';
import { getResend, ADMIN_EMAIL, FROM_EMAIL } from '@/lib/resend';
import { careersSchema } from '@/lib/validations';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Honeypot check
    if (formData.get('_gotcha')) {
      return NextResponse.json({ success: true });
    }

    const fields = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: (formData.get('phone') as string) || undefined,
      position: formData.get('position') as string,
      coverNote: (formData.get('coverNote') as string) || undefined,
    };

    const result = careersSchema.safeParse(fields);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const cvFile = formData.get('cv') as File | null;
    if (!cvFile || cvFile.size === 0) {
      return NextResponse.json({ error: 'CV file is required' }, { status: 400 });
    }
    if (cvFile.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File exceeds 10 MB limit' }, { status: 400 });
    }
    if (!ALLOWED_MIME_TYPES.includes(cvFile.type)) {
      return NextResponse.json({ error: 'Invalid file type. Use PDF, DOC, or DOCX' }, { status: 400 });
    }

    const blob = await put(cvFile.name, cvFile, { access: 'public' });

    const { name, email, phone, position, coverNote } = result.data;
    const application = await prisma.jobApplication.create({
      data: {
        name,
        email,
        phone,
        position,
        coverNote,
        cvUrl: blob.url,
        cvFilename: cvFile.name,
      },
    });

    getResend().emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Job Application: ${position} — ${name}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        <p><strong>Position:</strong> ${position}</p>
        ${coverNote ? `<p><strong>Cover Note:</strong></p><p>${coverNote.replace(/\n/g, '<br>')}</p>` : ''}
        <p><strong>CV:</strong> <a href="${blob.url}">${cvFile.name}</a></p>
        <hr>
        <p><small>Application ID: ${application.id}</small></p>
      `,
    }).catch(() => {
      // Email failure should not break the API response
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
