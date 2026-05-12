import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await connectDB();
  const invitation = await Invitation.findById(id).lean();
  if (!invitation) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ invitation });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await connectDB();
  const body = await req.json();
  body.updatedAt = new Date();

  const invitation = await Invitation.findByIdAndUpdate(id, body, { new: true }).lean();
  if (!invitation) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ invitation });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await connectDB();
  const invitation = await Invitation.findByIdAndDelete(id);
  if (!invitation) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ success: true });
}
