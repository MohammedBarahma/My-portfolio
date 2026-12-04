import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  const { t, isRtl } = useLanguage();
  const { navigate } = useRouter();
  const Icon = isRtl ? ArrowRight : ArrowLeft;

  useDocumentMeta(`${t.notFound.code} — ${t.notFound.title}`);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#202735]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-24 text-center">
        <div className="max-w-md rounded-2xl border border-[#E8E5DE] bg-white p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555B64]">
            {t.notFound.code}
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#202735] sm:text-4xl">
            {t.notFound.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#555B64]">
            {t.notFound.description}
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#202735] px-6 py-3 text-xs font-semibold text-[#F7F6F2] transition hover:bg-[#2F394D]"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{t.notFound.backHome}</span>
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
