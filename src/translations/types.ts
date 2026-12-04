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
  demos: {
    nook: {
      brand: string;
      tagline: string;
      conceptNote: string;
      nav: {
        story: string;
        menu: string;
        reserve: string;
        visit: string;
      };
      hero: {
        eyebrow: string;
        title: string;
        subtitle: string;
        reserveBtn: string;
        menuBtn: string;
      };
      story: {
        eyebrow: string;
        title: string;
        body: string;
        highlights: Array<{ label: string; value: string }>;
      };
      menu: {
        eyebrow: string;
        title: string;
        samplePriceNote: string;
        categories: {
          all: string;
          morning: string;
          mains: string;
          pastries: string;
          drinks: string;
        };
        filters: {
          all: string;
          vegetarian: string;
          chefPick: string;
        };
        featuredTitle: string;
        vegetarianTag: string;
        chefPickTag: string;
        emptyMessage: string;
      };
      visit: {
        eyebrow: string;
        title: string;
        hoursTitle: string;
        hours: Array<{ days: string; time: string }>;
        locationTitle: string;
        address: string;
        whatsappBtn: string;
        whatsappUnconfigured: string;
      };
      reservation: {
        eyebrow: string;
        title: string;
        subtitle: string;
        guestsLabel: string;
        dateLabel: string;
        timeLabel: string;
        nameLabel: string;
        namePlaceholder: string;
        contactLabel: string;
        contactPlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        submit: string;
        confirmedTitle: string;
        confirmedBody: string;
        newBooking: string;
        errors: {
          nameRequired: string;
          contactRequired: string;
          dateRequired: string;
        };
      };
    };
    volt: {
      brand: string;
      tagline: string;
      conceptNote: string;
      nav: {
        catalog: string;
        featured: string;
        cart: string;
      };
      hero: {
        eyebrow: string;
        title: string;
        subtitle: string;
        cta: string;
        badge: string;
      };
      catalog: {
        searchPlaceholder: string;
        categoryAll: string;
        categories: {
          kitchen: string;
          climate: string;
          audio: string;
          care: string;
        };
        sortLabel: string;
        sortOptions: {
          featured: string;
          priceAsc: string;
          priceDesc: string;
        };
        samplePriceNote: string;
        viewDetails: string;
        addToCart: string;
        added: string;
        inquireWhatsapp: string;
        whatsappNotConfigured: string;
        noResults: string;
        resetFilters: string;
        specsTitle: string;
        closeModal: string;
      };
      cart: {
        title: string;
        empty: string;
        subtotal: string;
        itemsCount: string;
        remove: string;
        clear: string;
        checkoutDemo: string;
        demoNoticeTitle: string;
        demoNoticeBody: string;
        close: string;
      };
    };
    haven: {
      brand: string;
      tagline: string;
      conceptNote: string;
      nav: {
        residences: string;
        advisory: string;
        inquire: string;
      };
      hero: {
        eyebrow: string;
        title: string;
        subtitle: string;
        cta: string;
      };
      listings: {
        eyebrow: string;
        title: string;
        sampleNote: string;
        searchPlaceholder: string;
        typeAll: string;
        types: {
          villa: string;
          penthouse: string;
          townhouse: string;
          coastal: string;
        };
        bedroomsAny: string;
        bedroomsPlus: string;
        areaUnit: string;
        bedsLabel: string;
        bathsLabel: string;
        viewProperty: string;
        empty: string;
        reset: string;
      };
      modal: {
        specsTitle: string;
        highlightsTitle: string;
        inquireTitle: string;
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        messageLabel: string;
        messagePlaceholder: string;
        submit: string;
        successTitle: string;
        successBody: string;
        close: string;
        errors: {
          nameRequired: string;
          emailInvalid: string;
        };
      };
      advisory: {
        eyebrow: string;
        title: string;
        body: string;
        pillars: Array<{ title: string; detail: string }>;
        contactCta: string;
      };
    };
  };
}
