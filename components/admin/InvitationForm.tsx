'use client';

import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import * as RadixSwitch from '@radix-ui/react-switch';
import { SingleUploader, MultiUploader, AudioUploader } from './MediaUploader';
import { generateShareId } from '@/lib/generateShareId';
import { Invitation } from '@/types/invitation';

const eventSchema = z.object({
  name: z.string().min(1, 'Event name required'),
  date: z.string().min(1, 'Date required'),
  time: z.string().optional(),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  venueMapUrl: z.string().optional(),
});

const schema = z.object({
  shareId: z.string().min(1, 'Share ID is required'),
  templateId: z.enum(['emerald-elegance', 'blush-romance', 'golden-dusk', 'midnight-glam', 'rose-gold', 'party-pop', 'celestial-blue', 'olive-garden', 'velvet-royal', 'sunrise-fest', 'arctic-frost', 'neon-night', 'saffron-mahal']),
  category: z.enum(['wedding', 'birthday', 'engagement', 'nikkah', 'anniversary']),
  person1: z.string().min(1, 'Required'),
  person2: z.string().optional(),
  person1Photo: z.string().optional(),
  person2Photo: z.string().optional(),
  person1Father: z.string().optional(),
  person1Mother: z.string().optional(),
  person2Father: z.string().optional(),
  person2Mother: z.string().optional(),
  eventDate: z.string().min(1, 'Event date is required'),
  eventTime: z.string().optional(),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  venueMapUrl: z.string().optional(),
  events: z.array(eventSchema).optional(),
  customMessage: z.string().optional(),
  coupleStory: z.string().optional(),
  heroPhoto: z.string().optional(),
  photos: z.array(z.string()).optional(),
  videoUrl: z.string().optional(),
  musicUrl: z.string().optional(),
  rsvpEnabled: z.boolean(),
  rsvpDeadline: z.string().optional(),
  isPublished: z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  isEdit?: boolean;
  invitation?: Invitation;
}

const input = 'w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white';
const label = 'block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1';
const err = 'text-red-500 text-xs mt-1';

const TEMPLATES = [
  { id: 'emerald-elegance', label: 'Emerald Elegance', color: 'bg-emerald-900',  desc: 'Dark luxury · Weddings' },
  { id: 'blush-romance',    label: 'Blush Romance',    color: 'bg-pink-300',     desc: 'Soft pink · Engagements' },
  { id: 'golden-dusk',      label: 'Golden Dusk',      color: 'bg-amber-700',    desc: 'Warm ivory · Indian' },
  { id: 'midnight-glam',    label: 'Midnight Glam',    color: 'bg-purple-950',   desc: 'Glassmorphic · Weddings' },
  { id: 'rose-gold',        label: 'Rose Gold',        color: 'bg-rose-400',     desc: 'Elegant split · Engagements' },
  { id: 'party-pop',        label: 'Party Pop',        color: 'bg-yellow-400',   desc: 'Neon vibrant · Birthdays' },
  { id: 'celestial-blue',   label: 'Celestial Blue',   color: 'bg-blue-950',     desc: 'Deep space · Weddings' },
  { id: 'olive-garden',     label: 'Olive Garden',     color: 'bg-lime-800',     desc: 'Botanical · Weddings' },
  { id: 'velvet-royal',     label: 'Velvet Royal',     color: 'bg-rose-950',     desc: 'Ornate gold · Nikkah' },
  { id: 'sunrise-fest',     label: 'Sunrise Fest',     color: 'bg-orange-500',   desc: 'Radiant · Anniversaries' },
  { id: 'arctic-frost',     label: 'Arctic Frost',     color: 'bg-blue-200',     desc: 'Frosted glass · Minimal' },
  { id: 'neon-night',       label: 'Neon Night',       color: 'bg-slate-950',    desc: 'Neon glow · Parties' },
  { id: 'saffron-mahal',    label: 'Saffron Mahal',    color: 'bg-orange-600',   desc: 'Indian palace · Nikkah' },
];

function SwitchField({ control, name, label: lbl, desc }: {
  control: ReturnType<typeof useForm<FormData>>['control'];
  name: 'rsvpEnabled' | 'isPublished';
  label: string;
  desc: string;
}) {
  return (
    <Controller name={name} control={control} render={({ field }) => (
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
        <div>
          <p className="text-sm font-medium text-gray-800">{lbl}</p>
          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
        </div>
        <RadixSwitch.Root
          checked={field.value}
          onCheckedChange={field.onChange}
          className="w-11 h-6 rounded-full transition-colors data-[state=checked]:bg-indigo-500 data-[state=unchecked]:bg-gray-200 relative cursor-pointer"
        >
          <RadixSwitch.Thumb className="block w-5 h-5 bg-white rounded-full shadow transition-transform data-[state=checked]:translate-x-5 translate-x-0.5" />
        </RadixSwitch.Root>
      </div>
    )} />
  );
}

export default function InvitationForm({ isEdit = false, invitation }: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: invitation ? {
      ...invitation,
      eventDate: invitation.eventDate ? new Date(invitation.eventDate).toISOString().split('T')[0] : '',
      rsvpDeadline: invitation.rsvpDeadline ? new Date(invitation.rsvpDeadline).toISOString().split('T')[0] : '',
      photos: invitation.photos || [],
      events: invitation.events?.map(e => ({ ...e, date: new Date(e.date).toISOString().split('T')[0] })) || [],
    } : {
      templateId: 'emerald-elegance',
      category: 'wedding',
      rsvpEnabled: false,
      isPublished: false,
      photos: [],
      events: [],
    },
  });

  const { fields: eventFields, append: addEvent, remove: removeEvent } = useFieldArray({ control, name: 'events' });
  const rsvpEnabled = watch('rsvpEnabled');
  const person2 = watch('person2');

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      if (!data.shareId && data.person1) {
        data.shareId = generateShareId(data.person1, data.person2);
      }
      const url = isEdit ? `/api/invitations/${invitation?._id}` : '/api/invitations';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success(isEdit ? 'Updated!' : 'Created!');
      router.push('/admin/dashboard');
    } catch {
      toast.error('Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

      {/* Template */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Template &amp; Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-5">
          {TEMPLATES.map(t => (
            <label key={t.id} className="cursor-pointer">
              <input type="radio" value={t.id} {...register('templateId')} className="sr-only peer" />
              <div className="border-2 rounded-xl overflow-hidden peer-checked:border-indigo-500 hover:border-gray-300 transition-all">
                <div className={`h-10 ${t.color}`} />
                <div className="p-3">
                  <p className="font-semibold text-sm text-gray-800">{t.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{t.desc}</p>
                </div>
              </div>
            </label>
          ))}
        </div>
        <div>
          <label className={label}>Category</label>
          <select {...register('category')} className={input}>
            <option value="wedding">Wedding</option>
            <option value="engagement">Engagement</option>
            <option value="nikkah">Nikkah</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
          </select>
        </div>
      </div>

      {/* Names & Parents */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Names &amp; Family</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={label}>Person 1 Name *</label>
            <input {...register('person1')} className={input} placeholder="e.g. Priya" />
            {errors.person1 && <p className={err}>{errors.person1.message}</p>}
          </div>
          <div>
            <label className={label}>Person 2 Name (optional)</label>
            <input {...register('person2')} className={input} placeholder="e.g. Arjun" />
          </div>
          <div>
            <label className={label}>Person 1 — Father's Name</label>
            <input {...register('person1Father')} className={input} placeholder="Father's name" />
          </div>
          <div>
            <label className={label}>Person 1 — Mother's Name</label>
            <input {...register('person1Mother')} className={input} placeholder="Mother's name" />
          </div>
          {person2 && (
            <>
              <div>
                <label className={label}>Person 2 — Father's Name</label>
                <input {...register('person2Father')} className={input} placeholder="Father's name" />
              </div>
              <div>
                <label className={label}>Person 2 — Mother's Name</label>
                <input {...register('person2Mother')} className={input} placeholder="Mother's name" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Share ID */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Share Link</h2>
        <label className={label}>Share ID *</label>
        <div className="flex gap-2">
          <input {...register('shareId')} className={input} placeholder="priya-arjun-2026" />
          <button type="button"
            onClick={() => { const p1 = watch('person1'); const p2 = watch('person2'); if (p1) setValue('shareId', generateShareId(p1, p2)); }}
            className="shrink-0 px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm hover:bg-gray-200 transition-colors">
            Auto
          </button>
        </div>
        {errors.shareId && <p className={err}>{errors.shareId.message}</p>}
        <p className="text-xs text-gray-400 mt-1">yourdomain.com/i/{watch('shareId') || 'your-id'}</p>
      </div>

      {/* Primary Event */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Primary Event Details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={label}>Date *</label>
            <input type="date" {...register('eventDate')} className={input} />
            {errors.eventDate && <p className={err}>{errors.eventDate.message}</p>}
          </div>
          <div>
            <label className={label}>Time</label>
            <input {...register('eventTime')} className={input} placeholder="6:30 PM" />
          </div>
          <div>
            <label className={label}>Venue Name</label>
            <input {...register('venueName')} className={input} placeholder="The Leela Palace" />
          </div>
          <div>
            <label className={label}>Google Maps Link</label>
            <input {...register('venueMapUrl')} className={input} placeholder="Paste Maps URL" />
          </div>
          <div className="md:col-span-2">
            <label className={label}>Venue Address</label>
            <textarea {...register('venueAddress')} rows={2} className={input} placeholder="Full address" />
          </div>
        </div>
      </div>

      {/* Multiple Events */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-gray-900">Event Schedule</h2>
          <button type="button"
            onClick={() => addEvent({ name: '', date: '', time: '', venueName: '', venueAddress: '', venueMapUrl: '' })}
            className="flex items-center gap-1.5 text-sm text-indigo-600 border border-indigo-200 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Add Event
          </button>
        </div>
        <p className="text-xs text-gray-400 mb-4">Add individual events like Haldi, Wedding Ceremony, Reception etc.</p>

        {eventFields.length === 0 && (
          <p className="text-sm text-gray-300 text-center py-4 border border-dashed border-gray-200 rounded-xl">
            No events added yet — click &quot;Add Event&quot;
          </p>
        )}

        <div className="space-y-4">
          {eventFields.map((field, i) => (
            <div key={field.id} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Event {i + 1}</span>
                <button type="button" onClick={() => removeEvent(i)}
                  className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className={label}>Event Name *</label>
                  <input {...register(`events.${i}.name`)} className={input} placeholder="e.g. Haldi Ceremony" />
                </div>
                <div>
                  <label className={label}>Date *</label>
                  <input type="date" {...register(`events.${i}.date`)} className={input} />
                </div>
                <div>
                  <label className={label}>Time</label>
                  <input {...register(`events.${i}.time`)} className={input} placeholder="10:00 AM" />
                </div>
                <div>
                  <label className={label}>Venue Name</label>
                  <input {...register(`events.${i}.venueName`)} className={input} placeholder="Venue" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Venue Address</label>
                  <input {...register(`events.${i}.venueAddress`)} className={input} placeholder="Address" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Google Maps Link</label>
                  <input {...register(`events.${i}.venueMapUrl`)} className={input} placeholder="Maps URL" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Invitation Content</h2>
        <div className="space-y-4">
          <div>
            <label className={label}>Custom Message</label>
            <textarea {...register('customMessage')} rows={3} className={input}
              placeholder="The main invitation message shown to guests..." />
          </div>
          <div>
            <label className={label}>Story / About</label>
            <textarea {...register('coupleStory')} rows={4} className={input}
              placeholder="Their love story, or event description..." />
          </div>
        </div>
      </div>

      {/* Photos */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Photos &amp; Media</h2>
        <div className="space-y-6">
          <Controller name="heroPhoto" control={control} render={({ field }) => (
            <SingleUploader label="Hero / Banner Photo" value={field.value} onChange={field.onChange} />
          )} />

          <div className="grid sm:grid-cols-2 gap-4">
            <Controller name="person1Photo" control={control} render={({ field }) => (
              <SingleUploader label={`${watch('person1') || 'Person 1'} Photo`} value={field.value} onChange={field.onChange} />
            )} />
            {person2 && (
              <Controller name="person2Photo" control={control} render={({ field }) => (
                <SingleUploader label={`${person2} Photo`} value={field.value} onChange={field.onChange} />
              )} />
            )}
          </div>

          <Controller name="photos" control={control} render={({ field }) => (
            <MultiUploader label="Gallery Photos" value={field.value || []} onChange={field.onChange} />
          )} />

          <Controller name="videoUrl" control={control} render={({ field }) => (
            <SingleUploader label="Video" value={field.value} onChange={field.onChange} accept="video/*" />
          )} />

          <Controller name="musicUrl" control={control} render={({ field }) => (
            <AudioUploader label="Background Music" value={field.value} onChange={field.onChange} />
          )} />
        </div>
      </div>

      {/* RSVP & Publish */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">RSVP &amp; Publishing</h2>
        <div className="space-y-3">
          <SwitchField control={control} name="rsvpEnabled" label="Enable RSVP" desc="Allow guests to respond" />
          {rsvpEnabled && (
            <div>
              <label className={label}>RSVP Deadline</label>
              <input type="date" {...register('rsvpDeadline')} className={input} />
            </div>
          )}
          <SwitchField control={control} name="isPublished" label="Published" desc="When off, guests see 404" />
        </div>
      </div>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button type="submit" disabled={submitting}
          className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm">
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isEdit ? 'Save Changes' : 'Create Invitation'}
        </button>
        <button type="button" onClick={() => router.push('/admin/dashboard')}
          className="w-full sm:w-auto px-6 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
