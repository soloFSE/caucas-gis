import { Compass, Filter, SearchX } from 'lucide-react';
import CardItem from './CardItem';
import { CATEGORIES } from '../data';

export default function Sidebar({
  items,
  allItems,
  selectedCategory,
  onCategory,
  searchQuery,
  activeItem,
  bookmarks,
  onSelect,
  onPlay,
  onResetFilters,
}) {
  const countFor = (id) => (id === 'all' ? allItems.length : allItems.filter((i) => i.category === id).length);

  return (
    <aside className="flex min-h-0 flex-1 flex-col border-stone-200 bg-parchment dark:border-slate-800 dark:bg-slate-950 lg:w-[35%] lg:flex-none lg:border-r">
      <div className="shrink-0 border-b border-stone-200 px-4 pb-3 pt-4 dark:border-slate-800 lg:px-5">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-clay-600">
              <Compass className="h-3.5 w-3.5" /> Карта наследия
            </p>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-800 dark:text-white">
              Чечня и Кавказ
            </h2>
          </div>
          <span className="flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            {items.length} из {allItems.length}
          </span>
        </div>

        <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:-mx-5 lg:px-5" role="tablist">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const active = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => onCategory(c.id)}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-transparent bg-slate-800 text-white shadow-sm dark:bg-white dark:text-slate-900'
                    : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" style={active ? undefined : { color: c.id === 'all' ? undefined : c.color }} />
                {c.label}
                <span className={`rounded-full px-1.5 text-[10px] ${active ? 'bg-white/20' : 'bg-stone-100 dark:bg-slate-800'}`}>
                  {countFor(c.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 lg:px-5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-stone-300 px-6 py-12 text-center dark:border-slate-700">
            <SearchX className="mb-3 h-8 w-8 text-stone-400" />
            <p className="font-semibold text-slate-700 dark:text-slate-200">Ничего не найдено</p>
            <p className="mt-1 text-sm text-stone-500">
              {searchQuery ? `По запросу «${searchQuery}» нет результатов.` : 'В этой категории пока нет записей.'}
            </p>
            <button onClick={onResetFilters} className="mt-4 text-sm font-semibold text-clay-600 hover:underline">
              Сбросить фильтры
            </button>
          </div>
        ) : (
          items.map((item) => (
            <CardItem
              key={item.id}
              item={item}
              isActive={activeItem?.id === item.id}
              isBookmarked={bookmarks.includes(item.id)}
              onSelect={onSelect}
              onPlay={onPlay}
            />
          ))
        )}

        <p className="px-2 pb-2 pt-4 text-center text-[11px] leading-relaxed text-stone-400">
          Платформа сохраняет живую память гор: ремёсла, легенды, кухню и имена мастеров.
        </p>
      </div>
    </aside>
  );
}
