import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto, Language } from '../types/property';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  language: Language;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  language,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;

  const photo = photos[activeIndex];
  const prev = () => onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const next = () => onChangeIndex((activeIndex + 1) % photos.length);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 px-3 py-6 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption[language]}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white sm:px-6">
        <p className="truncate pe-3 text-xs font-medium text-white/85 tabular-nums sm:text-sm">
          {activeIndex + 1} / {photos.length} · {photo.caption[language]}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 active:scale-95 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex w-full max-w-4xl items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={prev}
          aria-label={language === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
          className="absolute start-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85 active:scale-95 cursor-pointer sm:-start-14"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          src={photo.fullUrl}
          alt={photo.alt[language]}
          className="max-h-[74vh] w-auto max-w-full select-none rounded-lg object-contain"
          decoding="async"
          referrerPolicy="no-referrer"
        />

        <button
          type="button"
          onClick={next}
          aria-label={language === 'ar' ? 'الصورة التالية' : 'Next photo'}
          className="absolute end-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85 active:scale-95 cursor-pointer sm:-end-14"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="mt-4 max-w-xl px-4 text-center text-xs leading-relaxed text-white/80 sm:text-sm">
        {photo.alt[language]}
      </p>
      {photo.note && (
        <p className="mt-1 px-4 text-center text-[11px] font-medium text-amber-300">
          {photo.note[language]}
        </p>
      )}
    </div>
  );
}
