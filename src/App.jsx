import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MapContainer from './components/MapContainer';
import DetailDrawer from './components/DetailDrawer';
import AddModal from './components/AddModal';
import { HERITAGE_ITEMS, categoryById } from './data';

const readStore = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mapStyle, setMapStyle] = useState(() => readStore('kn-map-style', 'standard'));
  const [theme, setTheme] = useState(() => readStore('kn-theme', 'light'));
  const [bookmarks, setBookmarks] = useState(() => readStore('kn-bookmarks', []));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    writeStore('kn-theme', theme);
  }, [theme]);
  useEffect(() => writeStore('kn-map-style', mapStyle), [mapStyle]);
  useEffect(() => writeStore('kn-bookmarks', bookmarks), [bookmarks]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HERITAGE_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        item.title, item.subtitle, item.district, item.village, item.preview,
        categoryById(item.category).label, item.visit.contact, ...item.history,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const openItem = useCallback((item, play = false) => {
    setActiveItem(item);
    setAutoPlay(play);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setAutoPlay(false);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (isModalOpen) setIsModalOpen(false);
      else closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen, closeDrawer]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(id);
  }, [toast]);

  const toggleBookmark = (id) =>
    setBookmarks((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));

  const handleSubmit = () => {
    setIsModalOpen(false);
    setToast('Спасибо! Ваша история появится на карте после проверки');
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        onAdd={() => setIsModalOpen(true)}
        mapStyle={mapStyle}
        onMapStyle={setMapStyle}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
        <Sidebar
          items={filteredItems}
          allItems={HERITAGE_ITEMS}
          selectedCategory={selectedCategory}
          onCategory={setSelectedCategory}
          searchQuery={searchQuery}
          activeItem={drawerOpen ? activeItem : null}
          bookmarks={bookmarks}
          onSelect={(item) => openItem(item)}
          onPlay={(item) => openItem(item, true)}
          onResetFilters={() => {
            setSelectedCategory('all');
            setSearchQuery('');
          }}
        />

        <div className="relative order-first flex min-h-0 lg:order-none lg:flex-1">
          <MapContainer
            items={filteredItems}
            activeItem={drawerOpen ? activeItem : null}
            drawerOpen={drawerOpen}
            onSelect={(item) => openItem(item)}
            mapStyle={mapStyle}
            onMapStyle={setMapStyle}
          />
          <DetailDrawer
            item={activeItem}
            open={drawerOpen}
            autoPlay={autoPlay}
            isBookmarked={activeItem ? bookmarks.includes(activeItem.id) : false}
            onToggleBookmark={toggleBookmark}
            onClose={closeDrawer}
          />
        </div>
      </main>

      <AddModal open={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSubmit} />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[2100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-toast-in items-start gap-3 rounded-2xl border border-emerald-800/20 bg-white p-4 shadow-2xl dark:border-emerald-400/20 dark:bg-slate-800"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">Отправлено на модерацию</p>
            <p className="mt-0.5 text-sm text-stone-500 dark:text-slate-400">{toast}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-stone-400 hover:text-slate-700" aria-label="Закрыть уведомление">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
