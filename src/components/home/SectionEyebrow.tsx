import { TechText } from './TechText';

interface SectionEyebrowProps {
  label: string;
  tone?: 'light' | 'dark';
}

/** Splits "03 — Label" into a tabular index, hairline, and label that flow correctly in RTL and LTR. */
export function SectionEyebrow({ label, tone = 'light' }: SectionEyebrowProps) {
  const match = label.match(/^(\d{2})\s*[—–-]\s*(.+)$/);
  const index = match?.[1];
  const text = match?.[2] ?? label;
  const dark = tone === 'dark';

  return (
    <span className="vx-eyebrow mb-4 flex items-center gap-3 text-[12px] font-semibold leading-none">
      {index && (
        <>
          <span className={`tabular-nums ${dark ? 'text-[#5EEAD4]' : 'text-[#0089C2]'}`}>{index}</span>
          <span aria-hidden className={`h-px w-8 ${dark ? 'bg-white/25' : 'bg-slate-900/20'}`} />
        </>
      )}
      <span className={dark ? 'text-white/70' : 'text-slate-600'}>
        <TechText text={text} />
      </span>
    </span>
  );
}
