import { MapPin, Volume2, ChevronRight, Bookmark } from 'lucide-react';
import CoverImage from './CoverImage';
import { categoryById } from '../data';

export default function CardItem({ item, isActive, isBookmarked, onSelect, onPlay }) {
  const cat = categoryById(item.category);

  return (
    <article
      onClick={() => onSelect(item)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(item))}
      tabIndex={0}
      className={`group relative flex cursor-pointer gap-3.5 rounded-2xl border bg-white p-2.5 outline-none transition duration-200 hover:-translate-y-0.5 hover:shadow-soft focus-visible:ring-4 focus-visible:ring-clay-600/20 dark:bg-slate-900 ${
        isActive
          ? 'border-clay-600 shadow-soft ring-4 ring-clay-600/10'
          : 'border-stone-200 hover:border-stone-300 dark:border-slate-800 dark:hover:border-slate-700'
      }`}
    >
      <div className="relative h-[104px] w-[104px] shrink-0 overflow-hidden rounded-xl">
        <CoverImage
          src={item.images[0]}
          alt={item.title}
          color={cat.color}
          className="h-full w-full transition duration-500 group-hover:scale-105"
        />
        {isBookmarked && (
          <span className="absolute left-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-clay-600 shadow">
            <Bookmark className="h-3.5 w-3.5 fill-current" />
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5 pr-1">
        <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
          <span
            className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
            style={{ color: cat.color, backgroundColor: `${cat.color}14` }}
          >
            {cat.label}
          </span>
          <span className="flex items-center gap-0.5 rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-slate-800 dark:text-slate-400">
            <MapPin className="h-2.5 w-2.5" />
            {item.district}
          </span>
        </div>
        <h3 className="font-display text-[15px] font-bold leading-snug text-slate-800 dark:text-white">{item.title}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-stone-500 dark:text-slate-400">{item.preview}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlay(item);
            }}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-800/10 px-2 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-800 hover:text-white dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
          >
            <Volume2 className="h-3 w-3" />
            Аудиогид
          </button>
          <ChevronRight className="h-4 w-4 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-clay-600" />
        </div>
      </div>
    </article>
  );
}
