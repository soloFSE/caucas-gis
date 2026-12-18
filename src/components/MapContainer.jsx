import { createElement, useEffect, useMemo, useState } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Plus, Minus, LocateFixed, Layers, X, ChevronRight, MapPin } from 'lucide-react';
import { CATEGORIES, MAP_STYLES, REGION_CENTER, REGION_ZOOM, categoryById } from '../data';
import CoverImage from './CoverImage';

const iconCache = new Map();

function pinIcon(cat, active) {
  const { color } = cat;
  const key = `${cat.id}-${active}`;
  if (iconCache.has(key)) return iconCache.get(key);
  const w = active ? 44 : 34;
  const h = Math.round(w * 1.3);
  const glyph = renderToStaticMarkup(createElement(cat.icon, { size: active ? 17 : 13, color, strokeWidth: 2.4 }));
  const html = `
    <div style="position:relative;width:${w}px;height:${h}px">
      ${active ? '<span class="pulse-ring"></span>' : ''}
      <svg viewBox="0 0 34 44" width="${w}" height="${h}" style="filter:drop-shadow(0 4px 6px rgba(15,23,42,.35))">
        <path d="M17 1C8.2 1 1 8 1 16.7 1 28.5 17 43 17 43s16-14.5 16-26.3C33 8 25.8 1 17 1z" fill="${color}" stroke="#fff" stroke-width="2"/>
        <circle cx="17" cy="16.5" r="9" fill="#fff"/>
      </svg>
      <span style="position:absolute;left:0;top:0;width:${w}px;height:${Math.round(w * 0.97)}px;display:grid;place-items:center">${glyph}</span>
    </div>`;
  const icon = L.divIcon({
    html,
    className: `heritage-marker${active ? ' is-active' : ''}`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h - 1],
    popupAnchor: [0, -h + 6],
  });
  iconCache.set(key, icon);
  return icon;
}

function FlyToActive({ activeItem, drawerOpen }) {
  const map = useMap();
  useEffect(() => {
    if (!activeItem) return;
    const zoom = Math.max(map.getZoom(), 12);
    const size = map.getSize();
    const offsetX = drawerOpen && size.x > 760 ? Math.min(560, size.x * 0.55) / 2 : 0;
    const point = map.project(activeItem.coords, zoom).add([offsetX, 0]);
    map.flyTo(map.unproject(point, zoom), zoom, { duration: 1.1 });
  }, [activeItem, drawerOpen, map]);
  return null;
}

function MapRefBridge({ onReady }) {
  const map = useMap();
  useEffect(() => {
    onReady(map);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map, onReady]);
  return null;
}

function ControlButton({ onClick, label, children, active }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`grid h-10 w-10 place-items-center transition first:rounded-t-xl last:rounded-b-xl ${
        active
          ? 'bg-clay-600 text-white'
          : 'bg-white text-slate-700 hover:bg-stone-50 hover:text-clay-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
      }`}
    >
      {children}
    </button>
  );
}

export default function MapContainer({ items, activeItem, drawerOpen, onSelect, mapStyle, onMapStyle }) {
  const [map, setMap] = useState(null);
  const [legendOpen, setLegendOpen] = useState(true);
  const style = MAP_STYLES[mapStyle];

  const markers = useMemo(
    () =>
      items.map((item) => {
        const cat = categoryById(item.category);
        const active = activeItem?.id === item.id;
        return { item, cat, active, icon: pinIcon(cat, active) };
      }),
    [items, activeItem]
  );

  return (
    <section className="relative h-[42vh] shrink-0 overflow-hidden lg:h-auto lg:flex-1" aria-label="Карта">
      <LeafletMap
        center={REGION_CENTER}
        zoom={REGION_ZOOM}
        zoomControl={false}
        className="h-full w-full"
        worldCopyJump
      >
        <TileLayer key={mapStyle} url={style.url} attribution={style.attribution} maxZoom={style.maxZoom ?? 18} />
        <MapRefBridge onReady={setMap} />
        <FlyToActive activeItem={activeItem} drawerOpen={drawerOpen} />

        {markers.map(({ item, cat, active, icon }) => (
          <Marker
            key={item.id}
            position={item.coords}
            icon={icon}
            zIndexOffset={active ? 1000 : 0}
            eventHandlers={{
              mouseover: (e) => e.target.openPopup(),
              click: () => onSelect(item),
            }}
          >
            <Popup className="heritage-popup" closeButton offset={[0, 0]} autoPan={false}>
              <div className="relative h-28 w-full">
                <CoverImage src={item.images[0]} alt={item.title} color={cat.color} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span
                  className="absolute bottom-2 left-3 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
                  style={{ backgroundColor: cat.color }}
                >
                  {cat.label}
                </span>
              </div>
              <div className="p-3">
                <p className="font-display text-sm font-bold leading-snug">{item.title}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-stone-500">
                  <MapPin className="h-3 w-3" /> {item.district}
                </p>
                <button
                  onClick={() => onSelect(item)}
                  className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-lg bg-clay-600 py-1.5 text-xs font-semibold text-white transition hover:bg-clay-700"
                >
                  Подробнее <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </LeafletMap>

      {/* Floating controls */}
      <div className={`absolute right-4 top-4 z-[500] flex flex-col gap-2 transition-opacity ${drawerOpen ? 'lg:pointer-events-none lg:opacity-0' : ''}`}>
        <div className="flex flex-col divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 shadow-soft dark:divide-slate-700 dark:border-slate-700">
          <ControlButton label="Приблизить" onClick={() => map?.zoomIn()}>
            <Plus className="h-4 w-4" />
          </ControlButton>
          <ControlButton label="Отдалить" onClick={() => map?.zoomOut()}>
            <Minus className="h-4 w-4" />
          </ControlButton>
        </div>
        <div className="flex flex-col divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 shadow-soft dark:divide-slate-700 dark:border-slate-700">
          <ControlButton label="К центру региона" onClick={() => map?.flyTo(REGION_CENTER, REGION_ZOOM, { duration: 1 })}>
            <LocateFixed className="h-4 w-4" />
          </ControlButton>
          <ControlButton label="Легенда и слои" active={legendOpen} onClick={() => setLegendOpen((v) => !v)}>
            <Layers className="h-4 w-4" />
          </ControlButton>
        </div>
      </div>

      {legendOpen && (
        <div className="absolute bottom-6 left-4 z-[500] w-56 animate-pop-in rounded-2xl border border-stone-200 bg-white/95 p-3.5 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-500 dark:text-slate-400">Легенда</p>
            <button onClick={() => setLegendOpen(false)} className="text-stone-400 hover:text-slate-700" aria-label="Скрыть легенду">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="space-y-1.5">
            {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
              <li key={c.id} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                <span className="h-3 w-3 rounded-full ring-2 ring-white dark:ring-slate-900" style={{ backgroundColor: c.color }} />
                {c.label}
              </li>
            ))}
          </ul>
          <p className="mb-1.5 mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-stone-500 dark:text-slate-400">Подложка</p>
          <div className="grid grid-cols-3 gap-1">
            {Object.entries(MAP_STYLES).map(([k, s]) => (
              <button
                key={k}
                onClick={() => onMapStyle(k)}
                className={`rounded-lg py-1.5 text-[10px] font-semibold transition ${
                  mapStyle === k
                    ? 'bg-slate-800 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
