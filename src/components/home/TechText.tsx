import { Fragment, type ReactNode } from 'react';

const TECH_TOKEN =
  /(Zero-Harm|ISO\s?\d{4,5}(?:-\d)?(?::\d{4})?|EN\s?1090(?:\s?EXC\d)?|LOD\s?\d{3}|PPMOF|OEM|QA\/QC|NDT|HRSG|BIM|BOP|MV\/LV|ASME(?:\s?B\d+)?|630\+|VOLTIX|EPC(?![A-Za-z])|Siemens H-Class|H-Class|Loop Check|RT \d+\s?t \/ \d+\s?t|CCGT|COBRA|I&C|\d+\s?MW\b|\b(?:ACC|GT|ST)\b)/g;

/** Hebrew one-letter prefix glued with a hyphen, e.g. "ו-" in "ו-LOD 400". */
const HEBREW_PREFIX = /[\u05D0-\u05EA]-$/;

/** Punctuation that must not wrap away from the preceding code, e.g. "LOD 400." */
const TRAILING_PUNCTUATION = /^[.,;:!?]+/;

/** Isolates Latin technical codes so they never split or reorder inside RTL copy. */
export function TechText({ text }: { text: string }) {
  const parts = text.split(TECH_TOKEN);
  const nodes: ReactNode[] = [];

  for (let index = 0; index < parts.length; index += 1) {
    if (index % 2 === 0) continue;

    let before = parts[index - 1];
    let token = parts[index];
    let prefix = '';

    if (before.endsWith('(') && parts[index + 1]?.startsWith(')')) {
      before = before.slice(0, -1);
      parts[index + 1] = parts[index + 1].slice(1);
      token = `(${token})`;
    }

    const prefixMatch = before.match(HEBREW_PREFIX);
    if (prefixMatch) {
      prefix = prefixMatch[0];
      before = before.slice(0, -prefix.length);
    }

    const suffix = parts[index + 1]?.match(TRAILING_PUNCTUATION)?.[0] ?? '';
    if (suffix) {
      parts[index + 1] = parts[index + 1].slice(suffix.length);
    }

    nodes.push(<Fragment key={`t${index}`}>{before}</Fragment>);
    nodes.push(
      <span key={`c${index}`} className="whitespace-nowrap">
        {prefix}
        <span dir="ltr" className="inline-block whitespace-nowrap">
          {token}
        </span>
        {suffix}
      </span>,
    );
  }

  nodes.push(<Fragment key="tail">{parts[parts.length - 1]}</Fragment>);

  return <>{nodes}</>;
}
