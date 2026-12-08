import { useState, type FormEvent } from 'react';
import { useI18n } from '../../i18n';

interface JobApplicationFormProps {
  positionLabel: string;
  onSubmitted: () => void;
}

export function JobApplicationForm({ positionLabel, onSubmitted }: JobApplicationFormProps) {
  const { t } = useI18n();
  const [resumeName, setResumeName] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitted();
    event.currentTarget.reset();
    setResumeName('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 border-t border-slate-200 pt-8">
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
                setResumeName(file?.name ?? '');
              }}
            />
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="focus-ring mt-6 w-full border border-voltix-600 bg-voltix-600 px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:border-voltix-hover hover:bg-voltix-hover sm:w-auto"
      >
        {t.careers.form.submit}
      </button>
    </form>
  );
}
