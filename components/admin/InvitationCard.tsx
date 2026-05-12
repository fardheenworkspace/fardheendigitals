'use client';

import { Invitation } from '@/types/invitation';
import { format } from 'date-fns';
import { Eye, ExternalLink, Pencil, Trash2, Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';

const TEMPLATE_COLORS: Record<string, { bg: string; dot: string }> = {
  'emerald-elegance': { bg: 'bg-emerald-900', dot: 'bg-emerald-400' },
  'blush-romance':    { bg: 'bg-pink-300',    dot: 'bg-pink-500' },
  'golden-dusk':      { bg: 'bg-amber-700',   dot: 'bg-amber-400' },
  'midnight-glam':    { bg: 'bg-purple-950',  dot: 'bg-purple-400' },
  'rose-gold':        { bg: 'bg-rose-400',    dot: 'bg-rose-600' },
  'party-pop':        { bg: 'bg-yellow-400',  dot: 'bg-pink-500' },
  'celestial-blue':   { bg: 'bg-blue-950',    dot: 'bg-blue-400' },
  'olive-garden':     { bg: 'bg-lime-800',    dot: 'bg-lime-400' },
  'velvet-royal':     { bg: 'bg-rose-950',    dot: 'bg-amber-400' },
  'sunrise-fest':     { bg: 'bg-orange-500',  dot: 'bg-yellow-300' },
  'arctic-frost':     { bg: 'bg-blue-200',    dot: 'bg-blue-500' },
  'neon-night':       { bg: 'bg-slate-950',   dot: 'bg-cyan-400' },
  'saffron-mahal':    { bg: 'bg-orange-600',  dot: 'bg-yellow-300' },
};

const TEMPLATE_LABELS: Record<string, string> = {
  'emerald-elegance': 'Emerald Elegance',
  'blush-romance':    'Blush Romance',
  'golden-dusk':      'Golden Dusk',
  'midnight-glam':    'Midnight Glam',
  'rose-gold':        'Rose Gold',
  'party-pop':        'Party Pop',
  'celestial-blue':   'Celestial Blue',
  'olive-garden':     'Olive Garden',
  'velvet-royal':     'Velvet Royal',
  'sunrise-fest':     'Sunrise Fest',
  'arctic-frost':     'Arctic Frost',
  'neon-night':       'Neon Night',
  'saffron-mahal':    'Saffron Mahal',
};

const CATEGORY_BADGES: Record<string, string> = {
  wedding: 'bg-pink-100 text-pink-700',
  birthday: 'bg-yellow-100 text-yellow-700',
  engagement: 'bg-purple-100 text-purple-700',
  nikkah: 'bg-green-100 text-green-700',
  anniversary: 'bg-blue-100 text-blue-700',
};

export default function InvitationCard({ invitation, onDeleted }: {
  invitation: Invitation;
  onDeleted: (id: string) => void;
}) {
  const [deleting, setDeleting] = useState(false);
  const tColor = TEMPLATE_COLORS[invitation.templateId] || { bg: 'bg-gray-500', dot: 'bg-gray-400' };

  const handleDelete = async () => {
    if (!confirm(`Delete invitation for ${invitation.person1}?`)) return;
    setDeleting(true);
    const res = await fetch(`/api/invitations/${invitation._id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Deleted');
      onDeleted(invitation._id);
    } else {
      toast.error('Failed to delete');
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden group">
      {/* Color strip */}
      <div className={`h-2 ${tColor.bg}`} />

      <div className="p-5">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`text-xs font-semibold capitalize px-2.5 py-0.5 rounded-full ${CATEGORY_BADGES[invitation.category] || 'bg-gray-100 text-gray-500'}`}>
            {invitation.category}
          </span>
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${invitation.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
            {invitation.isPublished ? '● Live' : '○ Draft'}
          </span>
        </div>

        {/* Hero photo + names */}
        <div className="flex items-center gap-3 mb-3">
          {invitation.heroPhoto ? (
            <img src={invitation.heroPhoto} alt="" className="w-12 h-12 rounded-xl object-cover border border-gray-100 shrink-0" />
          ) : (
            <div className={`w-12 h-12 rounded-xl ${tColor.bg} opacity-60 shrink-0`} />
          )}
          <div className="min-w-0">
            <h3 className="font-bold text-gray-900 truncate text-base">
              {invitation.person1}{invitation.person2 ? ` & ${invitation.person2}` : ''}
            </h3>
            <p className="text-xs text-gray-400">{TEMPLATE_LABELS[invitation.templateId]}</p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1.5 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-gray-300 shrink-0" />
            <span>{format(new Date(invitation.eventDate), 'dd MMM yyyy')}</span>
            {invitation.eventTime && <span className="text-gray-300">·</span>}
            {invitation.eventTime && <span>{invitation.eventTime}</span>}
          </div>
          {invitation.venueName && (
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-gray-300 shrink-0" />
              <span className="truncate">{invitation.venueName}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Eye className="w-3.5 h-3.5 text-gray-300 shrink-0" />
            <span>{invitation.views} views</span>
            {invitation.rsvpEnabled && (
              <>
                <span className="text-gray-300">·</span>
                <span>{invitation.rsvps?.length || 0} RSVPs</span>
              </>
            )}
          </div>
        </div>

        <div className="h-px bg-gray-100 mb-4" />

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <a href={`/i/${invitation.shareId}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
            <ExternalLink className="w-3.5 h-3.5" />
            View
          </a>
          <Link href={`/admin/${invitation._id}/edit`}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-colors">
            <Pencil className="w-3.5 h-3.5" />
            Edit
          </Link>
          <button onClick={handleDelete} disabled={deleting}
            className="ml-auto flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-red-100 text-red-400 hover:bg-red-50 transition-colors disabled:opacity-40">
            <Trash2 className="w-3.5 h-3.5" />
            {deleting ? '...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
