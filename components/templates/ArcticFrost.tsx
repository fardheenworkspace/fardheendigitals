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

export default function ArcticFrost({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const blue = '#2196F3';
  const lightBlue = '#90CAF9';

  const frostCard: React.CSSProperties = {
    background: 'rgba(255,255,255,0.7)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(33,150,243,0.15)',
    borderRadius: '20px',
  };

  const dividerStyle: React.CSSProperties = {
    height: '1px',
    background: `rgba(144,202,249,0.4)`,
    width: '100%',
    margin: '0 auto',
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #EBF4FF 0%, #F0F7FF 100%)', color: '#1565C0' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(235,244,255,0.4), rgba(240,247,255,0.7))' }} />

        {/* Frosted glass panel centered */}
        <div className="relative z-10 text-center max-w-2xl w-full p-10 md:p-14 mx-4" style={frostCard}>
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.35em] uppercase text-xs mb-2" style={{ color: lightBlue }}>
            {cat.tagline}
          </p>
          <div className="h-px w-20 mx-auto mb-6" style={{ background: `linear-gradient(to right, transparent, ${lightBlue}, transparent)` }} />

          <h1 className="text-5xl md:text-6xl leading-tight mb-4" style={{ fontFamily: 'Georgia, serif', color: '#1565C0' }}>
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-3xl my-2" style={{ color: lightBlue }}>&amp;</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base italic leading-relaxed max-w-lg mx-auto mt-4" style={{ color: 'rgba(21,101,192,0.7)' }}>
            {cat.inviteText}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{ border: `1px solid rgba(33,150,243,0.3)`, background: 'rgba(255,255,255,0.6)' }}>
            <span className="tracking-widest text-sm uppercase" style={{ color: blue }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <>
                <span style={{ color: lightBlue }}>·</span>
                <span className="text-sm" style={{ color: blue }}>{invitation.eventTime}</span>
              </>
            )}
          </div>

          {invitation.venueName && (
            <p className="mt-3 text-sm flex items-center justify-center gap-1.5" style={{ color: 'rgba(21,101,192,0.6)' }}>
              <MapPin className="w-3.5 h-3.5" />
              {invitation.venueName}
            </p>
          )}
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl" style={{ color: lightBlue }}>↓</div>
      </section>

      <div className="px-8 py-4"><div style={dividerStyle} /></div>

      {/* ── Countdown ── */}
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="light" />
      </section>

      <div className="px-8 py-4"><div style={dividerStyle} /></div>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-16 px-4">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: lightBlue }}>
            The {invitation.person2 ? 'Couple' : 'Celebrant'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="p-6 text-center" style={frostCard}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: `2px solid rgba(33,150,243,0.4)` }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(33,150,243,0.1)' }}>
                  <User className="w-10 h-10" style={{ color: lightBlue }} />
                </div>
              )}
              <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: '#1565C0' }}>{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(21,101,192,0.65)' }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="p-6 text-center" style={frostCard}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: `2px solid rgba(33,150,243,0.4)` }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(33,150,243,0.1)' }}>
                    <User className="w-10 h-10" style={{ color: lightBlue }} />
                  </div>
                )}
                <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: '#1565C0' }}>{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(21,101,192,0.65)' }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="px-8 py-4"><div style={dividerStyle} /></div>

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-16 text-center">
          <div style={frostCard} className="p-8">
            {invitation.customMessage && (
              <p className="text-xl md:text-2xl italic leading-relaxed mb-6"
                style={{ fontFamily: 'Georgia, serif', color: '#1565C0' }}>
                &ldquo;{invitation.customMessage}&rdquo;
              </p>
            )}
            {invitation.coupleStory && (
              <>
                <div style={{ ...dividerStyle, width: '8rem', margin: '0 auto 1.5rem' }} />
                <p className="text-base leading-relaxed" style={{ color: 'rgba(21,101,192,0.7)' }}>{invitation.coupleStory}</p>
              </>
            )}
          </div>
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-16 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: lightBlue }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="light" />
        </section>
      )}

      <div className="px-8 py-4"><div style={dividerStyle} /></div>

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto p-8 text-center" style={frostCard}>
            <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: blue }} />
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: lightBlue }}>Venue</p>
            <h3 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', color: '#1565C0' }}>{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(21,101,192,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm transition-opacity hover:opacity-80"
                style={{ border: `1px solid rgba(33,150,243,0.4)`, color: blue }}>
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </a>
            )}
          </div>
        </section>
      )}

      {/* ── Gallery ── */}
      {invitation.photos?.length > 0 && (
        <section className="py-16 px-4 max-w-5xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: lightBlue }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="light" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-16 px-4 max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: lightBlue }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: `1px solid rgba(33,150,243,0.2)` }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-16 px-4 max-w-xl mx-auto">
          <div style={frostCard} className="p-8">
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{ color: lightBlue }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="blush" />
          </div>
        </section>
      )}

      <div className="px-8 py-4"><div style={dividerStyle} /></div>

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif', color: 'rgba(21,101,192,0.7)' }}>
          {cat.closingText}
        </p>
        <p className="text-2xl mt-6 tracking-widest" style={{ color: lightBlue }}>✦ ✦ ✦</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-semibold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: blue, color: '#fff' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
