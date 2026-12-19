const DEFAULT_RECIPIENT = 'info@voltix-global.com';
const DEFAULT_SENDER = 'VOLTIX Website <onboarding@resend.dev>';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

/** Vercel rejects request bodies above 4.5MB, so one attachment must stay below that. */
const MAX_FILE_BYTES = 4 * 1024 * 1024;
const MAX_BODY_BYTES = MAX_FILE_BYTES + 256 * 1024;
const MAX_FIELD_LENGTH = 300;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormKind = 'contact' | 'careers' | 'supplier';
type FileExtension = 'pdf' | 'doc' | 'docx' | 'zip' | 'dwg';
type ErrorCode = 'invalid_field' | 'file_too_large' | 'file_type' | 'not_configured' | 'delivery_failed';

interface FieldSpec {
  name: string;
  label: string;
  required: boolean;
  multiline?: boolean;
  email?: boolean;
}

interface FormSpec {
  title: string;
  fields: FieldSpec[];
  replyToField: string;
  subjectField: string;
  file: { field: string; extensions: FileExtension[] };
}

const FORM_SPECS: Record<FormKind, FormSpec> = {
  contact: {
    title: 'Project inquiry',
    fields: [
      { name: 'name', label: 'Full name', required: true },
      { name: 'email', label: 'Email', required: true, email: true },
      { name: 'mobilePhone', label: 'Mobile phone', required: false },
      { name: 'company', label: 'Company', required: false },
      { name: 'meetingTime', label: 'Preferred time', required: false },
      { name: 'message', label: 'Project brief', required: true, multiline: true },
    ],
    replyToField: 'email',
    subjectField: 'name',
    file: { field: 'attachment', extensions: ['pdf', 'dwg', 'zip'] },
  },
  careers: {
    title: 'Job application',
    fields: [
      { name: 'position', label: 'Position', required: true },
      { name: 'fullName', label: 'Full name', required: true },
      { name: 'city', label: 'City', required: true },
      { name: 'phone', label: 'Phone', required: true },
      { name: 'email', label: 'Email', required: true, email: true },
    ],
    replyToField: 'email',
    subjectField: 'fullName',
    file: { field: 'resume', extensions: ['pdf', 'doc', 'docx'] },
  },
  supplier: {
    title: 'Supplier registration',
    fields: [
      { name: 'companyName', label: 'Company', required: true },
      { name: 'taxId', label: 'Company ID / VAT', required: true },
      { name: 'contactName', label: 'Contact name', required: true },
      { name: 'contactEmail', label: 'Contact email', required: true, email: true },
      { name: 'contactPhone', label: 'Contact phone', required: true },
      { name: 'category', label: 'Category', required: true },
      { name: 'message', label: 'Message', required: true, multiline: true },
    ],
    replyToField: 'contactEmail',
    subjectField: 'companyName',
    file: { field: 'attachment', extensions: ['pdf'] },
  },
};

/** Leading bytes of each accepted format; browsers report unreliable MIME types for DWG/ZIP. */
const FILE_SIGNATURES: Record<FileExtension, number[][]> = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  doc: [[0xd0, 0xcf, 0x11, 0xe0]],
  docx: [[0x50, 0x4b, 0x03, 0x04]],
  zip: [
    [0x50, 0x4b, 0x03, 0x04],
    [0x50, 0x4b, 0x05, 0x06],
  ],
  dwg: [[0x41, 0x43, 0x31, 0x30]],
};

class SubmissionError extends Error {
  constructor(
    readonly code: ErrorCode,
    readonly status: number,
  ) {
    super(code);
  }
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readFields(form: FormData, spec: FormSpec): Record<string, string> {
  const values: Record<string, string> = {};
  for (const field of spec.fields) {
    const raw = form.get(field.name);
    const value = typeof raw === 'string' ? raw.trim() : '';
    const maxLength = field.multiline ? MAX_MESSAGE_LENGTH : MAX_FIELD_LENGTH;
    if (field.required && !value) throw new SubmissionError('invalid_field', 400);
    if (value.length > maxLength) throw new SubmissionError('invalid_field', 400);
    if (value && field.email && !EMAIL_PATTERN.test(value)) throw new SubmissionError('invalid_field', 400);
    values[field.name] = value;
  }
  return values;
}

async function readAttachment(form: FormData, spec: FormSpec) {
  const entry = form.get(spec.file.field);
  if (!entry || typeof entry === 'string' || entry.size === 0) return null;
  if (entry.size > MAX_FILE_BYTES) throw new SubmissionError('file_too_large', 413);

  const extension = entry.name.split('.').pop()?.toLowerCase() as FileExtension | undefined;
  if (!extension || !spec.file.extensions.includes(extension)) throw new SubmissionError('file_type', 415);

  const bytes = new Uint8Array(await entry.arrayBuffer());
  const matchesSignature = FILE_SIGNATURES[extension].some((signature) =>
    signature.every((byte, index) => bytes[index] === byte),
  );
  if (!matchesSignature) throw new SubmissionError('file_type', 415);

  const filename = entry.name.replace(/[^\w.\-\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF ]+/g, '_').slice(-120);
  return { filename, content: Buffer.from(bytes).toString('base64') };
}

function buildEmail(spec: FormSpec, values: Record<string, string>, attachmentName: string | null) {
  const rows = spec.fields
    .filter((field) => values[field.name])
    .map((field) => {
      const value = escapeHtml(values[field.name]);
      return `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#475569;font-weight:600;white-space:nowrap">${escapeHtml(field.label)}</th><td style="padding:6px 0;color:#0b1b33;white-space:pre-wrap" dir="auto">${value}</td></tr>`;
    })
    .join('');
  const attachmentRow = attachmentName
    ? `<tr><th align="left" style="padding:6px 16px 6px 0;color:#475569;font-weight:600">Attachment</th><td style="padding:6px 0">${escapeHtml(attachmentName)}</td></tr>`
    : '';

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px"><h2 style="margin:0 0 16px;color:#0b1b33">${escapeHtml(spec.title)}</h2><table cellspacing="0" cellpadding="0">${rows}${attachmentRow}</table><p style="margin-top:24px;color:#94a3b8;font-size:12px">Submitted via voltix-website-psi.vercel.app</p></div>`;
  const text = [
    spec.title,
    '',
    ...spec.fields.filter((field) => values[field.name]).map((field) => `${field.label}: ${values[field.name]}`),
    ...(attachmentName ? [`Attachment: ${attachmentName}`] : []),
  ].join('\n');

  return { html, text };
}

export async function POST(request: Request): Promise<Response> {
  try {
    const declaredLength = Number(request.headers.get('content-length') ?? 0);
    if (declaredLength > MAX_BODY_BYTES) throw new SubmissionError('file_too_large', 413);

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      throw new SubmissionError('invalid_field', 400);
    }

    if (form.get('website')) return json(200, { ok: true });

    const kind = form.get('formType');
    if (kind !== 'contact' && kind !== 'careers' && kind !== 'supplier') {
      throw new SubmissionError('invalid_field', 400);
    }

    const spec = FORM_SPECS[kind];
    const values = readFields(form, spec);
    const attachment = await readAttachment(form, spec);
    const { html, text } = buildEmail(spec, values, attachment?.filename ?? null);

    const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;
    const payload = {
      from: process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_SENDER,
      to: [recipient],
      reply_to: values[spec.replyToField],
      subject: `[VOLTIX Website] ${spec.title} — ${values[spec.subjectField]}`,
      html,
      text,
      ...(attachment ? { attachments: [attachment] } : {}),
    };

    if (process.env.CONTACT_DRY_RUN === '1' && process.env.VERCEL_ENV !== 'production') {
      console.info('[submit] dry run', { ...payload, attachments: attachment ? [attachment.filename] : [] });
      return json(200, { ok: true, dryRun: true });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      console.error('[submit] RESEND_API_KEY is not set');
      throw new SubmissionError('not_configured', 503);
    }

    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      console.error('[submit] Resend rejected the email', response.status, await response.text());
      throw new SubmissionError('delivery_failed', 502);
    }

    return json(200, { ok: true });
  } catch (error) {
    if (error instanceof SubmissionError) return json(error.status, { ok: false, error: error.code });
    console.error('[submit] unexpected failure', error);
    return json(500, { ok: false, error: 'delivery_failed' });
  }
}
