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

export default function EmeraldElegance({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);
  const names = invitation.person2 ? `${invitation.person1} & ${invitation.person2}` : invitation.person1;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #1B3D2F 0%, #0D2419 100%)', color: '#9FE1CB' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D2419]/30 via-transparent to-[#0D2419]" />

        {/* Corner ornaments */}
        <div className="absolute top-4 left-4 text-[#C9A84C]/60 text-3xl select-none">✦</div>
        <div className="absolute top-4 right-4 text-[#C9A84C]/60 text-3xl select-none">✦</div>
        <div className="absolute bottom-4 left-4 text-[#C9A84C]/60 text-3xl select-none">✦</div>
        <div className="absolute bottom-4 right-4 text-[#C9A84C]/60 text-3xl select-none">✦</div>
        <div className="absolute inset-5 border border-[#C9A84C]/20 pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl">
          {/* Symbol */}
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="text-[#C9A84C] tracking-[0.35em] uppercase text-xs mb-2">{cat.tagline}</p>
          <div className="h-px w-24 mx-auto bg-[#C9A84C]/40 mb-6" />

          {/* Names */}
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-[#C9A84C] text-4xl md:text-5xl my-2">✦ &amp; ✦</span>
                {invitation.person2}
              </>
            )}
          </h1>

          {/* Invite text */}
          <p className="text-[#9FE1CB]/80 text-base md:text-lg leading-relaxed max-w-xl mx-auto mt-4 italic">
            {cat.inviteText}
          </p>

          {/* Date badge */}
          <div className="mt-8 inline-flex items-center gap-3 border border-[#C9A84C]/50 rounded-full px-6 py-2.5">
            <span className="text-[#C9A84C] tracking-widest text-sm uppercase">
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span className="text-[#C9A84C]/40">·</span>
                <span className="text-[#C9A84C] text-sm">{invitation.eventTime}</span>
              </>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-[#9FE1CB]/60 text-sm flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 text-[#C9A84C]/60 animate-bounce text-2xl">↓</div>
      </section>

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">The {invitation.person2 ? 'Couple' : 'Celebrant'}</p>
          <div className={`max-w-4xl mx-auto grid gap-6 ${invitation.person2 ? 'md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="border border-[#C9A84C]/30 rounded-2xl p-6 text-center bg-[#1B3D2F]/50">
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-2 border-[#C9A84C]/50" />
              ) : (
                <div className="w-28 h-28 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-[#C9A84C]/60" />
                </div>
              )}
              <h3 className="text-2xl font-serif text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-[#9FE1CB]/60 text-sm space-y-0.5 mt-2">
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="border border-[#C9A84C]/30 rounded-2xl p-6 text-center bg-[#1B3D2F]/50">
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-2 border-[#C9A84C]/50" />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#C9A84C]/60" />
                  </div>
                )}
                <h3 className="text-2xl font-serif text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-[#9FE1CB]/60 text-sm space-y-0.5 mt-2">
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
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="text-[#C9A84C] tracking-widest text-2xl mb-6">✦ ✦ ✦</p>
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl italic leading-relaxed text-[#9FE1CB] mb-6" style={{ fontFamily: 'Georgia, serif' }}>
              &ldquo;{invitation.customMessage}&rdquo;
            </p>
          )}
          {invitation.coupleStory && (
            <>
              <div className="h-px w-32 mx-auto bg-[#C9A84C]/30 mb-6" />
              <p className="text-[#9FE1CB]/70 text-base leading-relaxed">{invitation.coupleStory}</p>
            </>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events && invitation.events.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      {/* ── Primary Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto border border-[#C9A84C]/30 rounded-2xl p-8 text-center bg-[#1B3D2F]/40">
            <MapPin className="w-8 h-8 text-[#C9A84C] mx-auto mb-3" />
            <p className="text-[#C9A84C] text-xs uppercase tracking-widest mb-2">Venue</p>
            <h3 className="text-2xl text-white font-serif mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-[#9FE1CB]/60 text-sm mb-4">{invitation.venueAddress}</p>}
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
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-8">Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-6">Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl border border-[#C9A84C]/30" />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="border border-[#C9A84C]/40 rounded-2xl p-8 bg-[#1B3D2F]/50">
            <p className="text-center text-[#C9A84C] tracking-widest text-xs uppercase mb-6">RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <div className="h-px w-32 mx-auto bg-[#C9A84C]/30 mb-8" />
        <p className="text-[#9FE1CB]/70 text-lg italic" style={{ fontFamily: 'Georgia, serif' }}>
          {cat.closingText}
        </p>
        <p className="text-[#C9A84C] text-2xl mt-6 tracking-widest">✦ ✦ ✦</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={`/i/${invitation.shareId}/download`}
        className="fixed bottom-8 right-6 flex items-center gap-2 bg-[#C9A84C] text-[#0D2419] px-5 py-3 rounded-full shadow-2xl font-semibold text-sm hover:bg-[#D4B75E] transition-colors z-50">
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
