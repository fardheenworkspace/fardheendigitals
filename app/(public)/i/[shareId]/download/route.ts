import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ shareId: string }> }
) {
  const { shareId } = await params;

  await connectDB();
  const invitation = await Invitation.findOne({ shareId, isPublished: true });
  if (!invitation) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const url = `${BASE_URL}/i/${shareId}?print=true`;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.waitForNetworkIdle({ idleTime: 1000 });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' },
    });

    const names = invitation.person2
      ? `${invitation.person1}-${invitation.person2}`
      : invitation.person1;
    const filename = `${names.toLowerCase().replace(/\s+/g, '-')}-invitation.pdf`;

    return new NextResponse(Buffer.from(pdf) as unknown as BodyInit, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } finally {
    await browser.close();
  }
}
