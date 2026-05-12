'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  photos: string[];
  theme?: 'dark' | 'light' | 'sepia';
}

export default function PhotoGallery({ photos, theme = 'light' }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterClass = theme === 'sepia' ? 'sepia hover:sepia-0 transition-all duration-300' : '';
  const borderClass = theme === 'dark' ? 'hover:border-[#C9A84C] border-2 border-transparent' : 'hover:shadow-lg';

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {photos.map((photo, i) => (
          <div
            key={i}
            className={`aspect-square cursor-pointer overflow-hidden rounded-lg ${borderClass} transition-all`}
            onClick={() => setLightboxIndex(i)}
          >
            <img
              src={photo}
              alt={`Photo ${i + 1}`}
              className={`w-full h-full object-cover ${filterClass}`}
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-8 h-8" />
          </button>
          {lightboxIndex > 0 && (
            <button
              className="absolute left-4 text-white hover:text-gray-300 z-10"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
          )}
          {lightboxIndex < photos.length - 1 && (
            <button
              className="absolute right-4 text-white hover:text-gray-300 z-10"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          )}
          <img
            src={photos[lightboxIndex]}
            alt="Full size"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 text-white/60 text-sm">
            {lightboxIndex + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
