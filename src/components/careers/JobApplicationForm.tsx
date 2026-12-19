import { useState, type FormEvent } from 'react';
import { useI18n } from '../../i18n';
import { submitForm, validateAttachment, type SubmitError } from '../../lib/submitForm';

const RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];

interface JobApplicationFormProps {
  positionLabel: string;
  onSubmitted: () => void;
}

export function JobApplicationForm({ positionLabel, onSubmitted }: JobApplicationFormProps) {
  const { t } = useI18n();
  const [resumeName, setResumeName] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<SubmitError | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const formElement = event.currentTarget;
    const data = new FormData(formElement);
    data.set('position', positionLabel);

    setSending(true);
    setError(null);
    const submitError = await submitForm('careers', data);
    setSending(false);
    if (submitError) {
      setError(submitError);
      return;
    }

    onSubmitted();
    formElement.reset();
    setResumeName('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 border-t border-slate-200 pt-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <h3 className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600">
        {t.careers.form.title}
      </h3>
      <p className="mb-6 text-sm text-slate-600">
        {t.careers.form.applyingFor}:{' '}
        <span className="font-semibold text-[#1a2d4a]">{positionLabel}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.careers.form.fullName}
          </span>
          <input
            type="text"
            name="fullName"
            required
            autoComplete="name"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.careers.form.city}
          </span>
          <input
            type="text"
            name="city"
            required
            autoComplete="address-level2"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.careers.form.phone}
          </span>
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.careers.form.email}
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <div className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.careers.form.resume}
          </span>
          <label className="focus-ring flex cursor-pointer flex-col items-center justify-center border border-dashed border-slate-300 bg-slate-50 px-4 py-6 transition-colors hover:border-voltix-400 hover:bg-white">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600">
              {t.careers.form.resume}
            </span>
            <span className="mt-2 text-center text-xs text-slate-500">{t.careers.form.resumeHint}</span>
            <span className="mt-3 text-sm font-medium text-[#1a2d4a]">
              {resumeName || t.careers.form.resumePlaceholder}
            </span>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                const fileError = validateAttachment(file, RESUME_EXTENSIONS);
                setError(fileError);
                if (fileError) event.target.value = '';
                setResumeName(fileError ? '' : (file?.name ?? ''));
              }}
            />
          </label>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-6 text-sm text-red-700">
          {t.forms.errors[error]}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="focus-ring mt-6 w-full border border-voltix-600 bg-voltix-600 px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:border-voltix-hover hover:bg-voltix-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {sending ? t.forms.sending : t.careers.form.submit}
      </button>
    </form>
  );
}
