import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

export async function POST(request) {
  let password = '';

  try {
    const body = await request.json();
    password = typeof body?.password === 'string' ? body.password : '';
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const expected = process.env.ADMIN_SECRET_PASSWORD ?? '';
  const received = Buffer.from(password);
  const secret = Buffer.from(expected);
  const matches =
    expected.length > 0 &&
    received.length === secret.length &&
    timingSafeEqual(received, secret);

  if (!matches) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
