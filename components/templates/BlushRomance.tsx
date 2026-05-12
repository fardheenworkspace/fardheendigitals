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

export default function BlushRomance({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  return (
    <div className="min-h-screen" style={{ background: '#FDF6F0', color: '#3D2B1F' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col md:flex-row">
        {/* Left — photo */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          {invitation.heroPhoto ? (
            <img src={invitation.heroPhoto} alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #F5E6E0, #D4A5A5)' }} />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#FDF6F0]/20" />
        </div>

        {/* Right — content */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 py-16 text-center">
          {/* Symbol */}
          <div className="text-4xl mb-3">{cat.symbol}</div>
          <p className="text-[#D4A5A5] tracking-[0.3em] uppercase text-xs mb-4">{cat.tagline}</p>
          <div className="h-px w-20 bg-[#D4A5A5] mx-auto mb-6" />

          <h1 className="font-serif leading-tight mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            <span className="text-5xl md:text-6xl text-[#8B3A52] block">{invitation.person1}</span>
            {invitation.person2 && (
              <>
                <span className="text-[#D4A5A5] text-2xl italic my-2 block">&amp;</span>
                <span className="text-5xl md:text-6xl text-[#8B3A52] block">{invitation.person2}</span>
              </>
            )}
          </h1>

          <p className="text-[#3D2B1F]/60 text-sm leading-relaxed max-w-xs mt-4 italic">{cat.inviteText}</p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="bg-[#F0C8C8] text-[#8B3A52] rounded-full px-5 py-1.5 text-sm font-medium">
              {format(eventDate, 'MMMM dd, yyyy')}
            </span>
            {invitation.eventTime && (
              <span className="bg-[#F5E6E0] text-[#8B3A52] rounded-full px-4 py-1.5 text-sm">
                {invitation.eventTime}
              </span>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-[#8B3A52]/60 text-sm flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>
      </section>

      {/* ── Countdown ── */}
      <section className="py-10 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="light" />
      </section>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4" style={{ background: '#F5E6E0' }}>
          <p className="text-center text-[#D4A5A5] tracking-widest text-xs uppercase mb-8">
            {invitation.person2 ? 'The Couple' : 'The Celebrant'}
          </p>
          <div className={`max-w-3xl mx-auto grid gap-6 ${invitation.person2 ? 'md:grid-cols-2' : 'max-w-sm'}`}>
            <div className="bg-white rounded-2xl shadow-sm p-6 text-center border border-[#F0C8C8]">
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-[#F0C8C8]" />
              ) : (
                <div className="w-28 h-28 rounded-full bg-[#F0C8C8]/50 flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-[#D4A5A5]" />
                </div>
              )}
              <h3 className="text-2xl font-serif text-[#8B3A52]" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-[#3D2B1F]/50 text-sm mt-2 space-y-0.5">
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {invitation.person2 && (
              <div className="bg-white rounded-2xl shadow-sm p-6 text-center border border-[#F0C8C8]">
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-[#F0C8C8]" />
                ) : (
                  <div className="w-28 h-28 rounded-full bg-[#F0C8C8]/50 flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#D4A5A5]" />
                  </div>
                )}
                <h3 className="text-2xl font-serif text-[#8B3A52]" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-[#3D2B1F]/50 text-sm mt-2 space-y-0.5">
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
        <section className="py-16 px-4 max-w-3xl mx-auto text-center">
          <div className="text-[#D4A5A5] text-3xl mb-6">❧</div>
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl italic leading-relaxed text-[#8B3A52]" style={{ fontFamily: 'Georgia, serif' }}>
              &ldquo;{invitation.customMessage}&rdquo;
            </p>
          )}
          {invitation.coupleStory && (
            <p className="text-[#3D2B1F]/60 text-base leading-relaxed mt-6">{invitation.coupleStory}</p>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events && invitation.events.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto" style={{ background: '#FDF6F0' }}>
          <p className="text-center text-[#D4A5A5] tracking-widest text-xs uppercase mb-8">{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="light" />
        </section>
      )}

      {/* ── Primary Venue ── */}
      {invitation.venueName && (
        <section className="py-10 px-4" style={{ background: '#F5E6E0' }}>
          <div className="max-w-xl mx-auto bg-white rounded-2xl p-8 text-center shadow-sm border border-[#F0C8C8]">
            <MapPin className="w-7 h-7 text-[#D4A5A5] mx-auto mb-3" />
            <h3 className="text-xl font-serif text-[#8B3A52] mb-1" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-[#3D2B1F]/50 text-sm mb-3">{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#8B3A52] text-white px-5 py-2 rounded-full text-sm hover:bg-[#7A3347] transition-colors">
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
          <p className="text-center text-[#D4A5A5] tracking-widest text-xs uppercase mb-8">Our Moments</p>
          <PhotoGallery photos={invitation.photos} theme="light" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-[#D4A5A5] tracking-widest text-xs uppercase mb-6">Our Story</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-2xl shadow-lg" />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="bg-white border border-[#F0C8C8] rounded-2xl p-8 shadow-sm">
            <p className="text-center text-[#D4A5A5] tracking-widest text-xs uppercase mb-6">Will You Attend?</p>
            <RSVPForm shareId={invitation.shareId} theme="blush" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center" style={{ background: '#F5E6E0' }}>
        <p className="text-[#8B3A52]/70 text-lg italic" style={{ fontFamily: 'Georgia, serif' }}>
          {cat.closingText}
        </p>
        <div className="text-[#D4A5A5] text-2xl mt-6">❧ ❧ ❧</div>
      </section>

      {/* ── Fixed Download ── */}
      <a href={`/i/${invitation.shareId}/download`}
        className="fixed bottom-8 right-6 flex items-center gap-2 bg-[#8B3A52] text-white px-5 py-3 rounded-full shadow-2xl font-semibold text-sm hover:bg-[#7A3347] transition-colors z-50">
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
