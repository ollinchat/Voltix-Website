export const A11Y_STORAGE_KEY = 'voltix-a11y-settings';

export type FontScaleLevel = 0 | 1 | 2 | 3;

export interface AccessibilitySettings {
  highContrast: boolean;
  fontScale: FontScaleLevel;
  highlightLinks: boolean;
}

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
  highContrast: false,
  fontScale: 1,
  highlightLinks: false,
};

const FONT_SCALE_CLASSES = [
  'a11y-font-sm',
  'a11y-font-base',
  'a11y-font-lg',
  'a11y-font-xl',
] as const;

export function readAccessibilitySettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_ACCESSIBILITY_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    const fontScale =
      typeof parsed.fontScale === 'number' && parsed.fontScale >= 0 && parsed.fontScale <= 3
        ? (parsed.fontScale as FontScaleLevel)
        : DEFAULT_ACCESSIBILITY_SETTINGS.fontScale;

    return {
      highContrast: Boolean(parsed.highContrast),
      fontScale,
      highlightLinks: Boolean(parsed.highlightLinks),
    };
  } catch {
    return DEFAULT_ACCESSIBILITY_SETTINGS;
  }
}

export function applyAccessibilitySettings(settings: AccessibilitySettings) {
  const root = document.documentElement;

  root.classList.toggle('high-contrast', settings.highContrast);
  root.classList.toggle('highlight-links', settings.highlightLinks);

  FONT_SCALE_CLASSES.forEach((className, index) => {
    root.classList.toggle(className, index === settings.fontScale);
  });

  localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
}

export function resetAccessibilitySettings() {
  applyAccessibilitySettings(DEFAULT_ACCESSIBILITY_SETTINGS);
  return DEFAULT_ACCESSIBILITY_SETTINGS;
}
