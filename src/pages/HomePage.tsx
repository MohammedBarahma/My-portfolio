import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AboutSection } from '../sections/AboutSection';
import { ConceptsSection } from '../sections/ConceptsSection';
import { ContactSection } from '../sections/ContactSection';
import { FaqSection } from '../sections/FaqSection';
import { HeroSection } from '../sections/HeroSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ValueSection } from '../sections/ValueSection';

export function HomePage() {
  const { t } = useLanguage();
  useDocumentMeta(t.meta.title, t.meta.description);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#202735]">
      <Navbar />
      <main>
        <HeroSection />
        <ConceptsSection />
        <ServicesSection />
        <ValueSection />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
