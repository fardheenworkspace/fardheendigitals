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

export default function VelvetRoyal({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const gold = '#C9973A';
  const maroon = '#8B1A4A';
  const textCream = '#F0DEC0';

  const sectionCard: React.CSSProperties = {
    background: 'rgba(139,26,74,0.12)',
    border: `1px solid rgba(201,151,58,0.3)`,
    borderRadius: '20px',
    padding: '2rem',
  };

  const ornamentDivider = (
    <div className="text-center my-6 select-none tracking-widest" style={{ color: gold }}>
      ── ❖ ──
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#0F0308', color: textCream }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(15,3,8,0.5), rgba(15,3,8,0.85))' }} />

        {/* Double ornate border frame */}
        <div className="absolute inset-4 pointer-events-none" style={{ border: `1px solid rgba(201,151,58,0.25)` }} />
        <div className="absolute inset-6 pointer-events-none" style={{ border: `1px solid rgba(201,151,58,0.12)` }} />

        {/* Corner ornaments */}
        <div className="absolute top-6 left-6 text-2xl select-none" style={{ color: `${gold}99` }}>❖</div>
        <div className="absolute top-6 right-6 text-2xl select-none" style={{ color: `${gold}99` }}>❖</div>
        <div className="absolute bottom-6 left-6 text-2xl select-none" style={{ color: `${gold}99` }}>❖</div>
        <div className="absolute bottom-6 right-6 text-2xl select-none" style={{ color: `${gold}99` }}>❖</div>

        <div className="relative z-10 text-center max-w-3xl">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.4em] uppercase text-xs mb-2" style={{ color: gold }}>{cat.tagline}</p>
          <div className="h-px w-24 mx-auto mb-6" style={{ background: `linear-gradient(to right, transparent, ${gold}80, transparent)` }} />

          <h1 className="text-5xl md:text-7xl leading-tight mb-4" style={{ fontFamily: 'Georgia, serif', color: textCream }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-3xl md:text-4xl my-3" style={{ color: gold }}>── ❖ ──</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg italic leading-relaxed max-w-xl mx-auto mt-4" style={{ color: `${textCream}99` }}>
            {cat.inviteText}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{ border: `1px solid ${gold}80` }}>
            <span className="tracking-widest text-sm uppercase" style={{ color: gold }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span style={{ color: `${gold}60` }}>·</span>
                <span className="text-sm" style={{ color: gold }}>{invitation.eventTime}</span>
              </>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-sm flex items-center justify-center gap-1.5" style={{ color: `${textCream}80` }}>
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-10 animate-bounce text-xl" style={{ color: `${gold}80` }}>↓</div>
      </section>

      {ornamentDivider}

      {/* ── Countdown ── */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      {ornamentDivider}

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4" style={{ background: '#1A0510' }}>
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: gold }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={sectionCard}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: `2px solid ${gold}80` }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${maroon}40` }}>
                  <User className="w-10 h-10" style={{ color: `${gold}90` }} />
                </div>
              )}
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: textCream }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: `${textCream}80` }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="p-6 text-center" style={sectionCard}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: `2px solid ${gold}80` }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: `${maroon}40` }}>
                    <User className="w-10 h-10" style={{ color: `${gold}90` }} />
                  </div>
                )}
                <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: textCream }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: `${textCream}80` }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {ornamentDivider}

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12 text-center">
          {invitation.customMessage && (
            <p className="text-xl md:text-2xl italic leading-relaxed mb-6"
              style={{ fontFamily: 'Georgia, serif', color: textCream }}>
              &ldquo;{invitation.customMessage}&rdquo;
            </p>
          )}
          {invitation.coupleStory && (
            <>
              <div className="h-px w-32 mx-auto mb-6" style={{ background: `rgba(201,151,58,0.3)` }} />
              <p className="text-base leading-relaxed" style={{ color: `${textCream}99` }}>{invitation.coupleStory}</p>
            </>
          )}
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: gold }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      {ornamentDivider}

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={{ ...sectionCard, background: 'rgba(139,26,74,0.18)' }}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: gold }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: gold }}>Venue</p>
            <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: textCream }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: `${textCream}80` }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-opacity hover:opacity-80"
                style={{ border: `1px solid ${gold}80`, color: gold }}>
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
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: gold }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: gold }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: `1px solid ${gold}40` }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div style={{ ...sectionCard, background: 'rgba(139,26,74,0.18)' }}>
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: gold }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        {ornamentDivider}
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: `${textCream}99` }}>
          {cat.closingText}
        </p>
        <p className="text-xl mt-6 tracking-[0.3em] select-none" style={{ color: gold }}>── ❖ ──</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: gold, color: '#1A0510' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
