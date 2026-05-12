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

const neonDivider = (
  <div className="text-center my-6 tracking-[0.5em] select-none">
    <span style={{ color: '#00F0FF' }}>◆</span>
    <span style={{ color: '#FF00C8' }}> ◆ </span>
    <span style={{ color: '#00F0FF' }}>◆</span>
    <span style={{ color: '#FF00C8' }}> ◆ </span>
    <span style={{ color: '#00F0FF' }}>◆</span>
  </div>
);

export default function NeonNight({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const cyan = '#00F0FF';
  const magenta = '#FF00C8';

  const cardStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(0,240,255,0.15)',
    borderRadius: '20px',
    boxShadow: '0 0 20px rgba(0,240,255,0.08)',
  };

  return (
    <div className="min-h-screen" style={{ background: '#060610', color: 'rgba(255,255,255,0.88)' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,6,16,0.3), rgba(6,6,16,0.75))' }} />

        {/* Subtle background neon glow */}
        <div className="absolute pointer-events-none" style={{
          top: '40%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '600px', height: '300px',
          background: `radial-gradient(ellipse, rgba(0,240,255,0.06) 0%, transparent 70%)`,
        }} />

        <div className="relative z-10 text-center max-w-3xl">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.35em] uppercase text-xs mb-2" style={{ color: cyan }}>{cat.tagline}</p>
          <div className="h-px w-24 mx-auto mb-6" style={{ background: `linear-gradient(to right, transparent, ${cyan}60, transparent)` }} />

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: 'Georgia, serif', textShadow: '0 0 30px rgba(0,240,255,0.5)' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-3xl md:text-4xl my-2" style={{ color: cyan }}>✦ &amp; ✦</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg italic leading-relaxed max-w-xl mx-auto mt-4" style={{ color: cyan }}>
            {cat.inviteText}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="rounded-full px-6 py-2 text-sm font-bold" style={{ background: magenta, color: '#fff' }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <span className="rounded-full px-6 py-2 text-sm font-bold" style={{ background: magenta, color: '#fff' }}>
                {invitation.eventTime}
              </span>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-4 text-sm flex items-center justify-center gap-1.5" style={{ color: 'rgba(0,240,255,0.6)' }}>
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl" style={{ color: `${cyan}80` }}>↓</div>
      </section>

      {neonDivider}

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      {neonDivider}

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: cyan }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={cardStyle}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: `2px solid ${cyan}`, boxShadow: `0 0 16px rgba(0,240,255,0.3)` }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(0,240,255,0.08)', border: `1px solid ${cyan}40` }}>
                  <User className="w-10 h-10" style={{ color: `${cyan}80` }} />
                </div>
              )}
              <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(0,240,255,0.6)' }}>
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
                    style={{ border: `2px solid ${cyan}`, boxShadow: `0 0 16px rgba(0,240,255,0.3)` }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(0,240,255,0.08)', border: `1px solid ${cyan}40` }}>
                    <User className="w-10 h-10" style={{ color: `${cyan}80` }} />
                  </div>
                )}
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(0,240,255,0.6)' }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {neonDivider}

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          <div style={cardStyle} className="p-8">
            {invitation.customMessage && (
              <p className="text-xl md:text-2xl italic leading-relaxed text-white mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                &ldquo;{invitation.customMessage}&rdquo;
              </p>
            )}
            {invitation.coupleStory && (
              <>
                <div className="h-px w-32 mx-auto mb-6" style={{ background: `rgba(0,240,255,0.2)` }} />
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>{invitation.coupleStory}</p>
              </>
            )}
          </div>
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: cyan }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      {neonDivider}

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={cardStyle}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: cyan }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: cyan }}>Venue</p>
            <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(0,240,255,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-opacity hover:opacity-80"
                style={{ border: `1px solid ${cyan}60`, color: cyan }}>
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
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: cyan }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: cyan }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: `1px solid rgba(0,240,255,0.2)` }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div style={cardStyle} className="p-8">
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: cyan }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      {neonDivider}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(255,255,255,0.65)' }}>
          {cat.closingText}
        </p>
        <div className="mt-6 tracking-[0.5em] text-xl select-none">
          <span style={{ color: cyan }}>◆</span>
          <span style={{ color: magenta }}> ◆ </span>
          <span style={{ color: cyan }}>◆</span>
        </div>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{
          background: cyan,
          color: '#060610',
          boxShadow: `0 0 24px rgba(0,240,255,0.5)`,
        }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
