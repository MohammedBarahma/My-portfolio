import React, { useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  isEmailConfigured,
  isWhatsAppConfigured,
  siteConfig,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface FormState {
  name: string;
  email: string;
  businessType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  businessType?: string;
  message?: string;
}

export function ContactSection() {
  const { language, isRtl, t } = useLanguage();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    businessType: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string>('');
  const [whatsappSummaryHref, setWhatsappSummaryHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const emailReady = isEmailConfigured();
  const whatsappReady = isWhatsAppConfigured();
  const whatsappUrl = buildWhatsAppUrl(
    language === 'ar'
      ? 'مرحبًا، أرغب في مناقشة تصميم موقع إلكتروني لمشروعي.'
      : 'Hello, I would like to discuss a website project for my business.'
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      next.name = t.contact.form.errors.nameRequired;
    }
    if (!form.email.trim()) {
      next.email = t.contact.form.errors.emailRequired;
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = t.contact.form.errors.emailInvalid;
    }
    if (!form.businessType.trim()) {
      next.businessType = t.contact.form.errors.businessTypeRequired;
    }
    if (!form.message.trim()) {
      next.message = t.contact.form.errors.messageRequired;
    } else if (form.message.trim().length < 15) {
      next.message = t.contact.form.errors.messageTooShort;
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const subject =
        language === 'ar'
          ? `استفسار مشروع موقع: ${form.businessType} — ${form.name}`
          : `Website Project Inquiry: ${form.businessType} — ${form.name}`;

      const lines = [
        `${t.contact.form.nameLabel}: ${form.name.trim()}`,
        `${t.contact.form.emailLabel}: ${form.email.trim()}`,
        `${t.contact.form.businessTypeLabel}: ${form.businessType}`,
      ];
      if (form.budget.trim()) {
        lines.push(`${t.contact.form.budgetLabel}: ${form.budget.trim()}`);
      }
      lines.push('', `${t.contact.form.messageLabel}:`, form.message.trim());

      const body = lines.join('\n');

      setMailtoHref(buildMailtoUrl(subject, body));
      setWhatsappSummaryHref(buildWhatsAppUrl(body));
      setSubmittedSummary(body);
      setIsSubmitting(false);
    }, 300);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', businessType: '', budget: '', message: '' });
    setErrors({});
    setSubmittedSummary(null);
    setWhatsappSummaryHref(null);
    setCopied(false);
  };

  const labelClass = `block text-xs font-semibold text-[#202735] ${
    isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
  }`;

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-[#E8E5DE] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Info Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <p
                className={`text-xs font-semibold text-[#555B64] ${
                  isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
                }`}
              >
                {t.contact.eyebrow}
              </p>
              <h2
                className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                  isRtl
                    ? 'leading-[1.32] tracking-normal'
                    : 'leading-[1.18] tracking-[-0.02em]'
                }`}
              >
                {t.contact.title}
              </h2>
              <p
                className={`mt-4 text-[15px] text-[#555B64] sm:text-base ${
                  isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
                }`}
              >
                {t.contact.description}
              </p>

              <div className="mt-9 rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] p-6">
                <h3 className="text-sm font-semibold text-[#202735]">
                  {t.contact.directTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555B64]">
                  {t.contact.directSubtitle}
                </p>

                <div className="mt-5 space-y-3.5">
                  {/* Email Channel */}
                  <div className="rounded-lg border border-[#E8E5DE] bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#555B64]">
                      <Mail className="h-4 w-4 text-[#202735]" aria-hidden="true" />
                      <span>{t.contact.emailLabel}</span>
                    </div>
                    {emailReady ? (
                      <a
                        href={`mailto:${siteConfig.email}`}
                        dir="ltr"
                        className="mt-2 inline-block break-all text-sm font-semibold text-[#202735] underline-offset-4 hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#555B64]">
                        {t.contact.emailNotConfigured}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp Channel */}
                  <div className="rounded-lg border border-[#E8E5DE] bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#555B64]">
                      <MessageCircle className="h-4 w-4 text-[#202735]" aria-hidden="true" />
                      <span>{t.contact.whatsappLabel}</span>
                    </div>
                    {whatsappReady && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-[#202735] px-4 py-2 text-xs font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.whatsappConfiguredCta}</span>
                      </a>
                    ) : (
                      <p className="mt-2 text-xs leading-relaxed text-[#555B64]">
                        {t.contact.whatsappNotConfigured}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <div className="rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] p-6 sm:p-8 lg:p-10">
                {submittedSummary ? (
                  <div className="space-y-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E5DE] bg-white text-[#202735]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#202735]">
                        {t.contact.form.success.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#555B64]">
                        {emailReady || whatsappReady
                          ? t.contact.form.success.bodyConfigured
                          : t.contact.form.success.bodyFallback}
                      </p>
                    </div>

                    <pre className="whitespace-pre-wrap rounded-lg border border-[#E8E5DE] bg-white p-4 font-sans text-xs leading-relaxed text-[#202735]">
                      {submittedSummary}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      {emailReady && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-full bg-[#202735] px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.form.success.openMailApp}</span>
                        </a>
                      )}

                      {whatsappReady && whatsappSummaryHref && (
                        <a
                          href={whatsappSummaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#202735] bg-white px-5 py-2.5 text-sm font-semibold text-[#202735] transition hover:bg-[#F1EFE9]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.form.success.sendWhatsapp}</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E8E5DE] bg-white px-5 py-2.5 text-sm font-semibold text-[#202735] transition hover:border-[#202735]/35"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-[#202735]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>
                          {copied
                            ? t.contact.form.success.copied
                            : t.contact.form.success.copySummary}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs font-semibold text-[#555B64] underline-offset-4 hover:text-[#202735] hover:underline"
                      >
                        {t.contact.form.success.reset}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>
                          {t.contact.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder={t.contact.form.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className={`mt-2 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202735] placeholder:text-[#555B64]/60 focus:border-[#202735] focus:outline-none ${
                            errors.name ? 'border-[#B4534B]' : 'border-[#E8E5DE]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#B4534B]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          {t.contact.form.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder={t.contact.form.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className={`mt-2 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202735] placeholder:text-[#555B64]/60 focus:border-[#202735] focus:outline-none ${
                            errors.email ? 'border-[#B4534B]' : 'border-[#E8E5DE]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#B4534B]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Project Type */}
                      <div>
                        <label htmlFor="contact-business-type" className={labelClass}>
                          {t.contact.form.businessTypeLabel}
                        </label>
                        <select
                          id="contact-business-type"
                          name="businessType"
                          value={form.businessType}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, businessType: e.target.value }));
                            if (errors.businessType) {
                              setErrors((prev) => ({ ...prev, businessType: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.businessType)}
                          aria-describedby={
                            errors.businessType ? 'contact-business-error' : undefined
                          }
                          className={`mt-2 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202735] focus:border-[#202735] focus:outline-none ${
                            errors.businessType ? 'border-[#B4534B]' : 'border-[#E8E5DE]'
                          }`}
                        >
                          <option value="">{t.contact.form.businessTypePlaceholder}</option>
                          {t.contact.form.businessTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.businessType && (
                          <p
                            id="contact-business-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#B4534B]"
                          >
                            {errors.businessType}
                          </p>
                        )}
                      </div>

                      {/* Budget Range (Optional) */}
                      <div>
                        <label htmlFor="contact-budget" className={labelClass}>
                          {t.contact.form.budgetLabel}
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={form.budget}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, budget: e.target.value }))
                          }
                          className="mt-2 w-full rounded-lg border border-[#E8E5DE] bg-white px-4 py-3 text-sm text-[#202735] focus:border-[#202735] focus:outline-none"
                        >
                          <option value="">{t.contact.form.budgetPlaceholder}</option>
                          {t.contact.form.budgetRanges.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        {t.contact.form.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder={t.contact.form.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className={`mt-2 w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm text-[#202735] placeholder:text-[#555B64]/60 focus:border-[#202735] focus:outline-none ${
                          errors.message ? 'border-[#B4534B]' : 'border-[#E8E5DE]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B4534B]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#202735] px-6 py-3.5 text-sm font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>{t.contact.form.submitting}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.form.submit}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
