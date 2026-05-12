import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import InvitationForm from '@/components/admin/InvitationForm';
import { Toaster } from 'react-hot-toast';

export default async function CreatePage() {
  const session = await auth();
  if (!session) redirect('/admin/login');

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
            <h1 className="text-base font-semibold text-gray-800 truncate">Create Invitation</h1>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <InvitationForm />
      </main>
    </div>
  );
}
