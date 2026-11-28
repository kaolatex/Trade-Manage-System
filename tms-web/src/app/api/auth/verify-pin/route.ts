import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as { pin?: unknown } | null;
    const inputPin = typeof body?.pin === 'string' ? body.pin.trim() : '';

    if (!/^\d{6}$/.test(inputPin)) {
      return NextResponse.json({ ok: false, configured: true }, { status: 400 });
    }

    const expectedPin = process.env.TMS_QUICK_PIN?.trim() ?? '';
    if (!/^\d{6}$/.test(expectedPin)) {
      return NextResponse.json(
        { ok: false, configured: false, error: 'TMS_QUICK_PIN is not configured on server' },
        { status: 503 },
      );
    }

    const inputBuf = Buffer.from(inputPin, 'utf8');
    const expectedBuf = Buffer.from(expectedPin, 'utf8');
    const isMatch =
      inputBuf.length === expectedBuf.length && timingSafeEqual(inputBuf, expectedBuf);

    if (!isMatch) {
      return NextResponse.json({ ok: false, configured: true }, { status: 401 });
    }

    return NextResponse.json({ ok: true, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, configured: true }, { status: 400 });
  }
}
