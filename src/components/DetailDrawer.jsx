import { useEffect, useState } from 'react';
import {
  X, Bookmark, MapPin, BookOpen, Layers, Compass, ChevronLeft, ChevronRight, Copy, Check, Phone, Clock, Navigation,
} from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import CoverImage from './CoverImage';
import { categoryById } from '../data';

function Section({ icon: Icon, title, children, color = '#ea580c' }) {
  return (
    <section className="border-t border-stone-200 px-6 py-6 dark:border-slate-800">
      <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-slate-800 dark:text-white">
        <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ backgroundColor: `${color}18`, color }}>
          <Icon className="h-4 w-4" />
        </span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function DetailDrawer({ item, open, autoPlay, isBookmarked, onToggleBookmark, onClose }) {
  const [shown, setShown] = useState(item);
  const [imgIndex, setImgIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Keep the last item rendered during the slide-out animation.
  useEffect(() => {
    if (item) {
      setShown(item);
      setImgIndex(0);
      setCopied(false);
    }
  }, [item]);

  if (!shown) return null;
  const cat = categoryById(shown.category);
  const images = shown.images;
  const coordsText = `${shown.coords[0].toFixed(4)}° N, ${shown.coords[1].toFixed(4)}° E`;

  const copyCoords = async () => {
    try {
      await navigator.clipboard.writeText(`${shown.coords[0]}, ${shown.coords[1]}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[1300] bg-slate-900/40 backdrop-blur-[2px] transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        aria-hidden={!open}
        aria-label={shown.title}
        className={`fixed inset-x-0 bottom-0 top-12 z-[1400] flex flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-slate-900 lg:absolute lg:inset-y-0 lg:left-auto lg:right-0 lg:top-0 lg:w-[min(560px,55%)] lg:rounded-none lg:border-l lg:border-stone-200 lg:dark:border-slate-800 ${
          open ? 'translate-y-0 lg:translate-x-0' : 'translate-y-full lg:translate-y-0 lg:translate-x-full'
        }`}
      >
        <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto">
          {/* Hero gallery */}
          <div className="relative h-72 shrink-0 bg-slate-800 sm:h-80">
            {images.map((src, i) => (
              <div
                key={src + i}
                className={`absolute inset-0 transition-opacity duration-500 ${i === imgIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <CoverImage src={src} alt={`${shown.title} — фото ${i + 1}`} color={cat.color} className="h-full w-full" />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-slate-950/40" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
              <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-clay-600" />
                {shown.district}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => onToggleBookmark(shown.id)}
                  aria-label={isBookmarked ? 'Убрать из избранного' : 'В избранное'}
                  className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${
                    isBookmarked ? 'bg-clay-600 text-white' : 'bg-white/90 text-slate-700 hover:text-clay-600'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Закрыть"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-slate-700 backdrop-blur transition hover:bg-white hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
                  aria-label="Предыдущее фото"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
                  aria-label="Следующее фото"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <div className="absolute inset-x-0 bottom-0 p-6">
              <span
                className="mb-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white"
                style={{ backgroundColor: cat.color }}
              >
                {cat.label}
              </span>
              <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                {shown.title}
              </h2>
              <p className="mt-1 text-sm text-white/80">{shown.subtitle}</p>
              {images.length > 1 && (
                <div className="mt-3 flex gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      aria-label={`Фото ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${i === imgIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="px-6 py-5">
            <AudioPlayer
              key={shown.id + (autoPlay ? '-auto' : '')}
              title={`Аудиогид: ${shown.audio.title}`}
              duration={shown.audio.duration}
              autoPlay={autoPlay && open}
            />
          </div>

          <Section icon={BookOpen} title="История и значение">
            <div className="space-y-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {shown.history.map((p, i) => (
                <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-4xl first-letter:font-extrabold first-letter:leading-none first-letter:text-clay-600' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </Section>

          <Section icon={Layers} title={shown.featuresTitle} color="#065f46">
            <ol className="space-y-2.5">
              {shown.features.map((f, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-800 text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                  {f}
                </li>
              ))}
            </ol>
          </Section>

          <Section icon={Compass} title="Как посетить / Локация" color="#0e7490">
            <div className="space-y-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-800/60">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay-600" />
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">{shown.village}</p>
                  <p className="text-stone-500 dark:text-slate-400">{shown.visit.place}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Navigation className="h-4 w-4 shrink-0 text-clay-600" />
                <code className="font-mono text-xs text-slate-700 dark:text-slate-300">{coordsText}</code>
                <button
                  onClick={copyCoords}
                  className="ml-auto flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-semibold text-stone-600 transition hover:border-clay-600 hover:text-clay-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Скопировано' : 'GPS'}
                </button>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-clay-600" />
                <p className="text-slate-600 dark:text-slate-300">{shown.visit.contact}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clay-600" />
                <p className="text-slate-600 dark:text-slate-300">{shown.visit.hours}</p>
              </div>
            </div>
            <a
              href={`https://www.openstreetmap.org/?mlat=${shown.coords[0]}&mlon=${shown.coords[1]}#map=13/${shown.coords[0]}/${shown.coords[1]}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-3 text-sm font-semibold text-white transition hover:bg-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-stone-100"
            >
              <Navigation className="h-4 w-4" /> Проложить маршрут
            </a>
          </Section>
        </div>
      </aside>
    </>
  );
}
