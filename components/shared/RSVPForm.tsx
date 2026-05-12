'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  attending: z.enum(['yes', 'no']),
  guests: z.number().min(1).max(20),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  shareId: string;
  theme?: 'dark' | 'blush' | 'golden';
}

export default function RSVPForm({ shareId, theme = 'dark' }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 1 },
  });

  const inputClass = {
    dark: 'bg-transparent border border-[#C9A84C]/40 text-white placeholder-white/40 focus:border-[#C9A84C] rounded-lg px-4 py-2 w-full outline-none',
    blush: 'bg-white border border-[#D4A5A5] text-[#3D2B1F] placeholder-[#3D2B1F]/40 focus:border-[#8B3A52] rounded-lg px-4 py-2 w-full outline-none',
    golden: 'bg-white border border-[#C9A84C]/60 text-[#1A1510] placeholder-[#1A1510]/40 focus:border-[#C9A84C] rounded-lg px-4 py-2 w-full outline-none',
  }[theme];

  const btnClass = {
    dark: 'w-full py-3 rounded-lg bg-[#C9A84C] text-[#0D2419] font-semibold hover:bg-[#D4B75E] transition-colors',
    blush: 'w-full py-3 rounded-lg bg-[#8B3A52] text-white font-semibold hover:bg-[#7A3347] transition-colors',
    golden: 'w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity',
  }[theme];

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/rsvp/${shareId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, attending: data.attending === 'yes' }),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
        <p className="text-lg font-medium">Thank you for your response!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input {...register('name')} placeholder="Your Name" className={inputClass} />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <p className="text-sm mb-2 opacity-70">Will you attend?</p>
        <div className="flex gap-3">
          {(['yes', 'no'] as const).map((val) => (
            <label key={val} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value={val} {...register('attending')} className="accent-current" />
              <span className="capitalize">{val === 'yes' ? '✓ Yes' : '✗ No'}</span>
            </label>
          ))}
        </div>
        {errors.attending && <p className="text-red-400 text-xs mt-1">Please select an option</p>}
      </div>

      <div>
        <input
          type="number"
          {...register('guests', { valueAsNumber: true })}
          placeholder="Number of guests"
          min={1}
          max={20}
          className={inputClass}
        />
      </div>

      <div>
        <textarea
          {...register('message')}
          placeholder="Leave a message (optional)"
          rows={3}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={btnClass}
        style={theme === 'golden' ? { background: '#B85C3E' } : undefined}
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Send RSVP'}
      </button>
    </form>
  );
}
