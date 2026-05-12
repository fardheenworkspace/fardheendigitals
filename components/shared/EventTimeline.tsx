'use client';

import { format } from 'date-fns';
import { MapPin, Clock, Calendar } from 'lucide-react';
import { EventItem } from '@/types/invitation';

interface Props {
  events: EventItem[];
  theme?: 'dark' | 'light' | 'golden';
}

export default function EventTimeline({ events, theme = 'dark' }: Props) {
  if (!events || events.length === 0) return null;

  const styles = {
    dark: {
      card: 'bg-[#1B3D2F]/60 border border-[#C9A84C]/30',
      title: 'text-[#C9A84C]',
      text: 'text-white',
      sub: 'text-[#9FE1CB]/70',
      line: 'bg-[#C9A84C]/40',
      dot: 'bg-[#C9A84C]',
      mapBtn: 'border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C]/10',
    },
    light: {
      card: 'bg-white border border-[#D4A5A5]/50',
      title: 'text-[#8B3A52]',
      text: 'text-[#3D2B1F]',
      sub: 'text-[#3D2B1F]/60',
      line: 'bg-[#D4A5A5]',
      dot: 'bg-[#8B3A52]',
      mapBtn: 'border-[#D4A5A5] text-[#8B3A52] hover:bg-[#F5E6E0]',
    },
    golden: {
      card: 'bg-[#FDFAF3] border border-[#C9A84C]/30',
      title: 'text-[#B85C3E]',
      text: 'text-[#1A1510]',
      sub: 'text-[#4A3F30]/70',
      line: 'bg-[#C9A84C]/50',
      dot: 'bg-[#C9A84C]',
      mapBtn: 'border-[#C9A84C]/40 text-[#4A3F30] hover:bg-[#C9A84C]/10',
    },
  }[theme];

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className={`absolute left-6 top-8 bottom-8 w-0.5 ${styles.line} hidden md:block`} />

      <div className="space-y-4">
        {events.map((event, i) => (
          <div key={i} className="relative flex gap-6 items-start">
            {/* Dot */}
            <div className={`relative z-10 w-12 h-12 rounded-full ${styles.dot} flex items-center justify-center shrink-0 shadow-lg`}>
              <span className="text-white font-bold text-sm">{i + 1}</span>
            </div>

            {/* Card */}
            <div className={`flex-1 rounded-xl p-5 ${styles.card} shadow-sm`}>
              <h3 className={`text-xl font-serif font-semibold mb-3 ${styles.title}`}>
                {event.name}
              </h3>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Calendar className={`w-4 h-4 ${styles.sub}`} />
                  <span className={`text-sm ${styles.text}`}>
                    {format(new Date(event.date), 'EEEE, MMMM dd yyyy')}
                  </span>
                </div>
                {event.time && (
                  <div className="flex items-center gap-2">
                    <Clock className={`w-4 h-4 ${styles.sub}`} />
                    <span className={`text-sm ${styles.text}`}>{event.time}</span>
                  </div>
                )}
                {event.venueName && (
                  <div className="flex items-start gap-2">
                    <MapPin className={`w-4 h-4 mt-0.5 ${styles.sub}`} />
                    <div>
                      <span className={`text-sm font-medium ${styles.text}`}>{event.venueName}</span>
                      {event.venueAddress && (
                        <p className={`text-xs mt-0.5 ${styles.sub}`}>{event.venueAddress}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {event.venueMapUrl && (
                <a
                  href={event.venueMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 mt-3 text-xs border px-3 py-1.5 rounded-full transition-colors ${styles.mapBtn}`}
                >
                  <MapPin className="w-3 h-3" />
                  Get Directions
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
