import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  useEffect(() => {
    setErrors((prev) => {
      if (Object.keys(prev).length === 0) return prev;
      return validate(values);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = t.contact.form.errors.name;
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = t.contact.form.errors.email;
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = t.contact.form.errors.subject;
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = t.contact.form.errors.message;
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (errors[field]) {
      const nextErrors = { ...errors };
      delete nextErrors[field];
      setErrors(nextErrors);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedData({ ...values });
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-white border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
            {t.contact.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2] mb-4">
            {t.contact.heading}
          </h2>
          <p className="text-[15.5px] text-[#202923]/72 leading-[1.75]">
            {t.contact.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Minimal Office Details */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-md bg-[#F1F0EB]/75 p-7 sm:p-8 border border-[#E5E7E3] space-y-6">
              <div>
                <h3 className="font-display text-lg font-medium text-[#202923] mb-2">
                  {t.contact.officeHeading}
                </h3>
                <p className="text-xs text-[#202923]/62 leading-relaxed">
                  {t.contact.officeNotice}
                </p>
              </div>

              <dl className="divide-y divide-[#E5E7E3] border-t border-[#E5E7E3]">
                <div className="py-4">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#82998A] mb-1">
                    {t.contact.addressLabel}
                  </dt>
                  <dd className="text-sm text-[#202923] leading-relaxed">
                    {t.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#82998A] mb-1">
                    {t.contact.emailLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${t.contact.email}`}
                      className="text-sm font-medium text-[#202923] hover:text-[#244B3C] transition-colors break-all"
                    >
                      {t.contact.email}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#82998A] mb-1">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd>
                    <p className="text-sm text-[#202923] font-mono tabular-nums">
                      {t.contact.phone}
                    </p>
                    <p className="text-xs text-[#202923]/58 mt-1">
                      {t.contact.officeHours}
                    </p>
                  </dd>
                </div>
              </dl>

              <div className="pt-2 border-t border-[#E5E7E3]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#82998A] mb-3">
                  {t.contact.socialLabel}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {t.contact.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="font-medium text-[#202923] hover:text-[#244B3C] underline underline-offset-4 decoration-[#202923]/25 hover:decoration-[#244B3C] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Minimal Clean Form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-md bg-[#FAFAF7] p-7 sm:p-9 border border-[#E5E7E3]">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-5"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#244B3C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#202923] mb-1.5">
                        {t.contact.form.success.heading}
                      </h3>
                      <p className="text-sm text-[#202923]/75 leading-relaxed">
                        {t.contact.form.success.messagePrefix}{' '}
                        <span className="font-medium text-[#202923]">
                          {submittedData.name}
                        </span>
                        . {t.contact.form.success.messageBody}
                      </p>
                    </div>
                  </div>

                  <div className="rounded bg-[#E9EEE8] p-4 border border-[#E5E7E3] text-xs text-[#202923]/80 space-y-1.5">
                    <p>
                      <span className="font-medium">
                        {t.contact.form.success.subjectPrefix}
                      </span>{' '}
                      {submittedData.subject}
                    </p>
                    <p>
                      <span className="font-medium">
                        {t.contact.form.success.replyEmailPrefix}
                      </span>{' '}
                      {submittedData.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="min-h-[42px] px-5 py-2 text-sm font-medium text-[#202923] bg-white hover:bg-[#E9EEE8] border border-[#E5E7E3] rounded transition-colors"
                  >
                    {t.contact.form.success.resetButton}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#202923] mb-2"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder={t.contact.form.namePlaceholder}
                        className={`w-full min-h-[44px] px-3.5 py-2 text-sm rounded border bg-white text-[#202923] placeholder:text-[#202923]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20 ${
                          errors.name
                            ? 'border-[#A34828]'
                            : 'border-[#E5E7E3] focus:border-[#244B3C]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A34828]">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#202923] mb-2"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className={`w-full min-h-[44px] px-3.5 py-2 text-sm rounded border bg-white text-[#202923] placeholder:text-[#202923]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20 ${
                          errors.email
                            ? 'border-[#A34828]'
                            : 'border-[#E5E7E3] focus:border-[#244B3C]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A34828]">
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#202923] mb-2"
                    >
                      {t.contact.form.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder={t.contact.form.subjectPlaceholder}
                      className={`w-full min-h-[44px] px-3.5 py-2 text-sm rounded border bg-white text-[#202923] placeholder:text-[#202923]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20 ${
                        errors.subject
                          ? 'border-[#A34828]'
                          : 'border-[#E5E7E3] focus:border-[#244B3C]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A34828]">
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#202923] mb-2"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm rounded border bg-white text-[#202923] placeholder:text-[#202923]/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20 resize-y ${
                        errors.message
                          ? 'border-[#A34828]'
                          : 'border-[#E5E7E3] focus:border-[#244B3C]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A34828]">
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#202923]/55">
                      {t.contact.form.demoNotice}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
                    >
                      <span>{t.contact.form.submitButton}</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
