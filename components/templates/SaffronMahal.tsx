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

const indianDivider = (
  <div className="text-center my-6 tracking-widest select-none text-xl" style={{ color: '#C9A84C' }}>
    ⸻ ✿ ⸻
  </div>
);

export default function SaffronMahal({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const saffron = '#D4500A';
  const deepRed = '#8B0000';
  const gold = '#C9A84C';
  const ivory = '#FFF8E8';

  const cardStyle: React.CSSProperties = {
    background: ivory,
    border: `1px solid ${saffron}40`,
    borderRadius: '16px',
  };

  const goldBorderCard: React.CSSProperties = {
    background: ivory,
    border: `2px solid ${gold}60`,
    borderRadius: '16px',
    boxShadow: `0 0 0 4px ${gold}15`,
  };

  return (
    <div className="min-h-screen" style={{ background: ivory, color: '#2C1200' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {invitation.heroPhoto ? (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${saffron}, ${deepRed})` }} />
        )}

        {/* Warm saffron gradient overlay from bottom */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to top, rgba(212,80,10,0.85) 0%, rgba(139,0,0,0.55) 50%, rgba(44,18,0,0.4) 100%)`,
        }} />

        {/* Decorative arch / ornate top border shape */}
        <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none" style={{
          background: `linear-gradient(to bottom, rgba(201,168,76,0.25), transparent)`,
          borderBottom: `3px solid ${gold}60`,
        }} />

        {/* Corner ornaments */}
        <div className="absolute top-5 left-5 text-3xl select-none" style={{ color: `${gold}99` }}>✿</div>
        <div className="absolute top-5 right-5 text-3xl select-none" style={{ color: `${gold}99` }}>✿</div>
        <div className="absolute bottom-5 left-5 text-3xl select-none" style={{ color: `${gold}99` }}>✿</div>
        <div className="absolute bottom-5 right-5 text-3xl select-none" style={{ color: `${gold}99` }}>✿</div>

        {/* Inner ornate border */}
        <div className="absolute inset-4 pointer-events-none" style={{ border: `1px solid ${gold}35`, borderRadius: '4px' }} />

        <div className="relative z-10 text-center max-w-3xl px-6">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.4em] uppercase text-xs mb-2 text-white/85">{cat.tagline}</p>
          <div className="h-px w-24 mx-auto mb-6" style={{ background: `linear-gradient(to right, transparent, ${gold}90, transparent)` }} />

          <h1 className="text-5xl md:text-7xl text-white leading-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-3xl md:text-4xl my-3" style={{ color: gold }}>⸻ ✿ ⸻</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg italic leading-relaxed max-w-xl mx-auto mt-4 text-white/75">
            {cat.inviteText}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{ border: `1px solid ${gold}80`, background: 'rgba(255,255,255,0.12)' }}>
            <span className="tracking-widest text-sm uppercase" style={{ color: gold }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span style={{ color: `${gold}70` }}>·</span>
                <span className="text-sm" style={{ color: gold }}>{invitation.eventTime}</span>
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

      {indianDivider}

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="golden" />
      </section>

      {indianDivider}

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: saffron }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={goldBorderCard}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: `3px solid ${gold}` }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${saffron}15` }}>
                  <User className="w-10 h-10" style={{ color: saffron }} />
                </div>
              )}
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: deepRed }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(44,18,0,0.65)' }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="p-6 text-center" style={goldBorderCard}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: `3px solid ${gold}` }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: `${saffron}15` }}>
                    <User className="w-10 h-10" style={{ color: saffron }} />
                  </div>
                )}
                <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: deepRed }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(44,18,0,0.65)' }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {indianDivider}

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          <div style={cardStyle} className="p-8">
            {invitation.customMessage && (
              <p className="text-xl md:text-2xl italic leading-relaxed mb-6"
                style={{ fontFamily: 'Georgia, serif', color: deepRed }}>
                &ldquo;{invitation.customMessage}&rdquo;
              </p>
            )}
            {invitation.coupleStory && (
              <>
                <div className="h-px w-32 mx-auto mb-6" style={{ background: `${gold}60` }} />
                <p className="text-base leading-relaxed" style={{ color: 'rgba(44,18,0,0.7)' }}>{invitation.coupleStory}</p>
              </>
            )}
          </div>
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: saffron }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="golden" />
        </section>
      )}

      {indianDivider}

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={cardStyle}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: saffron }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: saffron }}>Venue</p>
            <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: deepRed }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(44,18,0,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-opacity hover:opacity-80"
                style={{ background: saffron, color: '#fff' }}>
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
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: saffron }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="light" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: saffron }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: `1px solid ${saffron}30` }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div style={cardStyle} className="p-8">
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: saffron }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="golden" />
          </div>
        </section>
      )}

      {indianDivider}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(44,18,0,0.7)' }}>
          {cat.closingText}
        </p>
        <p className="mt-6 text-xl tracking-widest select-none" style={{ color: gold }}>✿ ✿ ✿</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: saffron, color: '#fff' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
