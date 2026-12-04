import React, { useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Home,
  Menu,
  Plus,
  Wrench,
  X,
} from 'lucide-react';
import { DemoTopBar } from '../../components/DemoTopBar';
import { SmartImage } from '../../components/SmartImage';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  fixoraCopy,
  FixoraServiceGroup,
  fixoraServices,
} from './fixoraData';

export function FixoraDemo() {
  const { language, isRtl, t } = useLanguage();
  const copy = fixoraCopy[language];
  const CtaArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  useDocumentMeta(`${copy.brand} — ${copy.tagline}`, copy.hero.subtitle);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<'all' | FixoraServiceGroup>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Service Request Form State
  const [selectedServiceId, setSelectedServiceId] = useState(fixoraServices[0].id);
  const [visitWindow, setVisitWindow] = useState(copy.requestForm.windows[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    area?: string;
    details?: string;
  }>({});
  const [submittedRequest, setSubmittedRequest] = useState<{
    serviceTitle: string;
    window: string;
    name: string;
    area: string;
  } | null>(null);

  const filteredServices = useMemo(() => {
    if (activeGroup === 'all') return fixoraServices;
    return fixoraServices.filter((svc) => svc.group === activeGroup);
  }, [activeGroup]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSubmittedRequest(null);
    scrollToSection('fx-request');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = copy.requestForm.errors.nameRequired;
    if (!contact.trim()) errs.contact = copy.requestForm.errors.contactRequired;
    if (!area.trim()) errs.area = copy.requestForm.errors.areaRequired;
    if (!details.trim()) errs.details = copy.requestForm.errors.detailsRequired;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const svc = fixoraServices.find((s) => s.id === selectedServiceId) || fixoraServices[0];
    setSubmittedRequest({
      serviceTitle: svc[language].title,
      window: visitWindow,
      name: name.trim(),
      area: area.trim(),
    });
  };

  const navLinks = [
    { id: 'fx-services', label: copy.nav.services },
    { id: 'fx-why', label: copy.nav.why },
    { id: 'fx-how', label: copy.nav.how },
    { id: 'fx-gallery', label: copy.nav.gallery },
    { id: 'fx-faq', label: copy.nav.faq },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1E2422]">
      <DemoTopBar activeDemo="fixora" />

      {/* FIXORA Header */}
      <header className="border-b border-[#E4E1D9] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="#fx-hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('fx-hero');
            }}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F6E5C] text-white">
              <Home className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span dir="ltr" className="block text-base font-bold tracking-[0.08em] text-[#1E2422]">
                {copy.brand}
              </span>
              <span className="block text-[11px] text-[#5B6561]">{copy.tagline}</span>
            </div>
          </a>

          <nav aria-label="FIXORA navigation" className="hidden items-center gap-5 lg:flex">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-[#5B6561] transition hover:text-[#1E2422]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('fx-request')}
              className="rounded-full bg-[#1F6E5C] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#175547]"
            >
              {copy.nav.cta}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E1D9] bg-[#FAF9F5] text-[#1E2422] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E4E1D9] bg-[#FAF9F5] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-lg px-3 py-2 text-start text-sm font-medium text-[#1E2422] hover:bg-white"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('fx-request')}
                className="mt-2 rounded-full bg-[#1F6E5C] px-4 py-2.5 text-center text-xs font-semibold text-white"
              >
                {copy.nav.cta}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="fx-hero" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#EDF4F1] px-3.5 py-1 text-xs font-semibold text-[#1F6E5C]">
              {copy.hero.eyebrow}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-[1.18] text-[#1E2422] sm:text-5xl">
              {copy.hero.title}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5B6561] sm:text-base">
              {copy.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('fx-request')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F6E5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#175547]"
              >
                <span>{copy.hero.primaryCta}</span>
                <CtaArrow className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('fx-services')}
                className="rounded-full border border-[#D8D4C9] bg-white px-6 py-3 text-sm font-semibold text-[#1E2422] transition hover:border-[#1F6E5C]"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E4E1D9] pt-5">
              {copy.hero.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E2422]"
                >
                  <Check className="h-3.5 w-3.5 text-[#1F6E5C]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E4E1D9] bg-white p-2.5 shadow-sm">
              <div className="aspect-[16/11] w-full overflow-hidden rounded-xl">
                <SmartImage
                  src="/images/fixora-hero.webp"
                  alt={copy.hero.title}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Overview & Cards */}
      <section
        id="fx-services"
        className="scroll-mt-14 border-y border-[#E4E1D9] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 border-b border-[#E4E1D9] pb-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E5C]">
                {copy.overviewSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#1E2422] sm:text-4xl">
                {copy.overviewSection.title}
              </h2>
              <p className="mt-2 text-sm text-[#5B6561]">{copy.overviewSection.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'systems', 'climate', 'finishing'] as const).map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeGroup === group
                      ? 'bg-[#1F6E5C] text-white'
                      : 'bg-[#FAF9F5] text-[#1E2422] hover:bg-[#EDF4F1]'
                  }`}
                >
                  {copy.overviewSection.filters[group]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((svc) => {
              const info = svc[language];
              return (
                <article
                  key={svc.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E1D9] bg-[#FAF9F5] transition hover:border-[#1F6E5C]/50 hover:bg-white"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE9E0]">
                    <SmartImage
                      src={svc.image}
                      alt={info.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F6E5C]">
                      {info.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#1E2422]">{info.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5B6561]">{info.summary}</p>

                    <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#E4E1D9] pt-3.5 text-xs text-[#1E2422]">
                      {info.tasks.map((task) => (
                        <li key={task} className="flex items-center gap-2">
                          <Wrench className="h-3 w-3 shrink-0 text-[#1F6E5C]" aria-hidden="true" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleBookService(svc.id)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1E2422] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1F6E5C]"
                    >
                      <span>{copy.overviewSection.bookAction}</span>
                      <CtaArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose FIXORA & How It Works */}
      <section id="fx-why" className="scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E5C]">
              {copy.whySection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2422] sm:text-4xl">
              {copy.whySection.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whySection.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E1D9] bg-white p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDF4F1] text-[#1F6E5C]">
                  <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#1E2422]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B6561]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div
            id="fx-how"
            className="mt-16 scroll-mt-14 rounded-2xl border border-[#E4E1D9] bg-[#1E2422] p-6 text-white sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8AD3C0]">
              {copy.howSection.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {copy.howSection.title}
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.howSection.steps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <span dir="ltr" className="text-xs font-bold tracking-widest text-[#8AD3C0]">
                    {step.num}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section
        id="fx-gallery"
        className="scroll-mt-14 border-y border-[#E4E1D9] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E5C]">
              {copy.gallerySection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2422] sm:text-4xl">
              {copy.gallerySection.title}
            </h2>
            <p className="mt-2 text-sm text-[#5B6561]">{copy.gallerySection.subtitle}</p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {copy.gallerySection.cards.map((card) => (
              <div
                key={card.title}
                className="overflow-hidden rounded-2xl border border-[#E4E1D9] bg-[#FAF9F5]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <SmartImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#1E2422]">{card.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B6561]">{card.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Request Form + FAQ */}
      <section id="fx-request" className="scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E4E1D9] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E5C]">
                {copy.requestForm.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#1E2422] sm:text-3xl">
                {copy.requestForm.title}
              </h2>
              <p className="mt-2 text-sm text-[#5B6561]">{copy.requestForm.subtitle}</p>

              {submittedRequest ? (
                <div className="mt-6 rounded-xl border border-[#CFE2DB] bg-[#EDF4F1] p-6">
                  <div className="flex items-center gap-2 text-[#1E2422]">
                    <CheckCircle2 className="h-5 w-5 text-[#1F6E5C]" aria-hidden="true" />
                    <h3 className="text-base font-bold">{copy.requestForm.confirmedTitle}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B6561]">
                    {copy.requestForm.confirmedBody}
                  </p>
                  <dl className="mt-4 grid gap-2.5 rounded-lg bg-white p-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#5B6561]">{copy.requestForm.serviceLabel}</dt>
                      <dd className="font-semibold text-[#1E2422]">
                        {submittedRequest.serviceTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6561]">{copy.requestForm.windowLabel}</dt>
                      <dd className="font-semibold text-[#1E2422]">{submittedRequest.window}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6561]">{copy.requestForm.nameLabel}</dt>
                      <dd className="font-semibold text-[#1E2422]">{submittedRequest.name}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6561]">{copy.requestForm.areaLabel}</dt>
                      <dd className="font-semibold text-[#1E2422]">{submittedRequest.area}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRequest(null);
                      setName('');
                      setContact('');
                      setArea('');
                      setDetails('');
                    }}
                    className="mt-5 rounded-full bg-[#1F6E5C] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    {copy.requestForm.newRequest}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fx-service" className="block text-xs font-semibold">
                        {copy.requestForm.serviceLabel}
                      </label>
                      <select
                        id="fx-service"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                      >
                        {fixoraServices.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc[language].title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fx-window" className="block text-xs font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#1F6E5C]" aria-hidden="true" />
                          {copy.requestForm.windowLabel}
                        </span>
                      </label>
                      <select
                        id="fx-window"
                        value={visitWindow}
                        onChange={(e) => setVisitWindow(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                      >
                        {copy.requestForm.windows.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fx-name" className="block text-xs font-semibold">
                        {copy.requestForm.nameLabel}
                      </label>
                      <input
                        id="fx-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={copy.requestForm.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="fx-contact" className="block text-xs font-semibold">
                        {copy.requestForm.contactLabel}
                      </label>
                      <input
                        id="fx-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                        }}
                        placeholder={copy.requestForm.contactPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                      />
                      {errors.contact && (
                        <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fx-area" className="block text-xs font-semibold">
                      {copy.requestForm.areaLabel}
                    </label>
                    <input
                      id="fx-area"
                      type="text"
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value);
                        if (errors.area) setErrors((p) => ({ ...p, area: undefined }));
                      }}
                      placeholder={copy.requestForm.areaPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                    />
                    {errors.area && (
                      <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                        {errors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="fx-details" className="block text-xs font-semibold">
                      {copy.requestForm.detailsLabel}
                    </label>
                    <textarea
                      id="fx-details"
                      rows={3}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
                      }}
                      placeholder={copy.requestForm.detailsPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#D8D4C9] bg-[#FAF9F5] px-3.5 py-2.5 text-sm focus:border-[#1F6E5C] focus:bg-white focus:outline-none"
                    />
                    {errors.details && (
                      <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1F6E5C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#175547] sm:w-auto"
                  >
                    {copy.requestForm.submit}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ */}
          <div id="fx-faq" className="scroll-mt-14 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E5C]">
              {copy.faqSection.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#1E2422] sm:text-3xl">
              {copy.faqSection.title}
            </h2>

            <div className="mt-6 space-y-3">
              {copy.faqSection.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-[#E4E1D9] bg-white"
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-4 text-start text-sm font-semibold text-[#1E2422]"
                      >
                        <span>{item.q}</span>
                        <Plus
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-45 text-[#1F6E5C]' : 'text-[#5B6561]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <p className="border-t border-[#E4E1D9] px-4 pb-4 pt-3 text-xs leading-relaxed text-[#5B6561] sm:text-sm">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E4E1D9] bg-[#1E2422] py-10 text-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span dir="ltr" className="text-sm font-bold tracking-[0.08em] text-white">
              {copy.brand}
            </span>
            <p className="mt-1.5 max-w-md text-xs text-white/65">{copy.footer.note}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => scrollToSection('fx-hero')}
              className="text-white/80 hover:text-white"
            >
              {copy.footer.backToTop}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fx-request')}
              className="rounded-full bg-[#1F6E5C] px-4 py-2 font-semibold text-white hover:bg-[#175547]"
            >
              {copy.footer.requestService}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
