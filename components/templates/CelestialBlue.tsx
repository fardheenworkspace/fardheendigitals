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

// Starfield: ~20 stars with varied positions and opacities
const stars = [
  { top: '5%', left: '10%', opacity: 0.7 },
  { top: '12%', left: '78%', opacity: 0.5 },
  { top: '20%', left: '35%', opacity: 0.4 },
  { top: '8%', left: '55%', opacity: 0.8 },
  { top: '30%', left: '90%', opacity: 0.3 },
  { top: '40%', left: '5%', opacity: 0.6 },
  { top: '15%', left: '22%', opacity: 0.5 },
  { top: '55%', left: '95%', opacity: 0.4 },
  { top: '65%', left: '8%', opacity: 0.7 },
  { top: '25%', left: '65%', opacity: 0.35 },
  { top: '72%', left: '82%', opacity: 0.5 },
  { top: '3%', left: '88%', opacity: 0.6 },
  { top: '48%', left: '18%', opacity: 0.45 },
  { top: '85%', left: '40%', opacity: 0.5 },
  { top: '90%', left: '72%', opacity: 0.35 },
  { top: '78%', left: '15%', opacity: 0.6 },
  { top: '35%', left: '47%', opacity: 0.3 },
  { top: '60%', left: '60%', opacity: 0.4 },
  { top: '18%', left: '48%', opacity: 0.55 },
  { top: '92%', left: '20%', opacity: 0.4 },
];

export default function CelestialBlue({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const cardStyle: React.CSSProperties = {
    background: '#0A1628',
    border: '1px solid rgba(96,179,255,0.15)',
    borderRadius: '20px',
  };

  const glassInner: React.CSSProperties = {
    background: 'rgba(96,179,255,0.05)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(96,179,255,0.1)',
    borderRadius: '16px',
  };

  return (
    <div className="min-h-screen" style={{ background: '#030A18', color: '#A8D8FF' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Starfield */}
        {stars.map((star, i) => (
          <span key={i} className="absolute w-1 h-1 rounded-full bg-white pointer-events-none"
            style={{ top: star.top, left: star.left, opacity: star.opacity }} />
        ))}

        {/* Blue glow behind name */}
        <div className="absolute pointer-events-none"
          style={{
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: '500px', height: '400px',
            background: 'rgba(30,136,229,0.15)',
            filter: 'blur(80px)',
            borderRadius: '50%',
          }} />

        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(3,10,24,0.2), rgba(3,10,24,0.7))' }} />

        <div className="relative z-10 text-center max-w-3xl">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.35em] uppercase text-xs mb-2" style={{ color: '#60B3FF' }}>{cat.tagline}</p>
          <div className="h-px w-24 mx-auto mb-6" style={{ background: 'linear-gradient(to right, transparent, rgba(96,179,255,0.5), transparent)' }} />

          <h1 className="text-5xl md:text-7xl text-white leading-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-4xl md:text-5xl my-2" style={{ color: '#60B3FF' }}>✦ &amp; ✦</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg italic leading-relaxed max-w-xl mx-auto mt-4" style={{ color: 'rgba(168,216,255,0.75)' }}>
            {cat.inviteText}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{ border: '1px solid rgba(96,179,255,0.4)' }}>
            <span className="tracking-widest text-sm uppercase" style={{ color: '#60B3FF' }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span style={{ color: 'rgba(96,179,255,0.4)' }}>·</span>
                <span className="text-sm" style={{ color: '#60B3FF' }}>{invitation.eventTime}</span>
              </>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-sm flex items-center justify-center gap-1.5" style={{ color: 'rgba(168,216,255,0.6)' }}>
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl" style={{ color: 'rgba(96,179,255,0.6)' }}>↓</div>
      </section>

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: '#60B3FF' }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={cardStyle}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: '2px solid rgba(96,179,255,0.5)' }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(96,179,255,0.1)' }}>
                  <User className="w-10 h-10" style={{ color: 'rgba(96,179,255,0.5)' }} />
                </div>
              )}
              <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(168,216,255,0.6)' }}>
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
                    style={{ border: '2px solid rgba(96,179,255,0.5)' }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(96,179,255,0.1)' }}>
                    <User className="w-10 h-10" style={{ color: 'rgba(96,179,255,0.5)' }} />
                  </div>
                )}
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(168,216,255,0.6)' }}>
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
          <div className="p-8" style={glassInner}>
            {invitation.customMessage && (
              <p className="text-xl md:text-2xl italic leading-relaxed text-white mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                &ldquo;{invitation.customMessage}&rdquo;
              </p>
            )}
            {invitation.coupleStory && (
              <>
                <div className="h-px w-32 mx-auto mb-6" style={{ background: 'rgba(96,179,255,0.25)' }} />
                <p className="text-base leading-relaxed" style={{ color: 'rgba(168,216,255,0.7)' }}>{invitation.coupleStory}</p>
              </>
            )}
          </div>
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: '#60B3FF' }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={cardStyle}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: '#60B3FF' }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#60B3FF' }}>Venue</p>
            <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(168,216,255,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-colors hover:opacity-80"
                style={{ border: '1px solid rgba(96,179,255,0.5)', color: '#60B3FF' }}>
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
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: '#60B3FF' }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: '#60B3FF' }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: '1px solid rgba(96,179,255,0.2)' }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div className="p-8" style={cardStyle}>
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: '#60B3FF' }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <div className="h-px w-32 mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, rgba(96,179,255,0.4), transparent)' }} />
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(168,216,255,0.7)' }}>
          {cat.closingText}
        </p>
        <p className="text-2xl mt-6 tracking-widest" style={{ color: '#60B3FF' }}>✦ ✦ ✦</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: '#1E88E5', color: '#fff' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
