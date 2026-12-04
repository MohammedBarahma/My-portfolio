import { Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { language, isRtl, t } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-[#E8E5DE] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Genuine Portrait Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mx-auto max-w-md lg:max-w-none">
                {siteConfig.profilePhoto ? (
                  <figure className="rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] p-3 sm:p-3.5">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E8E5DE]/80 bg-white">
                      <SmartImage
                        src={siteConfig.profilePhoto}
                        fallbackSrc="/images/profile.jpg"
                        width={900}
                        height={1350}
                        alt={siteConfig.ownerName[language]}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[13px] text-[#555B64]">
                      <span className="font-semibold text-[#202735]">
                        {siteConfig.ownerName[language]}
                      </span>
                      <span>{siteConfig.location[language]}</span>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="flex aspect-[4/4.5] flex-col justify-between rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#555B64]">
                        {t.about.studioCardLabel}
                      </span>
                      <span dir="ltr" className="text-xs font-semibold text-[#202735]">
                        EN / AR
                      </span>
                    </div>

                    <div className="my-auto py-8 text-center">
                      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-xl border border-[#E8E5DE] bg-white text-xl font-semibold tracking-widest text-[#202735]">
                        {siteConfig.monogram}
                      </div>
                      <p className="mt-5 text-2xl font-semibold text-[#202735]">
                        {siteConfig.brandName[language]}
                      </p>
                      <p className="mt-1.5 text-sm text-[#555B64]">
                        {t.about.studioCardCaption}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E8E5DE] pt-4 text-xs text-[#555B64]">
                      <span>{siteConfig.location[language]}</span>
                      <span>{siteConfig.ownerName[language]}</span>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <p
                className={`text-xs font-semibold text-[#555B64] ${
                  isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
                }`}
              >
                {t.about.eyebrow}
              </p>

              <h2
                className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                  isRtl
                    ? 'leading-[1.32] tracking-normal'
                    : 'leading-[1.18] tracking-[-0.02em]'
                }`}
              >
                {t.about.title}
              </h2>

              <div
                className={`mt-6 max-w-2xl space-y-4 ${
                  isRtl ? 'leading-[1.85]' : 'leading-[1.75]'
                }`}
              >
                {t.about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'text-[17px] font-medium text-[#202735] sm:text-[18px]'
                        : 'text-base text-[#555B64] sm:text-[17px]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-9 border-t border-[#E8E5DE] pt-7">
                <h3
                  className={`text-xs font-semibold text-[#555B64] ${
                    isRtl ? 'tracking-normal' : 'uppercase tracking-[0.12em]'
                  }`}
                >
                  {t.about.principlesTitle}
                </h3>
                <ul className="mt-4 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {t.about.principles.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#202735]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E8E5DE] bg-[#F7F6F2] text-[#202735]">
                        <Check className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
