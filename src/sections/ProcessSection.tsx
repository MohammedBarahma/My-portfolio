import { Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export function ProcessSection() {
  const { isRtl, t } = useLanguage();

  return (
    <section
      id="process"
      className="scroll-mt-16 border-t border-[#E8E5DE] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p
              className={`text-xs font-semibold text-[#555B64] ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
              }`}
            >
              {t.process.eyebrow}
            </p>
            <h2
              className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                isRtl
                  ? 'leading-[1.32] tracking-normal'
                  : 'leading-[1.18] tracking-[-0.02em]'
              }`}
            >
              {t.process.title}
            </h2>
            <p
              className={`mt-4 text-[15px] text-[#555B64] sm:text-base ${
                isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {t.process.description}
            </p>
          </div>
        </Reveal>

        {/* Desktop horizontal timeline + Mobile vertical timeline */}
        <div className="relative mt-14">
          {/* Horizontal track on large screens */}
          <div
            aria-hidden="true"
            className="absolute start-0 end-0 top-6 hidden h-px bg-[#E8E5DE] lg:block"
          />

          <div className="relative space-y-8 border-s border-[#E8E5DE] ps-6 lg:grid lg:grid-cols-4 lg:gap-8 lg:space-y-0 lg:border-s-0 lg:ps-0">
            {t.process.steps.map((step, index) => (
              <Reveal key={step.number} delayMs={index * 60}>
                <div className="relative">
                  {/* Mobile timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -start-[31px] top-1 flex h-3 w-3 rounded-full border-2 border-[#202735] bg-[#F7F6F2] lg:hidden"
                  />

                  {/* Step number badge */}
                  <div
                    dir="ltr"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E5DE] bg-white text-xs font-semibold tracking-wider text-[#202735]"
                  >
                    {step.number}
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#202735]">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm text-[#555B64] sm:text-[15px] ${
                      isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                    }`}
                  >
                    {step.description}
                  </p>

                  {step.checks && step.checks.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-[#E8E5DE] pt-3.5">
                      {step.checks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#202735] sm:text-[13px]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#202735]"
                            aria-hidden="true"
                          />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
