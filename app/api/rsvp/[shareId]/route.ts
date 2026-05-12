import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';

export async function POST(req: NextRequest, { params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params;
  await connectDB();

  const invitation = await Invitation.findOne({ shareId, isPublished: true });
  if (!invitation) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (!invitation.rsvpEnabled) {
    return NextResponse.json({ error: 'RSVP is disabled' }, { status: 400 });
  }

  const body = await req.json();
  invitation.rsvps.push({
    name: body.name,
    attending: body.attending,
    message: body.message || '',
    guests: body.guests || 1,
    createdAt: new Date(),
  });
  await invitation.save();

  return NextResponse.json({ success: true });
}
