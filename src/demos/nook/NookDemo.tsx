import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { DemoTopBar } from '../../components/DemoTopBar';
import { SmartImage } from '../../components/SmartImage';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { nookCopy } from './nookCopy';
import { NookCategory, nookMenuItems } from './nookData';

export function NookDemo() {
  const { language, t } = useLanguage();
  const nook = nookCopy[language];

  useDocumentMeta(`${nook.brand} — ${nook.tagline}`, nook.conceptNote);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | NookCategory>('all');
  const [dietFilter, setDietFilter] = useState<'all' | 'vegetarian' | 'chefPick'>('all');

  // Reservation Form State
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('19:30');
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    contact?: string;
    date?: string;
  }>({});
  const [confirmedBooking, setConfirmedBooking] = useState<{
    guests: string;
    date: string;
    time: string;
    name: string;
  } | null>(null);

  const filteredItems = useMemo(() => {
    return nookMenuItems.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const dietMatch =
        dietFilter === 'all' ||
        (dietFilter === 'vegetarian' && item.vegetarian) ||
        (dietFilter === 'chefPick' && item.chefPick);
      return catMatch && dietMatch;
    });
  }, [activeCategory, dietFilter]);

  const featuredItems = useMemo(
    () => nookMenuItems.filter((item) => item.featured),
    []
  );

  const whatsappUrl = buildWhatsAppUrl(
    language === 'ar'
      ? 'مرحبًا، أستفسر عن نموذج موقع مطعم NOOK التجريبي.'
      : 'Hello, I am inquiring about the NOOK restaurant concept demo.'
  );

  const scrollToNookSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; contact?: string; date?: string } = {};
    if (!guestName.trim()) errs.name = nook.reservation.errors.nameRequired;
    if (!contact.trim()) errs.contact = nook.reservation.errors.contactRequired;
    if (!date) errs.date = nook.reservation.errors.dateRequired;
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setConfirmedBooking({
      guests,
      date,
      time,
      name: guestName.trim(),
    });
  };

  const categories: Array<{ id: 'all' | NookCategory; label: string }> = [
    { id: 'all', label: nook.menu.categories.all },
    { id: 'morning', label: nook.menu.categories.morning },
    { id: 'mains', label: nook.menu.categories.mains },
    { id: 'pastries', label: nook.menu.categories.pastries },
    { id: 'drinks', label: nook.menu.categories.drinks },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1F352B]">
      <DemoTopBar activeDemo="nook" />

      {/* NOOK Brand Navigation */}
      <header className="border-b border-[#E5DCCB] bg-[#FAF6EE]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a
            href="#nook-hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToNookSection('nook-hero');
            }}
            className="flex flex-col"
          >
            <span className="font-editorial text-2xl font-bold tracking-wide text-[#1F352B]">
              {nook.brand}
            </span>
            <span className="text-[11px] tracking-wider text-[#6F6A5F]">
              {nook.tagline}
            </span>
          </a>

          <nav aria-label="NOOK navigation" className="hidden items-center gap-6 md:flex">
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-story')}
              className="text-sm font-medium text-[#4A5A51] transition hover:text-[#1F352B]"
            >
              {nook.nav.story}
            </button>
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-menu')}
              className="text-sm font-medium text-[#4A5A51] transition hover:text-[#1F352B]"
            >
              {nook.nav.menu}
            </button>
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-visit')}
              className="text-sm font-medium text-[#4A5A51] transition hover:text-[#1F352B]"
            >
              {nook.nav.visit}
            </button>
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-reserve')}
              className="rounded-full bg-[#1F352B] px-5 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#14231c]"
            >
              {nook.nav.reserve}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDD2BE] bg-white text-[#1F352B] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E5DCCB] bg-[#F5EFE3] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-story')}
                className="rounded-lg px-3 py-2 text-start text-sm font-medium text-[#1F352B] hover:bg-[#EAE1CF]"
              >
                {nook.nav.story}
              </button>
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-menu')}
                className="rounded-lg px-3 py-2 text-start text-sm font-medium text-[#1F352B] hover:bg-[#EAE1CF]"
              >
                {nook.nav.menu}
              </button>
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-visit')}
                className="rounded-lg px-3 py-2 text-start text-sm font-medium text-[#1F352B] hover:bg-[#EAE1CF]"
              >
                {nook.nav.visit}
              </button>
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-reserve')}
                className="mt-1 rounded-full bg-[#1F352B] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF6EE]"
              >
                {nook.nav.reserve}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="nook-hero" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B57D4F]">
              {nook.hero.eyebrow}
            </p>
            <h1 className="font-editorial mt-3 text-4xl leading-[1.12] text-[#1F352B] sm:text-5xl">
              {nook.hero.title}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5C665E] sm:text-base">
              {nook.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-reserve')}
                className="rounded-full bg-[#1F352B] px-6 py-3 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#14231c]"
              >
                {nook.hero.reserveBtn}
              </button>
              <button
                type="button"
                onClick={() => scrollToNookSection('nook-menu')}
                className="rounded-full border border-[#D4C8B3] bg-white px-6 py-3 text-xs font-semibold text-[#1F352B] transition hover:border-[#1F352B]"
              >
                {nook.hero.menuBtn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E5DCCB] bg-[#EFE6D6] shadow-sm">
              <div className="aspect-[16/10] w-full">
                <SmartImage
                  src="/images/nook-hero.webp"
                  alt={nook.hero.title}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Atmosphere */}
      <section
        id="nook-story"
        className="border-y border-[#E5DCCB] bg-[#F4EDE0] py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#DFD4C0] bg-white lg:col-span-5">
            <div className="aspect-[4/3] w-full">
              <SmartImage
                src="/images/nook-interior.webp"
                alt={nook.story.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B57D4F]">
              {nook.story.eyebrow}
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-[#1F352B] sm:text-4xl">
              {nook.story.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C665E] sm:text-base">
              {nook.story.body}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {nook.story.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="rounded-xl border border-[#E2D8C6] bg-[#FAF6EE] p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B57D4F]">
                    {hl.label}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#1F352B]">{hl.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Spotlight */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-18">
        <h2 className="font-editorial text-2xl text-[#1F352B] sm:text-3xl">
          {nook.menu.featuredTitle}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {featuredItems.map((dish) => (
            <div
              key={dish.id}
              className="grid overflow-hidden rounded-2xl border border-[#E5DCCB] bg-white sm:grid-cols-12"
            >
              <div className="aspect-[4/3] sm:col-span-5 sm:aspect-auto">
                <SmartImage
                  src={dish.image || '/images/nook-flatbread.webp'}
                  alt={dish[language].name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE6D6] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F352B]">
                    <Sparkles className="h-3 w-3 text-[#B57D4F]" aria-hidden="true" />
                    {nook.menu.chefPickTag}
                  </span>
                  <span className="text-base font-bold text-[#1F352B]">{dish.price}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#1F352B]">
                  {dish[language].name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C665E]">
                  {dish[language].description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="nook-menu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DCCB] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B57D4F]">
              {nook.menu.eyebrow}
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-[#1F352B] sm:text-4xl">
              {nook.menu.title}
            </h2>
            <p className="mt-1.5 text-xs text-[#6F6A5F]">{nook.menu.samplePriceNote}</p>
          </div>

          {/* Dietary Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'vegetarian', 'chefPick'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setDietFilter(filter)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  dietFilter === filter
                    ? 'border-[#1F352B] bg-[#1F352B] text-[#FAF6EE]'
                    : 'border-[#DDD2BE] bg-white text-[#1F352B] hover:border-[#1F352B]'
                }`}
              >
                {filter === 'vegetarian' && <Leaf className="h-3 w-3" aria-hidden="true" />}
                <span>{nook.menu.filters[filter]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat.id
                  ? 'bg-[#B57D4F] text-white'
                  : 'bg-[#EFE6D6] text-[#1F352B] hover:bg-[#E5D8C2]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu List */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E5DCCB] bg-white p-10 text-center text-sm text-[#5C665E]">
            {nook.menu.emptyMessage}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#E5DCCB] bg-white p-5 transition hover:border-[#B57D4F]/60"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-[#1F352B]">
                      {item[language].name}
                    </h3>
                    {item.vegetarian && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DD] px-2 py-0.5 text-[10px] font-semibold text-[#1F352B]">
                        <Leaf className="h-2.5 w-2.5" aria-hidden="true" />
                        {nook.menu.vegetarianTag}
                      </span>
                    )}
                    {item.chefPick && (
                      <span className="rounded-full bg-[#EFE6D6] px-2 py-0.5 text-[10px] font-semibold text-[#8C5A32]">
                        {nook.menu.chefPickTag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C665E]">
                    {item[language].description}
                  </p>
                </div>
                <span className="shrink-0 text-base font-bold text-[#1F352B]">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Hours, Location & Interactive Table Reservation */}
      <section
        id="nook-reserve"
        className="border-t border-[#E5DCCB] bg-[#1F352B] py-16 text-[#FAF6EE]"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Hours & Location */}
          <div id="nook-visit" className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B38C]">
              {nook.visit.eyebrow}
            </p>
            <h2 className="font-editorial mt-2 text-3xl text-white sm:text-4xl">
              {nook.visit.title}
            </h2>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D7B38C]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{nook.visit.hoursTitle}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {nook.visit.hours.map((row) => (
                  <li
                    key={row.days}
                    className="flex items-center justify-between border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="text-white/85">{row.days}</span>
                    <span className="font-semibold text-white">{row.time}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D7B38C]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{nook.visit.locationTitle}</span>
                </div>
                <p className="mt-2 text-sm text-white/85">{nook.visit.address}</p>
              </div>

              <div className="mt-6">
                {isWhatsAppConfigured() && whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#DCE8DD] px-5 py-2.5 text-xs font-semibold text-[#1F352B] transition hover:bg-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{nook.visit.whatsappBtn}</span>
                  </a>
                ) : (
                  <p className="text-xs text-white/65">{nook.visit.whatsappUnconfigured}</p>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Reservation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FAF6EE] p-6 text-[#1F352B] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B57D4F]">
                {nook.reservation.eyebrow}
              </p>
              <h3 className="font-editorial mt-2 text-3xl text-[#1F352B]">
                {nook.reservation.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#5C665E]">{nook.reservation.subtitle}</p>

              {confirmedBooking ? (
                <div className="mt-6 rounded-xl border border-[#DCE8DD] bg-white p-6">
                  <div className="flex items-center gap-2.5 text-[#1F352B]">
                    <CheckCircle2 className="h-5 w-5 text-[#4A7C59]" aria-hidden="true" />
                    <h4 className="text-lg font-bold">{nook.reservation.confirmedTitle}</h4>
                  </div>
                  <p className="mt-2 text-xs text-[#5C665E]">
                    {nook.reservation.confirmedBody}
                  </p>
                  <div className="mt-4 grid gap-2 rounded-lg bg-[#F4EDE0] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-[#6F6A5F]">{nook.reservation.nameLabel}: </span>
                      <strong className="text-[#1F352B]">{confirmedBooking.name}</strong>
                    </div>
                    <div>
                      <span className="text-[#6F6A5F]">{nook.reservation.guestsLabel}: </span>
                      <strong className="text-[#1F352B]">{confirmedBooking.guests}</strong>
                    </div>
                    <div>
                      <span className="text-[#6F6A5F]">{nook.reservation.dateLabel}: </span>
                      <strong className="text-[#1F352B]">{confirmedBooking.date}</strong>
                    </div>
                    <div>
                      <span className="text-[#6F6A5F]">{nook.reservation.timeLabel}: </span>
                      <strong className="text-[#1F352B]">{confirmedBooking.time}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedBooking(null);
                      setGuestName('');
                      setContact('');
                      setNotes('');
                    }}
                    className="mt-5 rounded-full bg-[#1F352B] px-5 py-2.5 text-xs font-semibold text-[#FAF6EE]"
                  >
                    {nook.reservation.newBooking}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReservationSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="nook-guests" className="block text-xs font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          {nook.reservation.guestsLabel}
                        </span>
                      </label>
                      <select
                        id="nook-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                      >
                        {['1', '2', '3', '4', '5', '6', '8'].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="nook-date" className="block text-xs font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {nook.reservation.dateLabel}
                        </span>
                      </label>
                      <input
                        id="nook-date"
                        type="date"
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setFormErrors((p) => ({ ...p, date: undefined }));
                        }}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                      />
                      {formErrors.date && (
                        <p className="mt-1 text-xs text-[#B4534B]">{formErrors.date}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="nook-time" className="block text-xs font-semibold">
                        {nook.reservation.timeLabel}
                      </label>
                      <select
                        id="nook-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                      >
                        {['09:00', '12:30', '14:00', '18:30', '19:30', '20:30'].map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nook-name" className="block text-xs font-semibold">
                        {nook.reservation.nameLabel}
                      </label>
                      <input
                        id="nook-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => {
                          setGuestName(e.target.value);
                          setFormErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={nook.reservation.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                      />
                      {formErrors.name && (
                        <p className="mt-1 text-xs text-[#B4534B]">{formErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="nook-contact" className="block text-xs font-semibold">
                        {nook.reservation.contactLabel}
                      </label>
                      <input
                        id="nook-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          setFormErrors((p) => ({ ...p, contact: undefined }));
                        }}
                        placeholder={nook.reservation.contactPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                      />
                      {formErrors.contact && (
                        <p className="mt-1 text-xs text-[#B4534B]">{formErrors.contact}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="nook-notes" className="block text-xs font-semibold">
                      {nook.reservation.notesLabel}
                    </label>
                    <input
                      id="nook-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={nook.reservation.notesPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#DDD2BE] bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1F352B] px-6 py-3 text-sm font-semibold text-[#FAF6EE] transition hover:bg-[#14231c] sm:w-auto"
                  >
                    {nook.reservation.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* NOOK Footer */}
      <footer className="border-t border-white/10 bg-[#182921] py-8 text-[#FAF6EE]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-editorial text-lg font-bold tracking-wide text-white">
              {nook.brand}
            </span>
            <p className="mt-1 text-[11px] text-white/60">{nook.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-story')}
              className="hover:text-white"
            >
              {nook.nav.story}
            </button>
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-menu')}
              className="hover:text-white"
            >
              {nook.nav.menu}
            </button>
            <button
              type="button"
              onClick={() => scrollToNookSection('nook-visit')}
              className="hover:text-white"
            >
              {nook.nav.visit}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
