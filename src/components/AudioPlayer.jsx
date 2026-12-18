import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Music } from 'lucide-react';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const BARS = 28;

export default function AudioPlayer({ title, duration, autoPlay = false }) {
  const [playing, setPlaying] = useState(autoPlay);
  const [time, setTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [lang, setLang] = useState('ru');
  const lastTick = useRef(null);

  useEffect(() => {
    if (!playing) return;
    lastTick.current = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const delta = (now - lastTick.current) / 1000;
      lastTick.current = now;
      setTime((t) => {
        const next = t + delta;
        if (next >= duration) {
          setPlaying(false);
          return duration;
        }
        return next;
      });
    }, 200);
    return () => clearInterval(id);
  }, [playing, duration]);

  const toggle = () => {
    if (time >= duration) setTime(0);
    setPlaying((p) => !p);
  };

  const progress = (time / duration) * 100;
  const effectiveVolume = muted ? 0 : volume;

  return (
    <div className="rounded-2xl border border-stone-200 bg-gradient-to-br from-white to-stone-50 p-4 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-800 dark:text-emerald-300">
            <Music className="h-3.5 w-3.5" /> Аудиогид
          </p>
          <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-800 dark:text-white">{title}</p>
        </div>
        <div className="flex shrink-0 rounded-lg border border-stone-200 p-0.5 text-[10px] font-bold dark:border-slate-700">
          {[
            ['ru', 'РУС'],
            ['ce', 'НОХЧ'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setLang(k)}
              className={`rounded-md px-2 py-1 transition ${
                lang === k ? 'bg-emerald-800 text-white' : 'text-stone-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          aria-label={playing ? 'Пауза' : 'Воспроизвести'}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay-600 text-white shadow-soft transition hover:bg-clay-700 active:scale-95"
        >
          {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex h-7 items-center gap-[3px]" aria-hidden="true">
            {Array.from({ length: BARS }).map((_, i) => {
              const filled = (i / BARS) * 100 < progress;
              const h = 30 + ((i * 37) % 70);
              return (
                <span
                  key={i}
                  className={`w-full origin-center rounded-full transition-colors ${
                    filled ? 'bg-clay-600' : 'bg-stone-300 dark:bg-slate-600'
                  } ${playing ? 'animate-wave' : ''}`}
                  style={{
                    height: `${h * (0.4 + effectiveVolume * 0.6)}%`,
                    animationDelay: `${(i % 7) * 0.11}s`,
                    animationDuration: `${0.8 + (i % 5) * 0.15}s`,
                  }}
                />
              );
            })}
          </div>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={time}
            onChange={(e) => setTime(Number(e.target.value))}
            aria-label="Позиция воспроизведения"
            className="range-clay h-1.5 w-full cursor-pointer"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-stone-500 dark:text-slate-400">
            <span>{fmt(time)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-stone-200 pt-3 dark:border-slate-700">
        <button
          onClick={() => {
            setTime(0);
            setPlaying(false);
          }}
          className="grid h-7 w-7 place-items-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-slate-800 dark:hover:bg-slate-700 dark:hover:text-white"
          aria-label="С начала"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => setMuted((m) => !m)}
          className="grid h-7 w-7 place-items-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-slate-800 dark:hover:bg-slate-700 dark:hover:text-white"
          aria-label={muted ? 'Включить звук' : 'Выключить звук'}
        >
          {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={effectiveVolume}
          onChange={(e) => {
            setVolume(Number(e.target.value));
            setMuted(false);
          }}
          aria-label="Громкость"
          className="range-clay h-1 w-24 cursor-pointer"
        />
        <span className="ml-auto text-[10px] text-stone-400">
          {lang === 'ru' ? 'Озвучка на русском' : 'Озвучка на чеченском'} · демо
        </span>
      </div>
    </div>
  );
}
