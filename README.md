# Живые традиции Кавказа · КАВКАЗ.НАСЛЕДИЕ

ГИС-платформа культурного наследия Чечни и Кавказа (React + Vite + Tailwind CSS + react-leaflet + Lucide).

```bash
bun install
bun run dev      # http://localhost:5173
bun run build    # production build in dist/
```

Structure: `src/data.js` (categories, map styles, mock entries), `src/components/`
(`Header`, `Sidebar`, `CardItem`, `MapContainer`, `DetailDrawer`, `AudioPlayer`, `AddModal`, `CoverImage`).

The audio guide is simulated (timer-driven); plug real files into `item.audio` and an `<audio>` element to make it play sound.
Submissions show a success toast only — wire `handleSubmit` in `App.jsx` to a backend for real moderation.
