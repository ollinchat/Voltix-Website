export type FormKind = 'contact' | 'careers' | 'supplier';
export type SubmitError = 'invalid' | 'fileTooLarge' | 'fileType' | 'unavailable';

/** Matches the /api/submit limit, which is bound by Vercel's 4.5MB request body cap. */
export const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;

const SERVER_ERRORS: Record<string, SubmitError> = {
  invalid_field: 'invalid',
  file_too_large: 'fileTooLarge',
  file_type: 'fileType',
};

export function validateAttachment(file: File | null | undefined, extensions: string[]): SubmitError | null {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_ATTACHMENT_BYTES) return 'fileTooLarge';
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  return extensions.includes(extension) ? null : 'fileType';
}

export async function submitForm(kind: FormKind, data: FormData): Promise<SubmitError | null> {
  data.set('formType', kind);
  try {
    const response = await fetch('/api/submit', { method: 'POST', body: data });
    if (response.ok) return null;
    if (response.status === 413) return 'fileTooLarge';
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    return SERVER_ERRORS[body?.error ?? ''] ?? 'unavailable';
  } catch {
    return 'unavailable';
  }
}
