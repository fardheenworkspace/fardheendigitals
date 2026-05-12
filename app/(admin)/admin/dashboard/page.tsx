import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';
import DashboardClient from './DashboardClient';

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect('/admin/login');

  await connectDB();
  const rawInvitations = await Invitation.find({}).sort({ createdAt: -1 }).lean();
  const invitations = JSON.parse(JSON.stringify(rawInvitations));

  const totalViews = invitations.reduce((sum: number, inv: { views?: number }) => sum + (inv.views || 0), 0);

  return <DashboardClient invitations={invitations} totalViews={totalViews} />;
}
