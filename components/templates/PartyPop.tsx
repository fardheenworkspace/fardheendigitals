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

const confettiDots = [
  { top: '8%', left: '5%', size: 12, color: '#FF6BEB', opacity: 0.4 },
  { top: '15%', left: '85%', size: 8, color: '#FFE566', opacity: 0.5 },
  { top: '25%', left: '12%', size: 16, color: '#7DF9FF', opacity: 0.3 },
  { top: '35%', left: '90%', size: 10, color: '#FF6BEB', opacity: 0.4 },
  { top: '50%', left: '3%', size: 14, color: '#FFE566', opacity: 0.35 },
  { top: '60%', left: '93%', size: 9, color: '#7DF9FF', opacity: 0.45 },
  { top: '70%', left: '8%', size: 11, color: '#FF6BEB', opacity: 0.4 },
  { top: '80%', left: '88%', size: 13, color: '#FFE566', opacity: 0.3 },
  { top: '10%', left: '45%', size: 7, color: '#7DF9FF', opacity: 0.4 },
  { top: '90%', left: '50%', size: 15, color: '#FF6BEB', opacity: 0.25 },
  { top: '5%', left: '65%', size: 6, color: '#FFE566', opacity: 0.5 },
  { top: '45%', left: '97%', size: 8, color: '#7DF9FF', opacity: 0.35 },
];

export default function PartyPop({ invitation }: { invitation: Invitation }) {
  const eventDate = new Date(invitation.eventDate);
  const cat = getCategoryContent(invitation.category);

  const sectionCard = (bgColor: string): React.CSSProperties => ({
    background: bgColor,
    borderLeft: '4px solid #FF6BEB',
    borderRadius: '16px',
    padding: '2rem',
  });

  return (
    <div className="min-h-screen" style={{ background: '#12002E', color: 'rgba(255,255,255,0.9)' }}>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Confetti dots */}
        {confettiDots.map((dot, i) => (
          <div key={i} className="absolute rounded-full pointer-events-none"
            style={{
              top: dot.top, left: dot.left,
              width: dot.size, height: dot.size,
              background: dot.color, opacity: dot.opacity,
            }} />
        ))}

        {invitation.heroPhoto && (
          <img src={invitation.heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(18,0,46,0.5) 0%, rgba(18,0,46,0.8) 100%)' }} />

        <div className="relative z-10 text-center max-w-3xl">
          <div className="text-5xl mb-4 select-none">{cat.symbol}</div>
          <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ color: '#FF6BEB' }}>{cat.tagline}</p>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4">
            {invitation.person1}
            {invitation.person2 && (
              <>
                <span className="block text-3xl md:text-4xl font-bold my-2" style={{ color: '#FF6BEB' }}>&amp;</span>
                {invitation.person2}
              </>
            )}
          </h1>

          <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            {cat.inviteText}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <span className="rounded-full px-5 py-2 text-sm font-bold" style={{ background: '#FF6BEB', color: '#12002E' }}>
              {format(eventDate, 'dd MMMM yyyy')}
            </span>
            {invitation.eventTime && (
              <span className="rounded-full px-5 py-2 text-sm font-bold" style={{ background: '#FFE566', color: '#12002E' }}>
                {invitation.eventTime}
              </span>
            )}
            {invitation.venueName && (
              <span className="rounded-full px-5 py-2 text-sm font-bold flex items-center gap-1.5" style={{ background: '#7DF9FF', color: '#12002E' }}>
                <MapPin className="w-3.5 h-3.5" />
                {invitation.venueName}
              </span>
            )}
          </div>
        </div>

        <div className="absolute bottom-8 animate-bounce text-2xl" style={{ color: '#FF6BEB' }}>↓</div>
      </section>

      {/* Emoji divider */}
      <div className="py-4 text-center text-2xl tracking-widest select-none">🎉 🎊 ✨ 🎊 🎉</div>

      {/* ── Countdown ── */}
      <section className="py-10 px-4 max-w-3xl mx-auto">
        <CountdownTimer targetDate={invitation.eventDate} theme="dark" />
      </section>

      <div className="py-4 text-center text-2xl tracking-widest select-none">🎉 🎊 ✨ 🎊 🎉</div>

      {/* ── Couple Cards ── */}
      {(invitation.person1Photo || invitation.person2Photo || invitation.person1Father || invitation.person2Father) && (
        <section className="py-12 px-4">
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#FFE566' }}>
            The {invitation.person2 ? 'Stars of the Show' : 'Birthday Star'}
          </p>
          <div className={`mx-auto grid gap-6 ${invitation.person2 ? 'max-w-4xl md:grid-cols-2' : 'max-w-sm'}`}>
            {/* Person 1 */}
            <div className="rounded-2xl p-6 text-center" style={{ background: 'rgba(255,107,235,0.1)', border: '1px solid rgba(255,107,235,0.2)' }}>
              {invitation.person1Photo ? (
                <img src={invitation.person1Photo} alt={invitation.person1}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                  style={{ border: '3px solid #FF6BEB' }} />
              ) : (
                <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(255,107,235,0.15)' }}>
                  <User className="w-10 h-10" style={{ color: '#FF6BEB' }} />
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{invitation.person1}</h3>
              {(invitation.person1Father || invitation.person1Mother) && (
                <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {invitation.person1Father && <p>S/o {invitation.person1Father}</p>}
                  {invitation.person1Mother && <p>D/o {invitation.person1Mother}</p>}
                </div>
              )}
            </div>

            {/* Person 2 */}
            {invitation.person2 && (
              <div className="rounded-2xl p-6 text-center" style={{ background: 'rgba(125,249,255,0.08)', border: '1px solid rgba(125,249,255,0.2)' }}>
                {invitation.person2Photo ? (
                  <img src={invitation.person2Photo} alt={invitation.person2}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4"
                    style={{ border: '3px solid #7DF9FF' }} />
                ) : (
                  <div className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(125,249,255,0.1)' }}>
                    <User className="w-10 h-10" style={{ color: '#7DF9FF' }} />
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{invitation.person2}</h3>
                {(invitation.person2Father || invitation.person2Mother) && (
                  <div className="text-sm space-y-0.5 mt-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    {invitation.person2Father && <p>S/o {invitation.person2Father}</p>}
                    {invitation.person2Mother && <p>D/o {invitation.person2Mother}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <div className="py-4 text-center text-2xl tracking-widest select-none">🎉 🎊 ✨ 🎊 🎉</div>

      {/* ── Message ── */}
      {(invitation.customMessage || invitation.coupleStory) && (
        <section className="max-w-3xl mx-auto px-4 py-12">
          <div style={sectionCard('rgba(255,255,255,0.05)')}>
            {invitation.customMessage && (
              <p className="text-xl md:text-2xl italic leading-relaxed text-white mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                &ldquo;{invitation.customMessage}&rdquo;
              </p>
            )}
            {invitation.coupleStory && (
              <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>{invitation.coupleStory}</p>
            )}
          </div>
        </section>
      )}

      {/* ── Events Timeline ── */}
      {invitation.events?.length > 0 && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#FFE566' }}>{cat.eventLabel}</p>
          <EventTimeline events={invitation.events} theme="dark" />
        </section>
      )}

      <div className="py-4 text-center text-2xl tracking-widest select-none">🎉 🎊 ✨ 🎊 🎉</div>

      {/* ── Venue ── */}
      {invitation.venueName && (
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto" style={sectionCard('rgba(255,255,255,0.06)')}>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5" style={{ color: '#7DF9FF' }} />
              <p className="text-xs uppercase tracking-widest" style={{ color: '#7DF9FF' }}>Party Venue</p>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{invitation.venueName}</h3>
            {invitation.venueAddress && <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>{invitation.venueAddress}</p>}
            {invitation.venueMapUrl && (
              <a href={invitation.venueMapUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-opacity hover:opacity-80"
                style={{ background: '#7DF9FF', color: '#12002E' }}>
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
          <p className="text-center tracking-widest text-xs uppercase mb-8" style={{ color: '#FFE566' }}>Memories</p>
          <PhotoGallery photos={invitation.photos} theme="dark" />
        </section>
      )}

      {/* ── Video ── */}
      {invitation.videoUrl && (
        <section className="py-12 px-4 max-w-3xl mx-auto">
          <p className="text-center tracking-widest text-xs uppercase mb-6" style={{ color: '#FF6BEB' }}>Video</p>
          <video src={invitation.videoUrl} controls className="w-full rounded-xl"
            style={{ border: '2px solid rgba(255,107,235,0.3)' }} />
        </section>
      )}

      {/* ── RSVP ── */}
      {invitation.rsvpEnabled && (
        <section className="py-12 px-4 max-w-xl mx-auto">
          <div style={sectionCard('rgba(255,107,235,0.08)')}>
            <p className="text-center tracking-widest text-xs uppercase mb-6" style={{ color: '#FF6BEB' }}>RSVP</p>
            <RSVPForm shareId={invitation.shareId} theme="dark" />
          </div>
        </section>
      )}

      <div className="py-4 text-center text-2xl tracking-widest select-none">🎉 🎊 ✨ 🎊 🎉</div>

      {/* ── Closing ── */}
      <section className="py-16 px-4 text-center">
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.7)' }}>{cat.closingText}</p>
        <p className="text-3xl mt-6">🎉 🥳 🎊</p>
      </section>

      {/* ── Fixed Download ── */}
      <a href={"/i/" + invitation.shareId + "/download"}
        className="fixed bottom-8 right-6 flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl font-bold text-sm z-50 hover:opacity-90 transition-opacity"
        style={{ background: '#FFE566', color: '#12002E' }}>
        <Download className="w-4 h-4" />
        Save PDF
      </a>

      {/* ── Music ── */}
      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} />}
    </div>
  );
}
