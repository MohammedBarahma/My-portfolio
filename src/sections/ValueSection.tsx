import { Compass, Eye, MessageSquareHeart, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const VALUE_ICONS = [Eye, ShieldCheck, MessageSquareHeart, Compass];

export function ValueSection() {
  const { isRtl, t } = useLanguage();

  return (
    <section className="bg-[#F1EFE9] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p
                className={`text-xs font-semibold text-[#555B64] ${
                  isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
                }`}
              >
                {t.value.eyebrow}
              </p>
              <h2
                className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                  isRtl
                    ? 'leading-[1.32] tracking-normal'
                    : 'leading-[1.18] tracking-[-0.02em]'
                }`}
              >
                {t.value.title}
              </h2>
              <p
                className={`mt-5 max-w-md text-[15px] text-[#555B64] sm:text-base ${
                  isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
                }`}
              >
                {t.value.description}
              </p>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {t.value.items.map((item, idx) => {
              const Icon = VALUE_ICONS[idx] || Eye;
              return (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="flex h-full flex-col rounded-xl border border-[#E8E5DE] bg-white p-6 transition hover:border-[#202735]/30">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E5DE] bg-[#F7F6F2] text-[#202735]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-[#202735]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-[#555B64] ${
                        isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
