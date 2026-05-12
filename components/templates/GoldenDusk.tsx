'use client';

import { Invitation } from '@/types/invitation';
import { format } from 'date-fns';
import { MapPin, Download, User } from 'lucide-react';
import PhotoGallery from '@/components/shared/PhotoGallery';
import RSVPForm from '@/components/shared/RSVPForm';
import CountdownTimer from '@/components/shared/CountdownTimer';
import EventTimeline from '@/components/shared/EventTimeline';
import MusicPlayer from '@/components/shared/MusicPlayer';
import { getCategoryContent } from '@/lib/categoryContent';

export default function GoldenDusk({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  return (
    <div className="min-h-screen" style={{ background: '#FDFAF3', color: '#1A1510' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/60 to-[#2C1810]/90" />

        {/* Ornate border */}
        <div className="absolute inset-4 border-2 border-[#C9A84C]/40 pointer-events-none" />
        <div className="absolute inset-6 border border-[#C9A84C]/20 pointer-events-none" />

        {/* Corner gems */}
        {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-8 h-8 flex items-center justify-center`}>
            <span className="text-[#C9A84C] text-2xl">✦</span>
          </div>
        ))}

        <div className="relative z-10 text-center max-w-3xl">
          {/* Symbol */}
          <div className="text-5xl mb-3 drop-shadow-lg">{cat.symbol}</div>
          <p className="text-[#C9A84C] tracking-[0.4em] uppercase text-xs mb-2">{cat.tagline}</p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#C9A84C]/50" />
            <span className="text-[#C9A84C] text-xs">✦</span>
            <div className="h-px w-12 bg-[#C9A84C]/50" />
          </div>

          {/* Names */}
          <h1 className="font-serif text-white leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            <span className="text-5xl md:text-7xl block">{invitation.person1}</span>
            {invitation.person2 && (
              <>
                <span className="text-[#C9A84C] text-xl my-3 block tracking-widest">✦ weds ✦</span>
                <span className="text-5xl md:text-7xl block">{invitation.person2}</span>
              </>
            )}
          </h1>

          <p className="text-white/60 text-sm leading-relaxed max-w-sm mx-auto mt-5 italic">{cat.inviteText}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="border border-[#C9A84C]/60 text-[#C9A84C] px-5 py-2 rounded-full text-sm tracking-widest uppercase">
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <span className="border border-[#C9A84C]/40 text-[#C9A84C]/80 px-4 py-2 rounded-full text-sm">
                {invitation.eventTime}
              </span>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-white/50 text-sm flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 text-[#C9A84C]/60 animate-bounce text-2xl">↓</div>
      </section>

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="golden" />
      </section>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4" style={{ background: '#2C1810' }}>
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">
            {invitation.person2 ? 'The Couple' : 'The Celebrant'}
          </p>
          <div className={`max-w-3xl mx-auto grid gap-6 ${invitation.person2 ? 'md:grid-cols-2' : 'max-w-sm'}`}>
            <div className="border border-[#C9A84C]/30 rounded-2xl p-6 text-center">
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-2 border-[#C9A84C]/60" />
              ) : (
                <div className="w-28 h-28 rounded-full border-2 border-[#C9A84C]/30 flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-[#C9A84C]/50" />
                </div>
              )}
              <h3 className="text-2xl font-serif text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-white/50 text-sm mt-2 space-y-0.5">
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {invitation.person2 && (
              <div className="border border-[#C9A84C]/30 rounded-2xl p-6 text-center">
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-2 border-[#C9A84C]/60" />
                ) : (
                  <div className="w-28 h-28 rounded-full border-2 border-[#C9A84C]/30 flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#C9A84C]/50" />
                  </div>
                )}
                <h3 className="text-2xl font-serif text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-white/50 text-sm mt-2 space-y-0.5">
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="py-16 px-4 text-center max-w-3xl mx-auto">
          <div className="text-[#C9A84C] text-2xl tracking-widest mb-6">⸻ ✦ ⸻</div>
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl leading-relaxed text-[#4A3F30]" style={{ fontFamily: 'Georgia, serif' }}>
              {invitation.customMessage}
            </p>
          )}
          {invitation.coupleStory && (
            <blockquote className="border-l-4 border-[#B85C3E] pl-6 mt-8 text-left text-[#4A3F30]/80 italic leading-relaxed">
              {invitation.coupleStory}
            </blockquote>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events && invitation.events.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="golden" />
        </section>
      )}

      {/* ── Primary Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4" style={{ background: '#2C1810' }}>
          <div className="max-w-xl mx-auto border border-[#C9A84C]/30 rounded-2xl p-8 text-center">
            <MapPin className="w-7 h-7 text-[#C9A84C] mx-auto mb-3" />
            <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-2">Venue</p>
            <h3 className="text-2xl font-serif text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-white/50 text-sm mb-4">{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C9A84C]/50 text-[#C9A84C] px-5 py-2 rounded-full text-sm hover:bg-[#C9A84C]/10 transition-colors">
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </a>
            )}
          </div>
        </section>
      )}

      {/* ── Gallery ── */}
      {invitation.photos && invitation.photos.length > 0 && (
        <section className="py-12 px-4 max-w-5xl mx-auto">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">Blessings & Memories</p>
          <PhotoGallery photos={invitation.photos} theme="sepia" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-6">Special Moments</p>
          <video src={invitation.videoUrl} controls
            className="w-full rounded-xl shadow-xl border-2 border-[#C9A84C]/20" />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="border-2 border-[#C9A84C]/30 rounded-2xl p-8" style={{ background: '#FDFAF3' }}>
            <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-6">Kindly Reply</p>
            <RSVPForm shareId={invitation.shareId} theme="golden" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center" style={{ background: '#2C1810' }}>
        <p className="text-white/60 text-lg italic" style={{ fontFamily: 'Georgia, serif' }}>
          {cat.closingText}
        </p>
        <p className="text-[#C9A84C] text-2xl mt-6 tracking-widest">✦ ✦ ✦</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={`/i/${invitation.shareId}/download`}
        className="fixed bottom-8 right-6 flex items-center gap-2 text-white px-5 py-3 rounded-full shadow-2xl font-semibold text-sm hover:opacity-90 transition-opacity z-50"
        style={{ background: '#B85C3E' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
