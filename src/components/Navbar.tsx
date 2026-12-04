import { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useScrollState } from '../hooks/useScrollState';
import { LanguageToggle } from './LanguageToggle';

export function Navbar() {
  const { language, isRtl, t } = useLanguage();
  const { pathname, navigate } = useRouter();
  const { scrolled, progress } = useScrollState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const CtaArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'concepts', label: t.nav.concepts },
    { id: 'services', label: t.nav.services },
    { id: 'process', label: t.nav.process },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleAnchorClick = (id: string) => {
    setMobileOpen(false);
    if (pathname !== '/') {
      navigate('/', id === 'hero' ? undefined : { scrollToId: id });
      return;
    }
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E8E5DE] bg-[#F7F6F2]/95 shadow-[0_6px_24px_-18px_rgba(32,39,53,0.16)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#F7F6F2]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand: EM + Eng. Mohammed */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('hero');
          }}
          className="group flex items-center gap-2.5 text-[#202735] focus-visible:rounded-md"
        >
          <span
            dir="ltr"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E5DE] bg-white text-xs font-semibold tracking-[0.12em] text-[#202735] transition-colors group-hover:border-[#202735]/35 group-hover:bg-[#F1EFE9]"
          >
            {siteConfig.monogram}
          </span>
          <span
            dir="ltr"
            className="text-sm font-semibold tracking-[-0.015em] text-[#202735] sm:text-[15px]"
          >
            {siteConfig.brandName[language]}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(item.id);
              }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#555B64] transition-colors hover:bg-[#F1EFE9] hover:text-[#202735]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <LanguageToggle />

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('contact');
            }}
            className="hidden items-center gap-1.5 rounded-full bg-[#202735] px-4 py-2 text-xs font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D] sm:inline-flex"
          >
            <span>{t.nav.cta}</span>
            <CtaArrow className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E5DE] bg-white text-[#202735] transition hover:bg-[#F1EFE9] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-[#202735]/60 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#E8E5DE] bg-[#F7F6F2] transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(item.id);
              }}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#202735] transition hover:bg-[#F1EFE9]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('contact');
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#202735] px-5 py-3 text-sm font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D]"
          >
            <span>{t.nav.cta}</span>
            <CtaArrow className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
