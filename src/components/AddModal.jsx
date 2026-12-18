import { useEffect, useState } from 'react';
import { X, ChevronRight, ChevronLeft, Send, ImagePlus, Music, Check, PlusCircle } from 'lucide-react';
import { CATEGORIES } from '../data';
import CoverImage from './CoverImage';

const EMPTY = {
  title: '',
  category: 'crafts',
  district: '',
  short: '',
  history: '',
  imageUrl: '',
  audioName: '',
  author: '',
};

const STEPS = [
  { title: 'Основное', fields: ['title', 'district'] },
  { title: 'Описание', fields: ['short', 'history'] },
  { title: 'Медиа и автор', fields: ['author'] },
];

const LABELS = {
  title: 'Название',
  district: 'Район / регион',
  short: 'Краткое описание',
  history: 'Подробная история',
  author: 'Ваше имя',
};

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-stone-400 focus:border-clay-600 focus:bg-white focus:ring-4 focus:ring-clay-600/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

function Field({ label, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
        {label}
        {hint && <span className="font-normal text-stone-400">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

export default function AddModal({ open, onClose, onSubmit }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setStep(0);
      setForm(EMPTY);
      setErrors({});
    }
  }, [open]);

  if (!open) return null;

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const next = {};
    STEPS[step].fields.forEach((f) => {
      const v = form[f].trim();
      if (!v) next[f] = `Заполните поле «${LABELS[f]}»`;
      else if (f === 'short' && v.length < 20) next[f] = 'Минимум 20 символов';
    });
    if (step === 2 && form.imageUrl && !/^https?:\/\//.test(form.imageUrl.trim())) {
      next.imageUrl = 'Ссылка должна начинаться с http:// или https://';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => validate() && setStep((s) => s + 1);
  const submit = (e) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    if (validate()) onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
        className="flex max-h-[92vh] w-full max-w-lg animate-pop-in flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:bg-slate-900 sm:rounded-3xl"
      >
        <div className="relative shrink-0 border-b border-stone-200 px-6 pb-5 pt-6 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-slate-800 dark:hover:bg-slate-800"
            aria-label="Закрыть"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-clay-600">
            <PlusCircle className="h-3.5 w-3.5" /> Сообщество
          </p>
          <h2 id="add-title" className="font-display text-xl font-extrabold text-slate-800 dark:text-white">
            Добавить традицию
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">Поделитесь ремеслом, рецептом или легендой вашего села.</p>

          <ol className="mt-5 flex items-center gap-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-1 items-center gap-2">
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition ${
                    i < step
                      ? 'bg-emerald-800 text-white'
                      : i === step
                        ? 'bg-clay-600 text-white ring-4 ring-clay-600/15'
                        : 'bg-stone-100 text-stone-400 dark:bg-slate-800'
                  }`}
                >
                  {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className={`hidden text-xs font-semibold sm:inline ${i === step ? 'text-slate-800 dark:text-white' : 'text-stone-400'}`}>
                  {s.title}
                </span>
                {i < STEPS.length - 1 && <span className={`h-px flex-1 ${i < step ? 'bg-emerald-800' : 'bg-stone-200 dark:bg-slate-700'}`} />}
              </li>
            ))}
          </ol>
        </div>

        <div className="scrollbar-thin min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {step === 0 && (
            <>
              <Field label="Название" error={errors.title}>
                <input autoFocus className={inputCls} value={form.title} onChange={set('title')} placeholder="Например: Резьба по камню в Химое" />
              </Field>
              <Field label="Категория">
                <select className={inputCls} value={form.category} onChange={set('category')}>
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Район / регион" error={errors.district}>
                <input className={inputCls} value={form.district} onChange={set('district')} placeholder="Шаройский район, с. Химой" />
              </Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Краткое описание" hint={`${form.short.length}/160`} error={errors.short}>
                <textarea autoFocus rows={2} maxLength={160} className={inputCls} value={form.short} onChange={set('short')} placeholder="Одно-два предложения для карточки на карте" />
              </Field>
              <Field label="Подробная история" error={errors.history}>
                <textarea rows={6} className={inputCls} value={form.history} onChange={set('history')} placeholder="Расскажите, откуда пришла традиция, кто её хранит, какие легенды с ней связаны..." />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="Ссылка на изображение" hint="необязательно" error={errors.imageUrl}>
                <div className="flex gap-3">
                  <div className="relative h-[46px] w-[46px] shrink-0 overflow-hidden rounded-xl border border-dashed border-stone-300 dark:border-slate-600">
                    {form.imageUrl ? (
                      <CoverImage key={form.imageUrl} src={form.imageUrl} alt="Превью" className="h-full w-full" />
                    ) : (
                      <ImagePlus className="absolute inset-0 m-auto h-5 w-5 text-stone-400" />
                    )}
                  </div>
                  <input className={inputCls} value={form.imageUrl} onChange={set('imageUrl')} placeholder="https://..." />
                </div>
              </Field>
              <Field label="Аудиозапись рассказа" hint="необязательно">
                <span className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-stone-300 bg-stone-50 px-3.5 py-3 text-sm text-stone-500 transition hover:border-clay-600 hover:text-clay-600 dark:border-slate-600 dark:bg-slate-800">
                  <Music className="h-4 w-4 shrink-0" />
                  <span className="truncate">{form.audioName || 'Выберите MP3 / WAV / M4A (до 20 МБ)'}</span>
                  <input
                    type="file"
                    accept="audio/*"
                    className="sr-only"
                    onChange={(e) => setForm((f) => ({ ...f, audioName: e.target.files?.[0]?.name ?? '' }))}
                  />
                </span>
              </Field>
              <Field label="Ваше имя" error={errors.author}>
                <input autoFocus className={inputCls} value={form.author} onChange={set('author')} placeholder="Как подписать автора материала" />
              </Field>
              <p className="rounded-xl bg-emerald-800/5 px-3.5 py-3 text-xs leading-relaxed text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200">
                Модераторы проверят материал и свяжутся с вами при необходимости уточнений. Публикуются только достоверные сведения с уважением к традициям.
              </p>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-stone-200 bg-stone-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" /> Назад
            </button>
          ) : (
            <button type="button" onClick={onClose} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-500 hover:text-slate-800 dark:hover:text-white">
              Отмена
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="submit" className="flex items-center gap-1 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900 dark:bg-white dark:text-slate-900">
              Далее <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="submit" className="flex items-center gap-2 rounded-xl bg-clay-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-clay-700">
              <Send className="h-4 w-4" /> Отправить на модерацию
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
