'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { Plus, Eye, LogOut, LayoutGrid, Sparkles } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import InvitationCard from '@/components/admin/InvitationCard';
import { Invitation } from '@/types/invitation';

const CATEGORY_COLORS: Record<string, string> = {
  wedding: 'bg-pink-50 text-pink-600',
  birthday: 'bg-yellow-50 text-yellow-600',
  engagement: 'bg-purple-50 text-purple-600',
  nikkah: 'bg-green-50 text-green-600',
  anniversary: 'bg-blue-50 text-blue-600',
};

export default function DashboardClient({ invitations: initial, totalViews }: {
  invitations: Invitation[];
  totalViews: number;
}) {
  const [invitations, setInvitations] = useState(initial);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? invitations : invitations.filter(i => i.category === filter);
  const categories = ['all', ...Array.from(new Set(invitations.map(i => i.category)))];

  return (
    <div className="min-h-screen" style={{ background: '#F8F7FF' }}>
      <Toaster position="top-right" />

      {/* Top Bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-5 h-5 text-indigo-500 shrink-0" />
            <span className="text-lg sm:text-xl font-bold text-gray-900 truncate">fardheendigitals</span>
            <span className="text-gray-300 mx-1 hidden sm:inline">·</span>
            <span className="text-sm text-gray-400 hidden sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link href="/admin/create"
              className="flex items-center gap-1.5 sm:gap-2 bg-indigo-600 text-white px-3 sm:px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Invitation</span>
            </Link>
            <button onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 text-sm transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {[
            { label: 'Total', value: invitations.length, icon: <LayoutGrid className="w-5 h-5 text-indigo-400" />, bg: 'bg-indigo-50' },
            { label: 'Total Views', value: totalViews, icon: <Eye className="w-5 h-5 text-sky-400" />, bg: 'bg-sky-50' },
            { label: 'Published', value: invitations.filter(i => i.isPublished).length, icon: <Sparkles className="w-5 h-5 text-green-400" />, bg: 'bg-green-50' },
            { label: 'Drafts', value: invitations.filter(i => !i.isPublished).length, icon: <Plus className="w-5 h-5 text-orange-400" />, bg: 'bg-orange-50' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${s.bg}`}>{s.icon}</div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all border ${
                  filter === cat
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-gray-200">
            <Sparkles className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400">No invitations yet.</p>
            <Link href="/admin/create" className="text-indigo-500 hover:underline text-sm mt-1 inline-block">
              Create your first invitation →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map(inv => (
              <InvitationCard key={inv._id} invitation={inv} onDeleted={id => setInvitations(p => p.filter(i => i._id !== id))} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
