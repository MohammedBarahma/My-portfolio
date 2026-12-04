import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export function FaqSection() {
  const { isRtl, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p
              className={`text-xs font-semibold text-[#555B64] ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
              }`}
            >
              {t.faq.eyebrow}
            </p>
            <h2
              className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                isRtl
                  ? 'leading-[1.32] tracking-normal'
                  : 'leading-[1.18] tracking-[-0.02em]'
              }`}
            >
              {t.faq.title}
            </h2>
            <p
              className={`mx-auto mt-4 max-w-xl text-[15px] text-[#555B64] sm:text-base ${
                isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {t.faq.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <Reveal key={item.question} delayMs={idx * 35}>
                <div
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#202735]/35 bg-white shadow-[0_14px_34px_-28px_rgba(32,39,53,0.16)]'
                      : 'border-[#E8E5DE] bg-white/85 hover:border-[#202735]/25'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-start sm:px-6 sm:py-5"
                    >
                      <span className="text-[15px] font-semibold text-[#202735] sm:text-base">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E8E5DE] transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-45 bg-[#202735] text-[#F7F6F2]'
                            : 'bg-[#F7F6F2] text-[#202735]'
                        }`}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <p
                        className={`border-t border-[#E8E5DE]/80 px-5 pb-5 pt-4 text-sm text-[#555B64] sm:px-6 sm:text-[15px] ${
                          isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
