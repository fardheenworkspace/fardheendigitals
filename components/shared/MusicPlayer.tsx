'use client';

import { useState, useRef, useEffect } from 'react';
import { Music, X, Play, Pause } from 'lucide-react';

export default function MusicPlayer({ musicUrl }: { musicUrl: string }) {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 flex items-center gap-2.5 bg-black/85 backdrop-blur-md text-white px-4 py-2.5 rounded-full shadow-2xl border border-white/10">
      <audio ref={audioRef} src={musicUrl} loop />

      {playing ? (
        <div className="flex items-end gap-0.5 h-4 w-5 shrink-0">
          <span className="w-1 bg-yellow-400 rounded-sm eq-bar-1" style={{ height: 4 }} />
          <span className="w-1 bg-yellow-400 rounded-sm eq-bar-2" style={{ height: 4 }} />
          <span className="w-1 bg-yellow-400 rounded-sm eq-bar-3" style={{ height: 4 }} />
          <span className="w-1 bg-yellow-400 rounded-sm eq-bar-4" style={{ height: 4 }} />
        </div>
      ) : (
        <Music className="w-4 h-4 text-yellow-400 shrink-0" />
      )}

      <button
        onClick={() => setPlaying(p => !p)}
        className="flex items-center gap-1.5 text-sm font-medium hover:text-yellow-300 transition-colors whitespace-nowrap"
      >
        {playing ? (
          <><Pause className="w-3.5 h-3.5 text-yellow-400" /> Pause</>
        ) : (
          <><Play className="w-3.5 h-3.5 text-yellow-400" /> Play</>
        )}
      </button>

      <button
        onClick={() => { setPlaying(false); setVisible(false); }}
        className="ml-0.5 text-white/50 hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
