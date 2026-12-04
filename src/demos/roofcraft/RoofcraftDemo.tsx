import React, { useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  MapPin,
  Menu,
  Plus,
  Shield,
  Wrench,
  X,
} from 'lucide-react';
import { DemoTopBar } from '../../components/DemoTopBar';
import { SmartImage } from '../../components/SmartImage';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  roofcraftCopy,
  RoofcraftGalleryCategory,
  RoofcraftProjectItem,
  roofcraftProjects,
  roofcraftServices,
} from './roofcraftData';

export function RoofcraftDemo() {
  const { language, isRtl, t } = useLanguage();
  const copy = roofcraftCopy[language];
  const CtaArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  useDocumentMeta(`${copy.brand} — ${copy.tagline}`, copy.hero.subtitle);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'all' | RoofcraftGalleryCategory>('all');
  const [selectedProject, setSelectedProject] = useState<RoofcraftProjectItem | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Quote Form State
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [propertyType, setPropertyType] = useState(copy.quoteForm.propertyTypes[0]);
  const [selectedServiceId, setSelectedServiceId] = useState(roofcraftServices[0].id);
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    contact?: string;
    area?: string;
  }>({});
  const [quotePrepared, setQuotePrepared] = useState<{
    name: string;
    contact: string;
    propertyType: string;
    serviceTitle: string;
    area: string;
  } | null>(null);

  const filteredProjects = useMemo(() => {
    if (galleryFilter === 'all') return roofcraftProjects;
    return roofcraftProjects.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setQuotePrepared(null);
    scrollToSection('rc-quote');
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; contact?: string; area?: string } = {};
    if (!name.trim()) errs.name = copy.quoteForm.errors.nameRequired;
    if (!contact.trim()) errs.contact = copy.quoteForm.errors.contactRequired;
    if (!area.trim()) errs.area = copy.quoteForm.errors.areaRequired;
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const svc =
      roofcraftServices.find((s) => s.id === selectedServiceId) || roofcraftServices[0];

    setQuotePrepared({
      name: name.trim(),
      contact: contact.trim(),
      propertyType,
      serviceTitle: svc[language].title,
      area: area.trim(),
    });
  };

  const navLinks = [
    { id: 'rc-services', label: copy.nav.services },
    { id: 'rc-why', label: copy.nav.why },
    { id: 'rc-gallery', label: copy.nav.projects },
    { id: 'rc-process', label: copy.nav.process },
    { id: 'rc-faq', label: copy.nav.faq },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#1A2332]">
      <DemoTopBar activeDemo="roofcraft" />

      {/* ROOFCRAFT Navigation */}
      <header className="border-b border-[#E2DDD4] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="#rc-hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('rc-hero');
            }}
            className="flex items-center gap-3"
          >
            {/* Geometric Architectural Ridge Mark */}
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#1A2332] text-[#F6F4EE]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 13L12 5l9 8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 12v7h12v-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <span dir="ltr" className="block text-base font-bold tracking-[0.14em] text-[#1A2332]">
                {copy.brand}
              </span>
              <span className="block text-[11px] text-[#5B6370]">{copy.tagline}</span>
            </div>
          </a>

          <nav aria-label="ROOFCRAFT navigation" className="hidden items-center gap-5 lg:flex">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-[#5B6370] transition hover:text-[#1A2332]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('rc-quote')}
              className="rounded-md bg-[#9E4B33] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#843D28]"
            >
              {copy.nav.cta}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2DDD4] bg-[#F6F4EE] text-[#1A2332] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E2DDD4] bg-[#F6F4EE] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-md px-3 py-2 text-start text-sm font-medium text-[#1A2332] hover:bg-white"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('rc-quote')}
                className="mt-2 rounded-md bg-[#9E4B33] px-4 py-2.5 text-center text-xs font-semibold text-white"
              >
                {copy.nav.cta}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="rc-hero" className="border-b border-[#E2DDD4] bg-[#1A2332] text-[#F6F4EE]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E0A996]">
              {copy.hero.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.18] text-white sm:text-5xl">
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#D0D5DD] sm:text-base">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('rc-quote')}
                className="inline-flex items-center gap-2 rounded-md bg-[#9E4B33] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#843D28]"
              >
                <span>{copy.hero.primaryCta}</span>
                <CtaArrow className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('rc-services')}
                className="rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>

            <ul className="mt-9 grid gap-2.5 border-t border-white/15 pt-6 sm:grid-cols-3">
              {copy.hero.pillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-2 text-xs text-[#E4E7EC]">
                  <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E0A996]" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#121924]">
              <div className="aspect-[16/11] w-full">
                <SmartImage
                  src="/images/roofcraft-hero.webp"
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

      {/* Services Section */}
      <section id="rc-services" className="scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
              {copy.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#1A2332] sm:text-4xl">
              {copy.servicesSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B6370] sm:text-base">
              {copy.servicesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roofcraftServices.map((service, idx) => {
              const info = service[language];
              return (
                <article
                  key={service.id}
                  className="flex flex-col rounded-xl border border-[#E2DDD4] bg-white p-6 transition hover:border-[#1A2332]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#F6F4EE] text-[#9E4B33]">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span dir="ltr" className="text-xs font-semibold text-[#5B6370]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#1A2332]">{info.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6370]">
                    {info.summary}
                  </p>
                  <p className="mt-4 rounded-md bg-[#F6F4EE] px-3 py-2 text-xs font-medium text-[#1A2332]">
                    {info.scope}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectServiceForQuote(service.id)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E4B33] hover:text-[#1A2332]"
                  >
                    <span>{copy.servicesSection.selectAction}</span>
                    <CtaArrow className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose ROOFCRAFT */}
      <section
        id="rc-why"
        className="scroll-mt-14 border-y border-[#E2DDD4] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
                {copy.whySection.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold text-[#1A2332] sm:text-4xl">
                {copy.whySection.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B6370] sm:text-base">
                {copy.whySection.subtitle}
              </p>

              <div className="mt-7 overflow-hidden rounded-xl border border-[#E2DDD4]">
                <div className="aspect-[16/10] w-full">
                  <SmartImage
                    src="/images/roofcraft-slate.webp"
                    alt={copy.whySection.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {copy.whySection.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E2DDD4] bg-[#F6F4EE] p-6"
                >
                  <Compass className="h-5 w-5 text-[#9E4B33]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold text-[#1A2332]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6370]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section id="rc-gallery" className="scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 border-b border-[#E2DDD4] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
                {copy.gallerySection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#1A2332] sm:text-4xl">
                {copy.gallerySection.title}
              </h2>
              <p className="mt-2 text-sm text-[#5B6370]">{copy.gallerySection.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'residential', 'commercial', 'restoration'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                    galleryFilter === cat
                      ? 'bg-[#1A2332] text-white'
                      : 'border border-[#E2DDD4] bg-white text-[#1A2332] hover:border-[#1A2332]'
                  }`}
                >
                  {copy.gallerySection.filters[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const info = project[language];
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DDD4] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="aspect-[16/10] w-full overflow-hidden bg-[#ECE9E1] text-start"
                  >
                    <SmartImage
                      src={project.image}
                      alt={info.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9E4B33]">
                      {info.system}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#1A2332]">{info.title}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5B6370]">
                      {info.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A2332] hover:text-[#9E4B33]"
                    >
                      <span>{copy.gallerySection.viewDetails}</span>
                      <CtaArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process & Coverage Areas */}
      <section
        id="rc-process"
        className="scroll-mt-14 border-y border-[#E2DDD4] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
              {copy.processSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1A2332] sm:text-4xl">
              {copy.processSection.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.processSection.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#E2DDD4] bg-[#F6F4EE] p-6"
              >
                <span dir="ltr" className="text-xs font-bold tracking-widest text-[#9E4B33]">
                  {step.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#1A2332]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6370]">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Service Areas */}
          <div className="mt-12 rounded-xl border border-[#E2DDD4] bg-[#1A2332] p-6 text-white sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E0A996]">
                  {copy.areasSection.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">{copy.areasSection.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D0D5DD]">
                  {copy.areasSection.body}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                {copy.areasSection.zones.map((zone) => (
                  <div
                    key={zone}
                    className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#E0A996]" aria-hidden="true" />
                    <span>{zone}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Request Form & FAQ */}
      <section id="rc-quote" className="scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E2DDD4] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
                {copy.quoteForm.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#1A2332] sm:text-3xl">
                {copy.quoteForm.title}
              </h2>
              <p className="mt-2 text-sm text-[#5B6370]">{copy.quoteForm.subtitle}</p>

              {quotePrepared ? (
                <div className="mt-6 rounded-xl border border-[#E2DDD4] bg-[#F6F4EE] p-6">
                  <div className="flex items-center gap-2.5 text-[#1A2332]">
                    <CheckCircle2 className="h-5 w-5 text-[#9E4B33]" aria-hidden="true" />
                    <h3 className="text-base font-bold">{copy.quoteForm.confirmedTitle}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B6370]">
                    {copy.quoteForm.confirmedBody}
                  </p>
                  <dl className="mt-4 grid gap-2.5 rounded-lg border border-[#E2DDD4] bg-white p-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#5B6370]">{copy.quoteForm.nameLabel}</dt>
                      <dd className="font-semibold text-[#1A2332]">{quotePrepared.name}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6370]">{copy.quoteForm.contactLabel}</dt>
                      <dd className="font-semibold text-[#1A2332]">{quotePrepared.contact}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6370]">{copy.quoteForm.serviceLabel}</dt>
                      <dd className="font-semibold text-[#1A2332]">
                        {quotePrepared.serviceTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5B6370]">{copy.quoteForm.areaLabel}</dt>
                      <dd className="font-semibold text-[#1A2332]">{quotePrepared.area}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setQuotePrepared(null);
                      setName('');
                      setContact('');
                      setArea('');
                      setNotes('');
                    }}
                    className="mt-5 rounded-md bg-[#1A2332] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    {copy.quoteForm.newRequest}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rc-name" className="block text-xs font-semibold">
                        {copy.quoteForm.nameLabel}
                      </label>
                      <input
                        id="rc-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formErrors.name) setFormErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={copy.quoteForm.namePlaceholder}
                        className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                      />
                      {formErrors.name && (
                        <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rc-contact" className="block text-xs font-semibold">
                        {copy.quoteForm.contactLabel}
                      </label>
                      <input
                        id="rc-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (formErrors.contact) {
                            setFormErrors((p) => ({ ...p, contact: undefined }));
                          }
                        }}
                        placeholder={copy.quoteForm.contactPlaceholder}
                        className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                      />
                      {formErrors.contact && (
                        <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                          {formErrors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rc-property" className="block text-xs font-semibold">
                        {copy.quoteForm.propertyTypeLabel}
                      </label>
                      <select
                        id="rc-property"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                      >
                        {copy.quoteForm.propertyTypes.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="rc-service" className="block text-xs font-semibold">
                        {copy.quoteForm.serviceLabel}
                      </label>
                      <select
                        id="rc-service"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                      >
                        {roofcraftServices.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc[language].title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rc-area" className="block text-xs font-semibold">
                      {copy.quoteForm.areaLabel}
                    </label>
                    <input
                      id="rc-area"
                      type="text"
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value);
                        if (formErrors.area) setFormErrors((p) => ({ ...p, area: undefined }));
                      }}
                      placeholder={copy.quoteForm.areaPlaceholder}
                      className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                    />
                    {formErrors.area && (
                      <p role="alert" className="mt-1 text-xs text-[#B4534B]">
                        {formErrors.area}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rc-notes" className="block text-xs font-semibold">
                      {copy.quoteForm.notesLabel}
                    </label>
                    <textarea
                      id="rc-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.quoteForm.notesPlaceholder}
                      className="mt-1.5 w-full rounded-md border border-[#D8D2C8] bg-[#F6F4EE] px-3.5 py-2.5 text-sm focus:border-[#1A2332] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#9E4B33] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#843D28] sm:w-auto"
                  >
                    {copy.quoteForm.submit}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div id="rc-faq" className="scroll-mt-14 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E4B33]">
              {copy.faqSection.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#1A2332] sm:text-3xl">
              {copy.faqSection.title}
            </h2>

            <div className="mt-6 space-y-3">
              {copy.faqSection.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-[#E2DDD4] bg-white"
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-4 text-start text-sm font-semibold text-[#1A2332]"
                      >
                        <span>{item.q}</span>
                        <Plus
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-45 text-[#9E4B33]' : 'text-[#5B6370]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <p className="border-t border-[#E2DDD4] px-4 pb-4 pt-3 text-xs leading-relaxed text-[#5B6370] sm:text-sm">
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

      {/* ROOFCRAFT Footer */}
      <footer className="border-t border-[#E2DDD4] bg-[#1A2332] py-10 text-[#D0D5DD]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span dir="ltr" className="text-sm font-bold tracking-[0.14em] text-white">
              {copy.brand}
            </span>
            <p className="mt-1.5 max-w-md text-xs text-[#98A2B3]">{copy.footer.note}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => scrollToSection('rc-hero')}
              className="text-white/80 hover:text-white"
            >
              {copy.footer.backToTop}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('rc-quote')}
              className="rounded-md bg-[#9E4B33] px-4 py-2 font-semibold text-white hover:bg-[#843D28]"
            >
              {copy.footer.requestQuote}
            </button>
          </div>
        </div>
      </footer>

      {/* Project Inspection Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2332]/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-[#F6F4EE] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4B33]">
                  {selectedProject[language].system}
                </p>
                <h2 id="rc-modal-title" className="mt-1 text-2xl font-bold text-[#1A2332]">
                  {selectedProject[language].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={copy.gallerySection.closeModal}
                className="rounded-md border border-[#E2DDD4] bg-white p-2 text-[#1A2332]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-[#E2DDD4]">
              <div className="aspect-[16/10]">
                <SmartImage
                  src={selectedProject.image}
                  alt={selectedProject[language].title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#5B6370]">
              {selectedProject[language].summary}
            </p>

            <ul className="mt-4 space-y-2 rounded-lg border border-[#E2DDD4] bg-white p-4 text-xs text-[#1A2332]">
              {selectedProject[language].highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E4B33]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  scrollToSection('rc-quote');
                }}
                className="rounded-md bg-[#9E4B33] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#843D28]"
              >
                {copy.nav.cta}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
