import { useEffect, useRef, useState } from 'react';
import { LOCALE_LABELS, LOCALES } from '../../i18n/config';
import { useI18n } from '../../i18n';
import type { Locale } from '../../i18n/types';

interface LanguageToggleProps {
  /** `onHero` = high-contrast control over bright hero media */
  variant?: 'default' | 'onHero';
}

export function LanguageToggle({ variant = 'default' }: LanguageToggleProps) {
  const { locale, setLocale, isRtl } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const onHero = variant === 'onHero';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const otherLocales = LOCALES.filter((code) => code !== locale);

  const selectLocale = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  const typeClass = isRtl
    ? 'header-action text-[13px] font-semibold leading-snug tracking-normal lg:text-[14px]'
    : 'header-action text-[13px] font-semibold leading-snug tracking-[0.02em] lg:text-[14px]';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`focus-ring inline-flex min-w-[3.25rem] items-center justify-center gap-1.5 rounded-md border px-4 py-2 shadow-sm transition-colors ${typeClass} ${
          onHero
            ? 'border-white/55 bg-white/10 text-white hover:border-white hover:bg-white/20'
            : 'border-slate-200 bg-white text-[#1a2d4a] hover:border-slate-300 hover:bg-slate-50'
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        {LOCALE_LABELS[locale]}
        <svg
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''} ${
            onHero ? 'text-white/80' : 'text-slate-400'
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute end-0 z-50 mt-2 min-w-[4.5rem] overflow-hidden rounded-md border border-slate-200 bg-white shadow-lg"
        >
          {otherLocales.map((code) => (
            <button
              key={code}
              type="button"
              role="option"
              onClick={() => selectLocale(code)}
              className={`focus-ring block w-full px-4 py-2.5 text-start text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#1a2d4a] ${typeClass}`}
            >
              {LOCALE_LABELS[code]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
