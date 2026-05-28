import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? '';
  const phone = body.phone?.trim() ?? '';
  const email = body.email?.trim() ?? '';
  const message = body.message?.trim() ?? '';

  if (name.length < 2) {
    return NextResponse.json(
      { error: 'Please provide your full name.' },
      { status: 422 },
    );
  }
  if (phone.length < 7) {
    return NextResponse.json(
      { error: 'Please provide a valid phone number.' },
      { status: 422 },
    );
  }
  if (email && !isValidEmail(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 422 },
    );
  }
  if (message.length < 5) {
    return NextResponse.json(
      { error: 'Please add a short message about what you are looking for.' },
      { status: 422 },
    );
  }

  /*
   * Demo mode: log the lead. In the full system this will:
   *   1. Persist to Supabase (`leads` table with RLS).
   *   2. Send a notification email via Resend.
   *   3. Push a WhatsApp Business API notification to the dealership.
   */
  // eslint-disable-next-line no-console
  console.log('[E\'M CAR DEALS] New lead:', { name, phone, email, message });

  return NextResponse.json(
    {
      ok: true,
      message: 'Thank you — we will be in touch shortly.',
    },
    { status: 200 },
  );
}
