import { DragEvent, FormEvent, useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import { submitForm, validateAttachment, type SubmitError } from '../../lib/submitForm';
import { HomeReveal } from '../home/HomeReveal';
import { MagneticButton } from '../home/MagneticButton';
import { Toast } from '../ui/Toast';

const HAIFA_BAY_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53558.2!2d34.965!3d32.819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151dba3e825f6917%3A0x90042566917c75!2sHaifa%20Bay%2C%20Israel!5e0!3m2!1sen!2sil!4v1710000000000!5m2!1sen!2sil';

const WAZE_DESTINATION = 'Industrial Zone 4, Haifa Bay, Israel';
const WAZE_NAVIGATION_URL = `https://waze.com/ul?q=${encodeURIComponent(WAZE_DESTINATION)}&navigate=yes`;

const ACCEPTED_FILE_TYPES = '.pdf,.dwg,.zip,application/pdf,application/zip';
const ACCEPTED_EXTENSIONS = ['pdf', 'dwg', 'zip'];

interface ContactFormState {
  name: string;
  email: string;
  mobilePhone: string;
  company: string;
  message: string;
  meetingTime: string;
  attachment: File | null;
}

const emptyForm = (): ContactFormState => ({
  name: '',
  email: '',
  mobilePhone: '',
  company: '',
  message: '',
  meetingTime: '',
  attachment: null,
});

function UploadIcon() {
  return (
    <svg className="mx-auto mb-2 h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
  );
}

const fieldClass =
  'focus-ring w-full rounded-xl border-0 border-b-2 border-transparent bg-slate-50 px-4 py-3.5 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-[#1a2d4a] focus:bg-white focus:outline-none';

const labelClass = 'mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500';

export function CTA() {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [form, setForm] = useState<ContactFormState>(emptyForm);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<SubmitError | null>(null);

  const setFile = (file: File | null) => {
    const fileError = validateAttachment(file, ACCEPTED_EXTENSIONS);
    setError(fileError);
    if (fileError && fileInputRef.current) fileInputRef.current.value = '';
    setForm((prev) => ({ ...prev, attachment: fileError ? null : file }));
  };

  const handleFileInput = (files: FileList | null) => {
    if (!files?.length) return;
    setFile(files[0]);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileInput(e.dataTransfer.files);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const data = new FormData();
    data.set('website', new FormData(e.currentTarget).get('website') ?? '');
    data.set('name', form.name);
    data.set('email', form.email);
    data.set('mobilePhone', form.mobilePhone);
    data.set('company', form.company);
    data.set('meetingTime', form.meetingTime);
    data.set('message', form.message);
    if (form.attachment) data.set('attachment', form.attachment);

    setSending(true);
    setError(null);
    const submitError = await submitForm('contact', data);
    setSending(false);
    if (submitError) {
      setError(submitError);
      return;
    }

    setForm(emptyForm());
    if (fileInputRef.current) fileInputRef.current.value = '';
    setToastVisible(true);
  };

  return (
    <>
      <Toast
        visible={toastVisible}
        title={t.footer.toast.title}
        message={t.footer.toast.message}
        onDismiss={() => setToastVisible(false)}
      />

      <section id="contact" className="relative bg-[#F4F7FB] py-16 md:py-20">
        <div className="pointer-events-none absolute -left-10 bottom-10 h-64 w-64 rounded-full bg-[#002147]/8 blur-3xl" />
        <div className="absolute inset-0 blueprint-grid opacity-30" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <HomeReveal>
            <header className="mb-10 text-center md:mb-12">
              <span className="industrial-label mb-4 block text-[#002147]">{t.cta.label}</span>
              <h2 className="whitespace-pre-line text-3xl font-extrabold leading-tight tracking-tight text-[#002147] md:text-4xl">
                {t.cta.title}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                {t.cta.subtitle}
              </p>
            </header>
          </HomeReveal>

          <HomeReveal delay={0.08}>
            <div className="home-arch-card bg-white p-10 shadow-xl md:p-12">
              <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20">
                <div className="flex flex-col gap-4">
                  <div className="flex min-h-[350px] flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 shadow-sm lg:min-h-0">
                    <iframe
                      title="Haifa Bay Industrial Zone map"
                      src={HAIFA_BAY_MAP_EMBED}
                      className="h-full min-h-[350px] w-full flex-1 border-0 grayscale contrast-125 invert-[5%] lg:min-h-[400px]"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <a
                    href={WAZE_NAVIGATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1a2d4a] transition-colors hover:border-[#1a2d4a] hover:bg-white"
                  >
                    {t.cta.wazeNavigate}
                    <span aria-hidden className="[dir=rtl]:rotate-180">
                      &rarr;
                    </span>
                  </a>
                </div>

                <div>
                  <h3 className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#1a2d4a]">
                    {t.footer.form.title}
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>{t.footer.form.name}</span>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={fieldClass}
                        />
                      </label>
                      <label className="block">
                        <span className={labelClass}>{t.footer.form.mobilePhone}</span>
                        <input
                          type="tel"
                          value={form.mobilePhone}
                          onChange={(e) => setForm({ ...form, mobilePhone: e.target.value })}
                          className={fieldClass}
                          placeholder="+972"
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>{t.footer.form.email}</span>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={fieldClass}
                        />
                      </label>
                      <label className="block">
                        <span className={labelClass}>{t.footer.form.company}</span>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className={fieldClass}
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className={labelClass}>{t.footer.form.preferredTime}</span>
                      <select
                        value={form.meetingTime}
                        onChange={(e) => setForm({ ...form, meetingTime: e.target.value })}
                        className={`${fieldClass} cursor-pointer appearance-none`}
                      >
                        <option value="">{t.footer.form.meetingPlaceholder}</option>
                        {t.footer.form.meetingSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className={labelClass}>{t.footer.form.message}</span>
                      <textarea
                        required
                        rows={8}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${fieldClass} min-h-[12rem] resize-y`}
                      />
                    </label>

                    <div>
                      <span className={labelClass}>{t.footer.form.attachment}</span>
                      <div
                        role="button"
                        tabIndex={0}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        className={`focus-ring cursor-pointer rounded-xl border-2 border-dashed p-4 text-center transition-colors md:p-5 ${
                          isDragging
                            ? 'border-[#1a2d4a] bg-white'
                            : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <UploadIcon />
                        <p className="text-sm text-slate-500">
                          {form.attachment
                            ? `${t.footer.form.attachmentSelected}: ${form.attachment.name}`
                            : t.footer.form.attachmentDrop}
                        </p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept={ACCEPTED_FILE_TYPES}
                          className="sr-only"
                          onChange={(e) => handleFileInput(e.target.files)}
                        />
                      </div>
                    </div>

                    {error ? (
                      <p role="alert" className="text-sm text-red-700">
                        {t.forms.errors[error]}
                      </p>
                    ) : null}

                    <MagneticButton
                      type="submit"
                      disabled={sending}
                      aria-busy={sending}
                      className="group relative w-full overflow-hidden rounded-xl bg-[#1a2d4a] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:cursor-wait disabled:opacity-70"
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
                      <span className="relative z-10">{sending ? t.forms.sending : t.footer.form.submit}</span>
                    </MagneticButton>
                  </form>
                </div>
              </div>
            </div>
          </HomeReveal>
        </div>
      </section>
    </>
  );
}
