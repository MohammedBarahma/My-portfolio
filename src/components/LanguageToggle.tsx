import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'default' | 'compact' | 'dark';
}

export function LanguageToggle({ variant = 'default' }: LanguageToggleProps) {
  const { language, toggleLanguage, t } = useLanguage();

  const baseStyles =
    variant === 'dark'
      ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
      : 'border-[#E8E5DE] bg-white text-[#202735] hover:border-[#202735]/35 hover:bg-[#F1EFE9]';

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={
        language === 'en' ? 'Switch language to Arabic' : 'التبديل إلى اللغة الإنجليزية'
      }
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${baseStyles}`}
    >
      <Globe className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
      <span>{t.nav.switchLanguage}</span>
    </button>
  );
}
