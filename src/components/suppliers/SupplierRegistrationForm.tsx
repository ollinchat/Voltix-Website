import { useState, type DragEvent, type FormEvent } from 'react';
import { SUPPLIER_CATEGORY_KEYS, MAX_SUPPLIER_ATTACHMENT_BYTES } from '../../data/suppliers';
import { useI18n } from '../../i18n';

interface SupplierRegistrationFormProps {
  onSubmitted: () => void;
}

export function SupplierRegistrationForm({ onSubmitted }: SupplierRegistrationFormProps) {
  const { t } = useI18n();
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentError, setAttachmentError] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) {
      setAttachmentName('');
      setAttachmentError('');
      return;
    }

    if (file.size > MAX_SUPPLIER_ATTACHMENT_BYTES) {
      setAttachmentName('');
      setAttachmentError(t.suppliers.form.attachmentHint);
      return;
    }

    setAttachmentError('');
    setAttachmentName(file.name);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    handleFile(event.dataTransfer.files?.[0]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (attachmentError) return;
    onSubmitted();
    event.currentTarget.reset();
    setAttachmentName('');
    setAttachmentError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-slate-100 bg-white p-6 shadow-md md:p-10"
    >
      <h2 className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600">
        {t.suppliers.form.title}
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.companyName}
          </span>
          <input
            type="text"
            name="companyName"
            required
            autoComplete="organization"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.taxId}
          </span>
          <input
            type="text"
            name="taxId"
            required
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.contactName}
          </span>
          <input
            type="text"
            name="contactName"
            required
            autoComplete="name"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.contactEmail}
          </span>
          <input
            type="email"
            name="contactEmail"
            required
            autoComplete="email"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.contactPhone}
          </span>
          <input
            type="tel"
            name="contactPhone"
            required
            autoComplete="tel"
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.category}
          </span>
          <select
            name="category"
            required
            defaultValue=""
            className="focus-ring w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          >
            <option value="" disabled>
              {t.suppliers.form.categoryPlaceholder}
            </option>
            {SUPPLIER_CATEGORY_KEYS.map((key) => (
              <option key={key} value={key}>
                {t.suppliers.form.categories[key]}
              </option>
            ))}
          </select>
        </label>

        <div className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.attachment}
          </span>
          <label
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
            className="focus-ring flex cursor-pointer flex-col items-center justify-center border border-dashed border-slate-300 bg-slate-50 px-4 py-6 transition-colors hover:border-voltix-400 hover:bg-white"
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600">
              {t.suppliers.form.attachment}
            </span>
            <span className="mt-2 text-center text-xs text-slate-500">
              {t.suppliers.form.attachmentHint}
            </span>
            <span className="mt-3 text-sm font-medium text-[#1a2d4a]">
              {attachmentName ||
                (attachmentError ? attachmentError : t.suppliers.form.attachmentPlaceholder)}
            </span>
            <input
              type="file"
              name="attachment"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
          </label>
          {attachmentName ? (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-voltix-600">
              {t.suppliers.form.attachmentSelected}
            </p>
          ) : null}
        </div>

        <label className="block sm:col-span-2">
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {t.suppliers.form.message}
          </span>
          <textarea
            name="message"
            required
            rows={5}
            className="focus-ring w-full resize-y border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
          />
        </label>
      </div>

      <button
        type="submit"
        className="focus-ring mt-6 w-full border border-voltix-600 bg-voltix-600 px-6 py-3.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:border-voltix-hover hover:bg-voltix-hover sm:w-auto"
      >
        {t.suppliers.form.submit}
      </button>
    </form>
  );
}
