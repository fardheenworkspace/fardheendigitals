import { auth } from '@/auth';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { connectDB } from '@/lib/db';
import { Invitation } from '@/lib/models/Invitation';
import InvitationForm from '@/components/admin/InvitationForm';
import { Toaster } from 'react-hot-toast';

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) redirect('/admin/login');

  const { id } = await params;
  await connectDB();
  const raw = await Invitation.findById(id).lean();
  if (!raw) notFound();

  const invitation = JSON.parse(JSON.stringify(raw));

  return (
    <div className="min-h-screen" style={{ background: '#F8F7FF' }}>
      <Toaster position="top-right" />
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 sm:gap-3 min-w-0">
          <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 text-sm transition-colors shrink-0">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden xs:inline">Dashboard</span>
          </Link>
          <span className="text-gray-200 shrink-0">/</span>
          <div className="flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
            <h1 className="text-base font-semibold text-gray-800 truncate">
              Edit — {invitation.person1}{invitation.person2 ? ` & ${invitation.person2}` : ''}
            </h1>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <InvitationForm isEdit invitation={invitation} />
      </main>
    </div>
  );
}
