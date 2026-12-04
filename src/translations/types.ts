export type Language = 'en' | 'ar';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    concepts: string;
    process: string;
    about: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    mockupLabel: string;
    mockupTitle: string;
    exploreDemo: string;
    scrollHint: string;
  };
  concepts: {
    eyebrow: string;
    title: string;
    description: string;
    viewDemo: string;
    items: {
      nook: {
        name: string;
        industry: string;
        description: string;
        tags: string[];
      };
      volt: {
        name: string;
        industry: string;
        description: string;
        tags: string[];
      };
      haven: {
        name: string;
        industry: string;
        description: string;
        tags: string[];
      };
      roofcraft: {
        name: string;
        industry: string;
        description: string;
        tags: string[];
      };
      fixora: {
        name: string;
        industry: string;
        description: string;
        tags: string[];
      };
    };
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    standardNote: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  value: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
      checks?: string[];
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: string[];
    studioCardLabel: string;
    studioCardCaption: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    directTitle: string;
    directSubtitle: string;
    emailLabel: string;
    emailNotConfigured: string;
    whatsappLabel: string;
    whatsappConfiguredCta: string;
    whatsappNotConfigured: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      businessTypeLabel: string;
      businessTypePlaceholder: string;
      businessTypes: string[];
      budgetLabel: string;
      budgetPlaceholder: string;
      budgetRanges: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        businessTypeRequired: string;
        messageRequired: string;
        messageTooShort: string;
      };
      success: {
        title: string;
        bodyConfigured: string;
        bodyFallback: string;
        openMailApp: string;
        sendWhatsapp: string;
        copySummary: string;
        copied: string;
        reset: string;
      };
    };
  };
  footer: {
    intro: string;
    navigationTitle: string;
    servicesTitle: string;
    connectTitle: string;
    rights: string;
    languageLabel: string;
    noFakeSocialNote: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
  demoBar: {
    conceptNotice: string;
    backToPortfolio: string;
    switchDemo: string;
  };
}
