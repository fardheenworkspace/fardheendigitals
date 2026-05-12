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

export default function MidnightGlam({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const glassCard: React.CSSProperties = {
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '24px',
  };

  const divider: React.CSSProperties = {
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(184,169,255,0.4), transparent)',
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #0A0A0F 0%, #0F0A1E 100%)', color: '#B8A9FF' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Purple glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(139,92,246,0.15)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(168,85,247,0.12)' }} />

        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,10,15,0.4) 0%, transparent 40%, rgba(15,10,30,0.9) 100%)' }} />

        <div className="relative z-10 text-center max-w-3xl w-full" style={glassCard}>
          <div className="p-10 md:p-14">
            <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
            <p className="tracking-[0.35em] uppercase text-xs mb-2" style={{ color: '#B8A9FF' }}>{cat.tagline}</p>
            <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(184,169,255,0.5), transparent)', marginBottom: '1.5rem' }} />

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              {invitation.person1}
              {invitation.person2 && (
                <>
                  <span className="block text-4xl md:text-5xl my-2" style={{ color: '#B8A9FF' }}>✦ &amp; ✦</span>
                  {invitation.person2}
                </>
              )}
            </h1>

            <p className="text-base md:text-lg leading-relaxed max-w-xl mx-auto mt-4 italic" style={{ color: 'rgba(184,169,255,0.75)' }}>
              {cat.inviteText}
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
              style={{ border: '1px solid rgba(184,169,255,0.5)' }}>
              <span className="tracking-widest text-sm uppercase" style={{ color: '#B8A9FF' }}>
                {format(eventDate, 'dd MMMM yyyy')}
              </span>
              {invitation.eventTime && (
                <>
                  <span style={{ color: 'rgba(184,169,255,0.4)' }}>·</span>
                  <span className="text-sm" style={{ color: '#B8A9FF' }}>{invitation.eventTime}</span>
                </>
              )}
            </div>

            {invitation.venueName && (
              <p className="mt-3 text-sm flex items-center justify-center gap-1.5" style={{ color: 'rgba(184,169,255,0.6)' }}>
                <MapPin className="w-3.5 h-3.5" />
                {invitation.venueName}
              </p>
            )}
          </div>
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl" style={{ color: 'rgba(184,169,255,0.6)' }}>↓</div>
      </section>

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      <div style={divider} className="mx-8" />

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#B8A9FF' }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`max-w-4xl mx-auto grid gap-6 ${invitation.person2 ? 'md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={glassCard}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: '2px solid rgba(184,169,255,0.5)' }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(184,169,255,0.1)' }}>
                  <User className="w-10 h-10" style={{ color: 'rgba(184,169,255,0.5)' }} />
                </div>
              )}
              <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(184,169,255,0.6)' }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="p-6 text-center" style={glassCard}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: '2px solid rgba(184,169,255,0.5)' }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(184,169,255,0.1)' }}>
                    <User className="w-10 h-10" style={{ color: 'rgba(184,169,255,0.5)' }} />
                  </div>
                )}
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(184,169,255,0.6)' }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <div style={divider} className="mx-8 my-4" />

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="text-2xl mb-6" style={{ color: '#B8A9FF' }}>✦ ✦ ✦</p>
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl italic leading-relaxed mb-6 text-white" style={{ fontFamily: 'Georgia, serif' }}>
              &ldquo;{invitation.customMessage}&rdquo;
            </p>
          )}
          {invitation.coupleStory && (
            <>
              <div style={{ ...divider, width: '8rem', margin: '0 auto 1.5rem' }} />
              <p className="text-base leading-relaxed" style={{ color: 'rgba(184,169,255,0.7)' }}>{invitation.coupleStory}</p>
            </>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#B8A9FF' }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={glassCard}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: '#B8A9FF' }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#B8A9FF' }}>Venue</p>
            <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(184,169,255,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-colors"
                style={{ border: '1px solid rgba(184,169,255,0.5)', color: '#B8A9FF' }}>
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
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#B8A9FF' }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center tracking-widest text-xs uppercase mb-6" style={{ color: '#B8A9FF' }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: '1px solid rgba(184,169,255,0.2)' }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="p-8" style={glassCard}>
            <p className="text-center tracking-widest text-xs uppercase mb-6" style={{ color: '#B8A9FF' }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <div style={{ ...divider, width: '8rem', margin: '0 auto 2rem' }} />
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(184,169,255,0.7)' }}>
          {cat.closingText}
        </p>
        <p className="text-2xl mt-6 tracking-widest" style={{ color: '#B8A9FF' }}>✦ ✦ ✦</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 transition-opacity hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #7C3AED, #B8A9FF)', color: '#fff' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
