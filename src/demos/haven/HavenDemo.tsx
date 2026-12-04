import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  CheckCircle2,
  MapPin,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import { DemoTopBar } from '../../components/DemoTopBar';
import { SmartImage } from '../../components/SmartImage';
import { useLanguage } from '../../context/LanguageContext';
import { useRouter } from '../../context/RouterContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { havenCopy } from './havenCopy';
import {
  havenProperties,
  HavenProperty,
  HavenPropertyType,
} from './havenData';

export function HavenDemo() {
  const { language } = useLanguage();
  const { navigate } = useRouter();
  const haven = havenCopy[language];

  useDocumentMeta(`${haven.brand} — ${haven.tagline}`, haven.conceptNote);

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | HavenPropertyType>('all');
  const [minBeds, setMinBeds] = useState<number>(0);
  const [selectedProperty, setSelectedProperty] = useState<HavenProperty | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Viewing inquiry modal form
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquiryErrors, setInquiryErrors] = useState<{ name?: string; email?: string }>({});
  const [inquirySent, setInquirySent] = useState(false);

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return havenProperties.filter((prop) => {
      const typeOk = typeFilter === 'all' || prop.type === typeFilter;
      const bedsOk = prop.bedrooms >= minBeds;
      if (!typeOk || !bedsOk) return false;
      if (!q) return true;
      const info = prop[language];
      return (
        info.title.toLowerCase().includes(q) ||
        info.location.toLowerCase().includes(q) ||
        info.summary.toLowerCase().includes(q)
      );
    });
  }, [typeFilter, minBeds, searchQuery, language]);

  const openPropertyModal = (prop: HavenProperty) => {
    setSelectedProperty(prop);
    setGalleryIndex(0);
    setInquirySent(false);
    setInquiryErrors({});
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; email?: string } = {};
    if (!inquiryName.trim()) errs.name = haven.modal.errors.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiryEmail.trim())) {
      errs.email = haven.modal.errors.emailInvalid;
    }
    setInquiryErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setInquirySent(true);
  };

  const types: Array<{ id: 'all' | HavenPropertyType; label: string }> = [
    { id: 'all', label: haven.listings.typeAll },
    { id: 'villa', label: haven.listings.types.villa },
    { id: 'penthouse', label: haven.listings.types.penthouse },
    { id: 'townhouse', label: haven.listings.types.townhouse },
    { id: 'coastal', label: haven.listings.types.coastal },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#232A26]">
      <DemoTopBar activeDemo="haven" />

      {/* HAVEN Header */}
      <header className="border-b border-[#E3DDD2] bg-[#F6F4EF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <span className="font-editorial text-2xl font-bold tracking-[0.16em] text-[#232A26]">
              {haven.brand}
            </span>
            <p className="text-[11px] text-[#6E6A61]">{haven.tagline}</p>
          </div>

          <nav aria-label="HAVEN navigation" className="flex items-center gap-5">
            <a
              href="#haven-listings"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('haven-listings')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-semibold uppercase tracking-wider text-[#6E6A61] hover:text-[#232A26]"
            >
              {haven.nav.residences}
            </a>
            <a
              href="#haven-advisory"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('haven-advisory')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden text-xs font-semibold uppercase tracking-wider text-[#6E6A61] hover:text-[#232A26] sm:inline"
            >
              {haven.nav.advisory}
            </a>
            <button
              type="button"
              onClick={() => openPropertyModal(havenProperties[0])}
              className="rounded-full bg-[#232A26] px-4 py-2 text-xs font-semibold text-[#F6F4EF] transition hover:bg-[#3A443E]"
            >
              {haven.nav.inquire}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E7B64]">
              {haven.hero.eyebrow}
            </p>
            <h1 className="font-editorial mt-3 text-4xl leading-[1.12] text-[#232A26] sm:text-5xl">
              {haven.hero.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6A61] sm:text-base">
              {haven.hero.subtitle}
            </p>
            <button
              type="button"
              onClick={() =>
                document.getElementById('haven-listings')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#232A26] px-6 py-3 text-xs font-semibold text-[#F6F4EF] transition hover:bg-[#3A443E]"
            >
              <span>{haven.hero.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E3DDD2] bg-white shadow-sm lg:col-span-7">
            <div className="aspect-[16/10] w-full">
              <SmartImage
                src="/images/haven-hero.webp"
                alt={haven.hero.title}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Listings & Filtering */}
      <section
        id="haven-listings"
        className="border-t border-[#E3DDD2] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E3DDD2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E7B64]">
                {haven.listings.eyebrow}
              </p>
              <h2 className="font-editorial mt-2 text-3xl text-[#232A26] sm:text-4xl">
                {haven.listings.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#6E6A61]">{haven.listings.sampleNote}</p>
            </div>

            {/* Bedroom Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {[0, 3, 4].map((beds) => (
                <button
                  key={beds}
                  type="button"
                  onClick={() => setMinBeds(beds)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    minBeds === beds
                      ? 'border-[#232A26] bg-[#232A26] text-white'
                      : 'border-[#E3DDD2] bg-[#F6F4EF] text-[#232A26] hover:border-[#8E7B64]'
                  }`}
                >
                  {beds === 0
                    ? haven.listings.bedroomsAny
                    : `${beds}${haven.listings.bedroomsPlus}`}
                </button>
              ))}
            </div>
          </div>

          {/* Search + Type Filter Tabs */}
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {types.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTypeFilter(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    typeFilter === item.id
                      ? 'bg-[#8E7B64] text-white'
                      : 'bg-[#F6F4EF] text-[#232A26] hover:bg-[#EAE4D9]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6A61]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={haven.listings.searchPlaceholder}
                aria-label={haven.listings.searchPlaceholder}
                className="w-full rounded-full border border-[#E3DDD2] bg-[#F6F4EF] py-2 pe-4 ps-10 text-xs text-[#232A26] focus:border-[#232A26] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#E3DDD2] bg-[#F6F4EF] p-10 text-center">
              <p className="text-sm text-[#6E6A61]">{haven.listings.empty}</p>
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('all');
                  setMinBeds(0);
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full bg-[#232A26] px-5 py-2 text-xs font-semibold text-white"
              >
                {haven.listings.reset}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {filteredProperties.map((prop) => {
                const info = prop[language];
                return (
                  <article
                    key={prop.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3DDD2] bg-[#F6F4EF] transition hover:border-[#8E7B64]"
                  >
                    <button
                      type="button"
                      onClick={() => openPropertyModal(prop)}
                      className="relative aspect-[4/3] w-full overflow-hidden text-start"
                    >
                      <SmartImage
                        src={prop.gallery[0]}
                        alt={info.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute start-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#232A26] shadow-sm">
                        {info.status}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E7B64]">
                            {haven.listings.types[prop.type]}
                          </p>
                          <h3 className="font-editorial mt-1 text-2xl text-[#232A26]">
                            {info.title}
                          </h3>
                          <p className="mt-1 flex items-center gap-1 text-xs text-[#6E6A61]">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{info.location}</span>
                          </p>
                        </div>
                        <span className="text-lg font-bold text-[#232A26]">
                          {prop.price}
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-xs leading-relaxed text-[#6E6A61]">
                        {info.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DDD2] pt-4">
                        <div className="flex items-center gap-4 text-xs font-medium text-[#232A26]">
                          <span className="inline-flex items-center gap-1">
                            <Maximize2 className="h-3.5 w-3.5 text-[#8E7B64]" aria-hidden="true" />
                            {prop.areaSqm} {haven.listings.areaUnit}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BedDouble className="h-3.5 w-3.5 text-[#8E7B64]" aria-hidden="true" />
                            {prop.bedrooms} {haven.listings.bedsLabel}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Bath className="h-3.5 w-3.5 text-[#8E7B64]" aria-hidden="true" />
                            {prop.bathrooms} {haven.listings.bathsLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openPropertyModal(prop)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#232A26] px-4 py-2 text-xs font-semibold text-[#F6F4EF] transition hover:bg-[#3A443E]"
                        >
                          <span>{haven.listings.viewProperty}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Advisory / Architecture Approach */}
      <section
        id="haven-advisory"
        className="border-t border-[#E3DDD2] bg-[#232A26] py-16 text-[#F6F4EF]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBB89E]">
              {haven.advisory.eyebrow}
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-white sm:text-4xl">
              {haven.advisory.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {haven.advisory.body}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {haven.advisory.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => navigate('/', { scrollToId: 'contact' })}
              className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EF] px-6 py-3 text-xs font-semibold text-[#232A26] transition hover:bg-white"
            >
              <span>{haven.advisory.contactCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* HAVEN Footer */}
      <footer className="border-t border-white/10 bg-[#1B201D] py-8 text-[#F6F4EF]/75">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-editorial text-lg font-bold tracking-[0.16em] text-white">
              {haven.brand}
            </span>
            <p className="mt-1 text-[11px] text-white/60">{haven.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#haven-listings"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('haven-listings')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white"
            >
              {haven.nav.residences}
            </a>
            <a
              href="#haven-advisory"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('haven-advisory')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white"
            >
              {haven.nav.advisory}
            </a>
          </div>
        </div>
      </footer>

      {/* Property Detail & Gallery Modal */}
      {selectedProperty && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="haven-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#232A26]/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProperty(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F6F4EF] p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E7B64]">
                  {haven.listings.types[selectedProperty.type]} · {selectedProperty[language].location}
                </p>
                <h2
                  id="haven-modal-title"
                  className="font-editorial mt-1 text-3xl text-[#232A26]"
                >
                  {selectedProperty[language].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProperty(null)}
                aria-label={haven.modal.close}
                className="rounded-full border border-[#D9D1C3] bg-white p-2 text-[#232A26] hover:bg-[#EAE4D9]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Gallery */}
            <div className="mt-5">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E3DDD2] bg-white">
                <SmartImage
                  src={selectedProperty.gallery[galleryIndex]}
                  alt={`${selectedProperty[language].title} view ${galleryIndex + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {selectedProperty.gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    className={`aspect-[16/10] overflow-hidden rounded-lg border-2 transition ${
                      galleryIndex === idx
                        ? 'border-[#232A26]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={img}
                      alt={`${selectedProperty[language].title} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Specs + Viewing Form */}
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[#E3DDD2] pb-3">
                  <span className="text-2xl font-bold text-[#232A26]">
                    {selectedProperty.price}
                  </span>
                  <span className="rounded-full bg-[#EAE4D9] px-3 py-1 text-xs font-semibold text-[#232A26]">
                    {selectedProperty[language].status}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#6E6A61]">
                  {selectedProperty[language].summary}
                </p>

                <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#8E7B64]">
                  {haven.modal.specsTitle}
                </h3>
                <dl className="mt-2.5 divide-y divide-[#E3DDD2] rounded-xl border border-[#E3DDD2] bg-white px-4">
                  {selectedProperty[language].specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <dt className="text-[#6E6A61]">{spec.label}</dt>
                      <dd className="font-semibold text-[#232A26]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#8E7B64]">
                  {haven.modal.highlightsTitle}
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs text-[#232A26]">
                  {selectedProperty[language].highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E7B64]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Embedded Viewing Inquiry Form */}
              <div className="rounded-2xl border border-[#E3DDD2] bg-white p-6 lg:col-span-6">
                <h3 className="font-editorial text-2xl text-[#232A26]">
                  {haven.modal.inquireTitle}
                </h3>

                {inquirySent ? (
                  <div className="mt-5 rounded-xl border border-[#DCE8DD] bg-[#F4F8F4] p-5">
                    <div className="flex items-center gap-2 text-[#232A26]">
                      <CheckCircle2 className="h-5 w-5 text-[#4A7C59]" aria-hidden="true" />
                      <h4 className="text-sm font-bold">{haven.modal.successTitle}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#6E6A61]">
                      {haven.modal.successBody}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="haven-name" className="block text-xs font-semibold">
                        {haven.modal.nameLabel}
                      </label>
                      <input
                        id="haven-name"
                        type="text"
                        value={inquiryName}
                        onChange={(e) => {
                          setInquiryName(e.target.value);
                          setInquiryErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={haven.modal.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#E3DDD2] bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
                      />
                      {inquiryErrors.name && (
                        <p className="mt-1 text-xs text-[#B4534B]">{inquiryErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="haven-email" className="block text-xs font-semibold">
                        {haven.modal.emailLabel}
                      </label>
                      <input
                        id="haven-email"
                        type="email"
                        value={inquiryEmail}
                        onChange={(e) => {
                          setInquiryEmail(e.target.value);
                          setInquiryErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder={haven.modal.emailPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#E3DDD2] bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
                      />
                      {inquiryErrors.email && (
                        <p className="mt-1 text-xs text-[#B4534B]">{inquiryErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="haven-notes" className="block text-xs font-semibold">
                        {haven.modal.messageLabel}
                      </label>
                      <textarea
                        id="haven-notes"
                        rows={3}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder={haven.modal.messagePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#E3DDD2] bg-[#F6F4EF] px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#232A26] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#3A443E]"
                    >
                      {haven.modal.submit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
