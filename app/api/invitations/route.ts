import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';
import { generateShareId } from '@/lib/generateShareId';

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const invitations = await Invitation.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ invitations, total: invitations.length });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const body = await req.json();

  if (!body.shareId) {
    body.shareId = generateShareId(body.person1, body.person2);
  }

  const invitation = await Invitation.create(body);
  const shareUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/i/${invitation.shareId}`;

  return NextResponse.json({ invitation, shareUrl }, { status: 201 });
}
