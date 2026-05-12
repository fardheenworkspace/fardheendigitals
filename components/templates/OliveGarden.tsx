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

export default function OliveGarden({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const sectionBg = '#F5F2EA';
  const accent = '#4A6741';
  const brown = '#8B7355';

  const cardStyle: React.CSSProperties = {
    background: '#fff',
    border: '1px solid rgba(74,103,65,0.3)',
    borderRadius: '16px',
  };

  return (
    <div className="min-h-screen" style={{ background: sectionBg, color: '#2C2A20' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {invitation.heroPhoto ? (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #4A6741, #2C3B28)' }} />
        )}
        {/* Olive green overlay */}
        <div className="absolute inset-0 bg-black/40" style={{ mixBlendMode: 'multiply' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(74,103,65,0.3) 0%, rgba(44,58,40,0.6) 100%)' }} />

        <div className="relative z-10 text-center max-w-3xl px-6">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.35em] uppercase text-xs mb-2 text-white/80">{cat.tagline}</p>
          <div className="h-px w-24 mx-auto mb-6" style={{ background: 'rgba(255,255,255,0.4)' }} />

          <h1 className="text-5xl md:text-7xl text-white leading-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-4xl md:text-5xl my-2 text-white/70">🌿 &amp; 🌿</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg italic leading-relaxed max-w-xl mx-auto mt-4 text-white/75">
            {cat.inviteText}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{ border: '1px solid rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.1)' }}>
            <span className="tracking-widest text-sm uppercase text-white">
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span className="text-white/40">·</span>
                <span className="text-sm text-white">{invitation.eventTime}</span>
              </>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-sm flex items-center justify-center gap-1.5 text-white/65">
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl text-white/60">↓</div>
      </section>

      {/* botanical divider */}
      <div className="py-6 text-center text-2xl tracking-[0.3em] select-none" style={{ color: accent }}>
        🌿 ❧ 🌿
      </div>

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="light" />
      </section>

      <div className="py-4 text-center text-xl select-none" style={{ color: accent }}>🌿 ❧ 🌿</div>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: accent }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={cardStyle}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: `2px solid ${accent}` }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(74,103,65,0.1)' }}>
                  <User className="w-10 h-10" style={{ color: accent }} />
                </div>
              )}
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: accent }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: brown }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="p-6 text-center" style={cardStyle}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: `2px solid ${accent}` }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(74,103,65,0.1)' }}>
                    <User className="w-10 h-10" style={{ color: accent }} />
                  </div>
                )}
                <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: accent }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: brown }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="py-4 text-center text-xl select-none" style={{ color: accent }}>🌿 ❧ 🌿</div>

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl italic leading-relaxed mb-6"
              style={{ fontFamily: 'Georgia, serif', color: '#2C2A20' }}>
              &ldquo;{invitation.customMessage}&rdquo;
            </p>
          )}
          {invitation.coupleStory && (
            <>
              <div className="h-px w-32 mx-auto mb-6" style={{ background: 'rgba(74,103,65,0.3)' }} />
              <p className="text-base leading-relaxed" style={{ color: 'rgba(44,42,32,0.7)' }}>{invitation.coupleStory}</p>
            </>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: accent }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="light" />
        </section>
      )}

      <div className="py-4 text-center text-xl select-none" style={{ color: accent }}>🌿 ❧ 🌿</div>

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={cardStyle}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: accent }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: accent }}>Venue</p>
            <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: '#2C2A20' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: brown }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-opacity hover:opacity-80"
                style={{ border: `1px solid ${accent}`, color: accent }}>
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </a>
            )}
          </div>
        </section>
      )}

      {/* ── Gallery ── */}
      {invitation.photos?.length > 0 && (
        <section className="py-12 px-4 max-w-5xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: accent }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="light" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: accent }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: '1px solid rgba(74,103,65,0.3)' }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="p-8" style={cardStyle}>
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: accent }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="blush" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <div className="py-4 text-xl select-none mb-4" style={{ color: accent }}>🌿 ❧ 🌿</div>
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(44,42,32,0.7)' }}>
          {cat.closingText}
        </p>
        <p className="text-2xl mt-6" style={{ color: accent }}>🌿 ❧ 🌿</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: accent, color: '#fff' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
