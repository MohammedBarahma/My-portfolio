import {
  Building2,
  Gauge,
  LayoutTemplate,
  RefreshCw,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const SERVICE_ICONS = [
  Building2,
  LayoutTemplate,
  ShoppingBag,
  Utensils,
  RefreshCw,
  Gauge,
];

export function ServicesSection() {
  const { isRtl, t } = useLanguage();

  return (
    <section
      id="services"
      className="scroll-mt-16 border-y border-[#E8E5DE] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E8E5DE] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p
                className={`text-xs font-semibold text-[#555B64] ${
                  isRtl ? 'tracking-normal' : 'uppercase tracking-[0.14em]'
                }`}
              >
                {t.services.eyebrow}
              </p>
              <h2
                className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                  isRtl
                    ? 'leading-[1.32] tracking-normal'
                    : 'leading-[1.18] tracking-[-0.02em]'
                }`}
              >
                {t.services.title}
              </h2>
            </div>
            <p
              className={`max-w-md text-[15px] text-[#555B64] sm:text-base ${
                isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {t.services.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index] || Building2;
            return (
              <Reveal key={service.number} delayMs={index * 60}>
                <div className="group flex h-full flex-col rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] p-7 transition-all duration-300 hover:border-[#202735]/35 hover:bg-white hover:shadow-[0_16px_38px_-26px_rgba(32,39,53,0.16)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E5DE] bg-white text-[#202735] transition-colors group-hover:bg-[#202735] group-hover:text-[#F7F6F2]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span
                      dir="ltr"
                      className="text-xs font-semibold tracking-widest text-[#555B64]"
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-[#202735]">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm text-[#555B64] sm:text-[15px] ${
                      isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={120}>
          <p className="mt-8 rounded-xl border border-[#E8E5DE] bg-[#F7F6F2] px-5 py-4 text-sm leading-relaxed text-[#555B64]">
            {t.services.standardNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
