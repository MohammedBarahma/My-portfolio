import { Mail, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  isEmailConfigured,
  isWhatsAppConfigured,
  siteConfig,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { LanguageToggle } from './LanguageToggle';

export function Footer() {
  const { language, t } = useLanguage();
  const { pathname, navigate } = useRouter();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { id: 'hero', label: t.nav.home },
    { id: 'concepts', label: t.nav.concepts },
    { id: 'about', label: t.nav.about },
    { id: 'process', label: t.nav.process },
    { id: 'services', label: t.nav.services },
    { id: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id: string) => {
    if (pathname !== '/') {
      navigate('/', id === 'hero' ? undefined : { scrollToId: id });
      return;
    }
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const whatsappUrl = buildWhatsAppUrl(
    language === 'ar'
      ? 'مرحبًا، أود مناقشة مشروع موقع إلكتروني جديد.'
      : 'Hello, I would like to discuss a new website project.'
  );

  return (
    <footer className="border-t border-[#E8E5DE] bg-[#F1EFE9] text-[#202735]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('hero');
              }}
              className="group inline-flex items-center gap-2.5 focus-visible:rounded-md"
            >
              <span
                dir="ltr"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E5DE] bg-white text-xs font-semibold tracking-[0.12em] text-[#202735] transition-colors group-hover:border-[#202735]/35"
              >
                {siteConfig.monogram}
              </span>
              <span
                dir="ltr"
                className="text-[15px] font-semibold tracking-[-0.015em] text-[#202735]"
              >
                {siteConfig.brandName[language]}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#555B64]">
              {t.footer.intro}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-medium text-[#555B64]">
                {t.footer.languageLabel}:
              </span>
              <LanguageToggle />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#555B64]">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-[#202735] transition hover:text-[#555B64]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#555B64]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#555B64]">
              {t.services.items.slice(0, 4).map((service) => (
                <li key={service.number}>{service.title}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#555B64]">
              {t.footer.connectTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-[#202735] transition hover:text-[#555B64]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#555B64]" aria-hidden="true" />
                <span dir="ltr" className="truncate">
                  {isEmailConfigured() ? siteConfig.email : t.contact.emailLabel}
                </span>
              </a>

              {isWhatsAppConfigured() && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#202735] transition hover:text-[#555B64]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#555B64]" aria-hidden="true" />
                  <span>{t.contact.whatsappLabel}</span>
                </a>
              ) : (
                <p className="text-xs text-[#555B64]">{t.contact.whatsappLabel}</p>
              )}

              {siteConfig.socialLinks.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#202735] underline-offset-4 hover:underline"
                      >
                        {language === 'ar' ? social.labelAr : social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E8E5DE] pt-6 text-xs text-[#555B64] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brandName[language]}. {t.footer.rights}
          </p>
          <p>{siteConfig.location[language]}</p>
        </div>
      </div>
    </footer>
  );
}
