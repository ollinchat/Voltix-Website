import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applyAccessibilitySettings,
  DEFAULT_ACCESSIBILITY_SETTINGS,
  readAccessibilitySettings,
  resetAccessibilitySettings,
  type AccessibilitySettings,
  type FontScaleLevel,
} from '../../lib/accessibility';
import { useI18n } from '../../i18n';

const ACCESSIBILITY_STATEMENT_HREF = '/legal#accessibility';

const FOCUSABLE_SELECTOR = 'button:not([disabled]), a[href]';

const panelFocus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 focus-visible:ring-offset-white';

const stateTagClass =
  'font-mono text-[10px] uppercase tracking-wide rtl:font-sans rtl:text-xs rtl:normal-case rtl:tracking-normal';

const stepButtonClass = `${panelFocus} flex h-9 w-9 items-center justify-center border border-slate-300 bg-white text-lg font-bold text-[#0A2540] transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`;

type ToggleKey = 'highContrast' | 'highlightLinks' | 'reduceMotion' | 'readableSpacing';

function clampFontScale(value: number): FontScaleLevel {
  if (value <= 0) return 0;
  if (value >= 3) return 3;
  return value as FontScaleLevel;
}

function ToggleRow({
  label,
  active,
  onLabel,
  offLabel,
  onToggle,
}: {
  label: string;
  active: boolean;
  onLabel: string;
  offLabel: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      className={`${panelFocus} flex w-full items-center justify-between gap-3 border px-3 py-2.5 text-start text-sm font-medium transition-colors ${
        active
          ? 'border-[#0B1B33] bg-[#0B1B33] text-white'
          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
      }`}
    >
      <span>{label}</span>
      <span className={`${stateTagClass} shrink-0 ${active ? 'text-sky-300' : 'text-slate-500'}`}>
        {active ? onLabel : offLabel}
      </span>
    </button>
  );
}

export function AccessibilityWidget() {
  const { t, isRtl } = useI18n();
  const a11y = t.accessibility;
  const [panelOpen, setPanelOpen] = useState(false);
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY_SETTINGS);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const commitSettings = useCallback((next: AccessibilitySettings) => {
    setSettings(next);
    applyAccessibilitySettings(next);
  }, []);

  useEffect(() => {
    const stored = readAccessibilitySettings();
    setSettings(stored);
    applyAccessibilitySettings(stored);
  }, []);

  useEffect(() => {
    if (!panelOpen) return;

    const focusFirstControl = () => {
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
    };

    const focusFrame = window.requestAnimationFrame(focusFirstControl);

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setPanelOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanelOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [panelOpen]);

  const toggle = (key: ToggleKey) => {
    commitSettings({ ...settings, [key]: !settings[key] });
  };

  const stepFontSize = (delta: number) => {
    commitSettings({ ...settings, fontScale: clampFontScale(settings.fontScale + delta) });
  };

  const handleReset = () => {
    const defaults = resetAccessibilitySettings();
    setSettings(defaults);
    setPanelOpen(false);
    triggerRef.current?.focus();
  };

  const hasActiveSettings =
    settings.highContrast ||
    settings.highlightLinks ||
    settings.reduceMotion ||
    settings.readableSpacing ||
    settings.fontScale !== DEFAULT_ACCESSIBILITY_SETTINGS.fontScale;

  const toggles: Array<{ key: ToggleKey; label: string }> = [
    { key: 'highContrast', label: a11y.highContrast },
    { key: 'highlightLinks', label: a11y.highlightLinks },
    { key: 'reduceMotion', label: a11y.reduceMotion },
    { key: 'readableSpacing', label: a11y.readableSpacing },
  ];

  return (
    <div className="pointer-events-auto relative flex flex-col items-end">
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            dir={isRtl ? 'rtl' : 'ltr'}
            className="mb-3 w-72 border border-slate-200 bg-white p-4 text-start shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={a11y.title}
          >
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0A2540] rtl:font-sans rtl:text-sm rtl:normal-case rtl:tracking-normal">
              {a11y.title}
            </p>

            <div className="space-y-2">
              <div className="border border-slate-200 bg-slate-50 px-3 py-2.5">
                <p className="mb-2 text-sm font-medium text-slate-800">{a11y.fontSize}</p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => stepFontSize(-1)}
                    disabled={settings.fontScale === 0}
                    className={stepButtonClass}
                    aria-label={a11y.decreaseFont}
                  >
                    −
                  </button>
                  <span className={`${stateTagClass} text-slate-600`} aria-live="polite">
                    {a11y.fontScale[settings.fontScale]}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepFontSize(1)}
                    disabled={settings.fontScale === 3}
                    className={stepButtonClass}
                    aria-label={a11y.increaseFont}
                  >
                    +
                  </button>
                </div>
              </div>

              {toggles.map(({ key, label }) => (
                <ToggleRow
                  key={key}
                  label={label}
                  active={settings[key]}
                  onLabel={a11y.on}
                  offLabel={a11y.off}
                  onToggle={() => toggle(key)}
                />
              ))}

              <button
                type="button"
                onClick={handleReset}
                className={`${panelFocus} w-full border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#0A2540] transition hover:bg-slate-100`}
              >
                {a11y.reset}
              </button>
            </div>

            <div className="mt-3 border-t border-slate-200 pt-3">
              <a
                href={ACCESSIBILITY_STATEMENT_HREF}
                onClick={() => setPanelOpen(false)}
                className={`${panelFocus} inline-flex items-center gap-1.5 text-xs font-medium text-[#0369A1] underline-offset-4 hover:underline`}
              >
                {a11y.statement}
                <span aria-hidden="true">{isRtl ? '←' : '→'}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setPanelOpen((open) => !open)}
        className={`floating-action-button focus-ring flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#0A2540] shadow-xl transition-all duration-200 hover:bg-[#1E293B] ${
          panelOpen || hasActiveSettings ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0A2540]' : ''
        }`}
        aria-label={panelOpen ? a11y.close : a11y.open}
        aria-expanded={panelOpen}
        aria-haspopup="dialog"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 text-white"
          aria-hidden
        >
          <circle cx="12" cy="4" r="2" />
          <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z" />
        </svg>
      </button>
    </div>
  );
}
