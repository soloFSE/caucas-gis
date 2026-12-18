import { Search, PlusCircle, X, Map as MapIcon, Satellite, Moon, Sun } from 'lucide-react';
import { MAP_STYLES } from '../data';

const STYLE_ICONS = { standard: MapIcon, satellite: Satellite, dark: Moon };

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0 drop-shadow-md" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f97316" />
            <stop offset="1" stopColor="#b45309" />
          </linearGradient>
          <clipPath id="logo-c">
            <circle cx="24" cy="20.5" r="10" />
          </clipPath>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#logo-g)" />
        <path d="M24 5.5C15.4 5.5 8.5 12.2 8.5 20.6 8.5 31.8 24 43.5 24 43.5S39.5 31.8 39.5 20.6C39.5 12.2 32.6 5.5 24 5.5Z" fill="#fff" />
        <circle cx="24" cy="20.5" r="10" fill="#fff7ed" />
        <g clipPath="url(#logo-c)">
          <circle cx="19" cy="15" r="2.4" fill="#ea580c" />
          <path d="M12 31 L19.5 19 L23 23.5 L28 14.5 L37 31 Z" fill="#065f46" />
          <path d="M28 14.5 L30.6 19.2 L28.6 18.4 L27 20 L26 18.2 Z" fill="#fff" />
        </g>
        <circle cx="24" cy="20.5" r="10" fill="none" stroke="#065f46" strokeWidth="1.6" />
      </svg>
      <div className="leading-tight">
        <div className="font-display text-[15px] font-extrabold tracking-tight text-slate-800 dark:text-white">
          Живые традиции
        </div>
        <span className="inline-block rounded-md bg-emerald-800/10 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
          КАВКАЗ.НАСЛЕДИЕ
        </span>
      </div>
    </div>
  );
}

export default function Header({ searchQuery, onSearch, onAdd, mapStyle, onMapStyle, theme, onToggleTheme }) {
  return (
    <header className="z-[1200] flex shrink-0 flex-wrap items-center gap-3 border-b border-stone-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 lg:flex-nowrap lg:px-6">
      <Logo />

      <div className="order-last w-full lg:order-none lg:mx-auto lg:max-w-xl lg:flex-1">
        <label className="group relative block">
          <span className="sr-only">Поиск</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 group-focus-within:text-clay-600" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Поиск ремесел, легенд, мастеров, районов..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-stone-400 focus:border-clay-600 focus:bg-white focus:ring-4 focus:ring-clay-600/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-stone-400 hover:bg-stone-200 hover:text-slate-700 dark:hover:bg-slate-700"
              aria-label="Очистить поиск"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      <div className="ml-auto flex items-center gap-2 lg:ml-0">
        <div className="hidden items-center rounded-xl border border-stone-200 bg-stone-50 p-1 dark:border-slate-700 dark:bg-slate-800 md:flex" role="radiogroup" aria-label="Стиль карты">
          {Object.entries(MAP_STYLES).map(([key, s]) => {
            const Icon = STYLE_ICONS[key];
            const active = mapStyle === key;
            return (
              <button
                key={key}
                role="radio"
                aria-checked={active}
                onClick={() => onMapStyle(key)}
                title={s.label}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-clay-700 shadow-sm dark:bg-slate-700 dark:text-clay-500'
                    : 'text-stone-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">{s.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onToggleTheme}
          className="grid h-10 w-10 place-items-center rounded-xl border border-stone-200 text-stone-500 transition hover:border-clay-600 hover:text-clay-600 dark:border-slate-700 dark:text-slate-300"
          aria-label={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={onAdd}
          className="flex h-10 items-center gap-2 rounded-xl bg-clay-600 px-4 text-sm font-semibold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Добавить традицию</span>
        </button>
      </div>
    </header>
  );
}
