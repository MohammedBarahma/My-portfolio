import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { LanguageToggle } from './LanguageToggle';

export type DemoId = 'nook' | 'volt' | 'haven' | 'roofcraft' | 'fixora';

interface DemoTopBarProps {
  activeDemo: DemoId;
}

export function DemoTopBar({ activeDemo }: DemoTopBarProps) {
  const { t, isRtl } = useLanguage();
  const { navigate } = useRouter();
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const demos: Array<{ id: DemoId; label: string; path: string }> = [
    { id: 'nook', label: 'NOOK', path: '/demos/nook' },
    { id: 'volt', label: 'VOLT HOME', path: '/demos/volt-home' },
    { id: 'haven', label: 'HAVEN', path: '/demos/haven' },
    { id: 'roofcraft', label: 'ROOFCRAFT', path: '/demos/roofcraft' },
    { id: 'fixora', label: 'FIXORA', path: '/demos/fixora' },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#202735] text-[#F7F6F2]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/', { scrollToId: 'concepts' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white transition hover:bg-white/20"
          >
            <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.demoBar.backToPortfolio}</span>
          </button>

          <span className="hidden items-center gap-1.5 text-xs text-white/75 lg:inline-flex">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.demoBar.conceptNotice}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 md:flex">
            <span className="me-1 text-[11px] uppercase tracking-wider text-white/60">
              {t.demoBar.switchDemo}
            </span>
            {demos.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => navigate(demo.path)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide transition ${
                  activeDemo === demo.id
                    ? 'bg-[#F7F6F2] text-[#202735]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {demo.label}
              </button>
            ))}
          </div>

          <LanguageToggle variant="dark" />
        </div>
      </div>

      {/* Mobile demo switcher row */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-1.5 md:hidden">
        {demos.map((demo) => (
          <button
            key={demo.id}
            type="button"
            onClick={() => navigate(demo.path)}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide transition ${
              activeDemo === demo.id
                ? 'bg-[#F7F6F2] text-[#202735]'
                : 'text-white/75 hover:bg-white/10 hover:text-white'
            }`}
          >
            {demo.label}
          </button>
        ))}
      </div>
    </div>
  );
}
