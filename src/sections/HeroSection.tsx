import { ArrowDown, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { SmartImage } from '../components/SmartImage';

export function HeroSection() {
  const { language, isRtl, t } = useLanguage();
  const { navigate } = useRouter();

  const CtaArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const desktopScreenshot =
    language === 'ar'
      ? '/images/hero-nook-ar-desktop.webp'
      : '/images/hero-nook-en-desktop.webp';

  const desktopSrcSet =
    language === 'ar'
      ? '/images/hero-nook-ar-desktop-768w.webp 768w, /images/hero-nook-ar-desktop.webp 1400w'
      : '/images/hero-nook-en-desktop-768w.webp 768w, /images/hero-nook-en-desktop.webp 1400w';

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 border-b border-[#E8E5DE] bg-[#F7F6F2] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5">
            <h1
              className={`text-[2rem] font-semibold text-[#202735] sm:text-[2.5rem] lg:text-[2.625rem] xl:text-[3rem] ${
                isRtl
                  ? 'leading-[1.28] tracking-normal'
                  : 'leading-[1.12] tracking-[-0.025em]'
              }`}
            >
              {t.hero.headline}
            </h1>

            <p
              className={`mt-5 max-w-lg text-base text-[#555B64] sm:text-[17px] ${
                isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#202735] px-5 py-3 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2F394D] sm:px-6"
              >
                <span>{t.hero.primaryCta}</span>
                <CtaArrow className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#concepts"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('concepts');
                }}
                className="inline-flex items-center justify-center rounded-full border border-[#E8E5DE] bg-white px-5 py-3 text-sm font-semibold text-[#202735] transition-colors hover:border-[#202735]/35 hover:bg-[#F1EFE9] sm:px-6"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-10 hidden items-center gap-2 text-xs font-medium text-[#555B64] sm:inline-flex">
              <ArrowDown className="h-3.5 w-3.5 text-[#555B64]" aria-hidden="true" />
              <span>{t.hero.scrollHint}</span>
            </div>
          </div>

          {/* Real Project Browser Showcase Column */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#E8E5DE] bg-white shadow-[0_20px_48px_-28px_rgba(32,39,53,0.16)]">
              {/* Browser Chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E8E5DE] bg-[#FAF9F6] px-3.5 py-2.5 sm:px-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCD8CF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCD8CF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DCD8CF]" />
                </div>

                <div
                  dir="ltr"
                  className="hidden min-w-0 max-w-[220px] flex-1 items-center justify-center truncate rounded-md border border-[#E8E5DE] bg-white px-3 py-1 text-[11px] font-medium text-[#555B64] sm:flex"
                >
                  nook-kitchen.demo
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/demos/nook')}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#202735] transition-colors hover:text-[#555B64]"
                >
                  <span>{t.hero.exploreDemo}</span>
                  <CtaArrow className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              {/* Real Running Project Screenshot */}
              <button
                type="button"
                onClick={() => navigate('/demos/nook')}
                aria-label={`${t.hero.mockupLabel} — ${t.hero.exploreDemo}`}
                className="block w-full cursor-pointer text-start focus-visible:outline-offset-[-3px]"
              >
                <div className="aspect-[16/10.25] w-full overflow-hidden bg-[#FAF6EE]">
                  <SmartImage
                    src={desktopScreenshot}
                    srcSet={desktopSrcSet}
                    sizes="(max-width: 1023px) 92vw, 56vw"
                    width={1400}
                    height={897}
                    alt={t.hero.mockupTitle}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
