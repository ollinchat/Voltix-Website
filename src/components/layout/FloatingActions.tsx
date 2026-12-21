import { useI18n } from '../../i18n';
import { AccessibilityWidget } from './AccessibilityWidget';

const PHONE_HREF = 'tel:+972522353172';
const WHATSAPP_HREF = 'https://wa.me/972522353172';

const brandButtonClass =
  'floating-action-button focus-ring pointer-events-auto flex h-14 w-14 items-center justify-center bg-[#1E293B] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#152238] hover:shadow-xl';

const iconClassName = 'block h-6 w-6 shrink-0';

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClassName}
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={iconClassName} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.004 2C6.477 2 2 6.477 2 12.004c0 1.76.457 3.415 1.258 4.855L2 22l5.291-1.238A9.955 9.955 0 0 0 12.004 22C17.53 22 22 17.53 22 12.004 22 6.477 17.53 2 12.004 2zm0 18.182a8.16 8.16 0 0 1-4.162-1.137l-.299-.178-3.137.734.746-3.058-.195-.313A8.155 8.155 0 0 1 3.818 12c0-4.515 3.667-8.182 8.182-8.182S20.182 7.485 20.182 12 16.515 20.182 12.004 20.182z" />
    </svg>
  );
}

export function FloatingActions() {
  const { t } = useI18n();

  return (
    <aside
      className="pointer-events-none fixed bottom-6 end-6 z-50 flex flex-col gap-3"
      aria-label={t.accessibility.quickActions}
    >
      <a href={PHONE_HREF} className={brandButtonClass} aria-label={t.accessibility.call}>
        <span className="flex h-6 w-6 items-center justify-center">
          <PhoneIcon />
        </span>
      </a>

      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={brandButtonClass}
        aria-label={t.accessibility.whatsapp}
      >
        <span className="flex h-6 w-6 items-center justify-center">
          <WhatsAppIcon />
        </span>
      </a>

      <AccessibilityWidget />
    </aside>
  );
}
