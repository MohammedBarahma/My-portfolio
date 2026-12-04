import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

export function ConceptsSection() {
  const { isRtl, t } = useLanguage();
  const { navigate } = useRouter();
  const CtaArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const projects = [
    {
      id: 'nook',
      number: '01',
      route: '/demos/nook',
      image: '/images/nook-hero.webp',
      accentBg: 'bg-[#F3EFE6]',
      spanClass: 'lg:col-span-2',
      data: t.concepts.items.nook,
    },
    {
      id: 'volt',
      number: '02',
      route: '/demos/volt-home',
      image: '/images/volt-hero.webp',
      accentBg: 'bg-[#EFF1F3]',
      spanClass: 'lg:col-span-2',
      data: t.concepts.items.volt,
    },
    {
      id: 'haven',
      number: '03',
      route: '/demos/haven',
      image: '/images/haven-hero.webp',
      accentBg: 'bg-[#F1EEE8]',
      spanClass: 'lg:col-span-2',
      data: t.concepts.items.haven,
    },
    {
      id: 'roofcraft',
      number: '04',
      route: '/demos/roofcraft',
      image: '/images/roofcraft-hero.webp',
      accentBg: 'bg-[#ECEEF0]',
      spanClass: 'lg:col-span-3',
      data: t.concepts.items.roofcraft,
    },
    {
      id: 'fixora',
      number: '05',
      route: '/demos/fixora',
      image: '/images/fixora-hero.webp',
      accentBg: 'bg-[#ECF2EF]',
      spanClass: 'lg:col-span-3',
      data: t.concepts.items.fixora,
    },
  ];

  return (
    <section
      id="concepts"
      className="scroll-mt-16 bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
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
                {t.concepts.eyebrow}
              </p>
              <h2
                className={`mt-3 font-semibold text-[#202735] text-[1.75rem] sm:text-[2.125rem] lg:text-[2.375rem] ${
                  isRtl
                    ? 'leading-[1.32] tracking-normal'
                    : 'leading-[1.18] tracking-[-0.02em]'
                }`}
              >
                {t.concepts.title}
              </h2>
            </div>
            <p
              className={`max-w-md text-[15px] text-[#555B64] sm:text-base ${
                isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {t.concepts.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#E8E5DE] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#202735]/35 hover:shadow-[0_18px_40px_-28px_rgba(32,39,53,0.22)] ${
                project.spanClass
              } ${index === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}
            >
              {/* Preview Frame */}
              <button
                type="button"
                onClick={() => navigate(project.route)}
                aria-label={`${project.data.name} — ${t.concepts.viewDemo}`}
                className={`block w-full border-b border-[#E8E5DE] p-3.5 pb-0 text-start sm:p-4 sm:pb-0 ${project.accentBg}`}
              >
                <div className="overflow-hidden rounded-t-lg border border-b-0 border-[#E8E5DE] bg-white">
                  <div className="flex items-center justify-between border-b border-[#E8E5DE] bg-[#FAF9F6] px-3 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#DCD8CF]" />
                      <span className="h-2 w-2 rounded-full bg-[#DCD8CF]" />
                      <span className="h-2 w-2 rounded-full bg-[#DCD8CF]" />
                    </div>
                    <span
                      dir="ltr"
                      className="text-[10px] font-medium tracking-wider text-[#555B64]"
                    >
                      {project.number} · {project.data.name}
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EFE9]">
                    <SmartImage
                      src={project.image}
                      alt={`${project.data.name} — ${project.data.industry}`}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </button>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold text-[#555B64] ${
                      isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
                    }`}
                  >
                    {project.data.industry}
                  </span>
                  <span
                    dir="ltr"
                    className="text-xs font-medium text-[#555B64]/70"
                  >
                    {project.number}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#202735] sm:text-2xl">
                  {project.data.name}
                </h3>

                <p
                  className={`mt-2.5 flex-1 text-sm text-[#555B64] sm:text-[15px] ${
                    isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                  }`}
                >
                  {project.data.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.data.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E8E5DE] bg-[#F7F6F2] px-3 py-1 text-[11px] font-medium text-[#202735]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#E8E5DE] pt-4">
                  <button
                    type="button"
                    onClick={() => navigate(project.route)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#202735] px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D]"
                  >
                    <span>{t.concepts.viewDemo}</span>
                    <CtaArrow className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
