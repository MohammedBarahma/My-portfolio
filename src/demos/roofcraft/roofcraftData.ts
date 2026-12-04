export type RoofcraftGalleryCategory = 'residential' | 'commercial' | 'restoration';

export interface RoofcraftServiceItem {
  id: string;
  en: {
    title: string;
    summary: string;
    scope: string;
  };
  ar: {
    title: string;
    summary: string;
    scope: string;
  };
}

export interface RoofcraftProjectItem {
  id: string;
  category: RoofcraftGalleryCategory;
  image: string;
  en: {
    title: string;
    system: string;
    summary: string;
    highlights: string[];
  };
  ar: {
    title: string;
    system: string;
    summary: string;
    highlights: string[];
  };
}

export const roofcraftServices: RoofcraftServiceItem[] = [
  {
    id: 'residential-roofing',
    en: {
      title: 'Residential Roofing',
      summary: 'New roof systems engineered for pitched homes, villas, and architectural extensions.',
      scope: 'Clay tile, architectural shingle, and slate assemblies',
    },
    ar: {
      title: 'تسقيف المنازل والفلل',
      summary: 'أنظمة أسقف متكاملة للمنازل والفلل المائلة، مصممة لمقاومة الشمس والأمطار لسنوات طويلة.',
      scope: 'ألواح قرميد، شينغل معماري، وألواح حجرية',
    },
  },
  {
    id: 'commercial-roofing',
    en: {
      title: 'Commercial Roofing',
      summary: 'Durable low-slope and pitched roofing solutions built for offices, warehouses, and retail buildings.',
      scope: 'Membrane systems, drainage grading, and parapet flashing',
    },
    ar: {
      title: 'أسقف المباني التجارية',
      summary: 'حلول تسقيف عملية للمباني الإدارية والمستودعات والمشاريع التجارية عالية الاستخدام.',
      scope: 'أغشية عازلة، ميول تصريف المياه، وتشطيب الحواف',
    },
  },
  {
    id: 'roof-repair',
    en: {
      title: 'Roof Repair',
      summary: 'Targeted repair of leaks, lifted tiles, damaged flashing, and storm-worn sections.',
      scope: 'Leak tracing, valley sealing, and shingle matching',
    },
    ar: {
      title: 'إصلاح تسربات وأعطال الأسقف',
      summary: 'معالجة دقيقة لتسربات المياه، الألواح المتضررة، وفواصل التمدد ومحيط المداخن والمناور.',
      scope: 'تحديد مصدر التسرب ومعالجة الفواصل واستبدال الأجزاء التالفة',
    },
  },
  {
    id: 'roof-replacement',
    en: {
      title: 'Full Roof Replacement',
      summary: 'Complete tear-off, deck inspection, breathable underlayment, and precision re-roofing.',
      scope: 'Structural sheathing check + ventilated ridge system',
    },
    ar: {
      title: 'استبدال السقف بالكامل',
      summary: 'إزالة الطبقات المتهالكة، فحص القاعدة الإنشائية، وتركيب طبقات عزل وتغطية جديدة بالكامل.',
      scope: 'فحص البنية السطحية وتجديد طبقات العزل والتهوية',
    },
  },
  {
    id: 'roof-inspection',
    en: {
      title: 'Roof Inspection',
      summary: 'Thorough condition assessments prior to seasonal weather, renovation, or property handover.',
      scope: 'Surface, flashing, gutter, and ventilation checklist',
    },
    ar: {
      title: 'فحص وتقييم حالة السقف',
      summary: 'معاينة فنية دقيقة قبل المواسم الممطرة أو قبل أعمال الترميم واستلام العقارات.',
      scope: 'تقرير حالة السطح، الفواصل، المزاريب، والتهوية',
    },
  },
  {
    id: 'waterproofing-exterior',
    en: {
      title: 'Waterproofing & Exterior Maintenance',
      summary: 'Protective waterproofing membranes, gutter alignment, fascia care, and exterior cladding upkeep.',
      scope: 'Seamless moisture barrier and rainwater runoff control',
    },
    ar: {
      title: 'العزل المائي وصيانة الواجهات',
      summary: 'تطبيق طبقات العزل المائي والحراري، وصيانة المزاريب وتصريف الأمطار وحواف الواجهات الخارجية.',
      scope: 'حماية متكاملة من الرطوبة وتصريف منظم لمياه الأمطار',
    },
  },
];

export const roofcraftProjects: RoofcraftProjectItem[] = [
  {
    id: 'terracotta-villa',
    category: 'residential',
    image: '/images/roofcraft-hero.webp',
    en: {
      title: 'Terracotta Ridge & Gutter Assembly',
      system: 'Interlocking Clay Tile · Continuous Gutter Line',
      summary:
        'Full residential roof installation combining sunlit terracotta tile profiles with perimeter aluminum rain drainage and clean soffit ventilation.',
      highlights: [
        'Breathable waterproof underlayment beneath every tile course',
        'Concealed eaves ventilation and aligned downspout routing',
        'Crisp fascia and porch overhang waterproofing',
      ],
    },
    ar: {
      title: 'تركيب سقف قرميد ومزاريب متكاملة',
      system: 'قرميد فخاري متداخل · شبكة تصريف ألمنيوم',
      summary:
        'تنفيذ سقف سكني متكامل يجمع بين القرميد المقاوم للحرارة وشبكة مزاريب محيطة بتشطيب نظيف لحواف الواجهة.',
      highlights: [
        'طبقة عازل رطوبة قابلة للتنفس أسفل صفوف القرميد',
        'تهوية مخفية أسفل الإفريز وتوجيه دقيق لأنابيب التصريف',
        'إحكام العزل عند التقاء السقف بالواجهات والشرفات',
      ],
    },
  },
  {
    id: 'heritage-slate',
    category: 'restoration',
    image: '/images/roofcraft-slate.webp',
    en: {
      title: 'Natural Slate & Stonework Flashing',
      system: 'Natural Slate · Dormer & Eaves Restoration',
      summary:
        'Precision slate replacement and lead-free perimeter flashing tailored to masonry walls, dormer windows, and steep roof pitches.',
      highlights: [
        'Individually graded slate courses for uniform rain shedding',
        'Rebuilt gutter brackets and mortar-sealed wall junctions',
        'Dormer cheek and valley waterproofing reinforcement',
      ],
    },
    ar: {
      title: 'ترميم سقف حجري وتجديد الفواصل',
      system: 'ألواح إردواز طبيعية · عزل النوافذ السقفية',
      summary:
        'ترميم وتجديد ألواح السقف الحجرية مع إعادة إحكام الفواصل الملامسة للجدران الحجرية والنوافذ العلوية.',
      highlights: [
        'تركيب متدرج للألواح يضمن انسياب مياه الأمطار دون تجمع',
        'تثبيت مزاريب جديدة ومعالجة فواصل التمدد الجدارية',
        'تعزيز العزل المائي في الزوايا والمنحدرات الحادة',
      ],
    },
  },
  {
    id: 'steep-pitch-crew',
    category: 'restoration',
    image: '/images/roofcraft-repair.webp',
    en: {
      title: 'Multi-Slope Shingle & Chimney Re-Flashing',
      system: 'Architectural Shingles · Chimney Step Flashing',
      summary:
        'Scaffolded multi-gable roof replacement addressing weathered shingle valleys and vulnerable brick chimney intersections.',
      highlights: [
        'Full valley metal lining and stepped chimney counter-flashing',
        'Replaced aged decking boards prior to underlayment',
        'Balanced ridge and soffit airflow',
      ],
    },
    ar: {
      title: 'تجديد سقف متعدد الميول وعزل المدخنة',
      system: 'شينغل معماري · معالجة فواصل المداخن',
      summary:
        'عملية استبدال منظمة لسقف متعدد الميول مع معالجة نقاط التقاء الأسطح والمدخنة الحجرية باستخدام السقالات الآمنة.',
      highlights: [
        'تبطين معدني للمجاري المائية وفواصل متدرجة حول المدخنة',
        'استبدال الألواح الخشبية المتضررة قبل تركيب العازل',
        'توزيع متوازن للتهوية على طول قمة السقف',
      ],
    },
  },
  {
    id: 'commercial-underlayment',
    category: 'commercial',
    image: '/images/roofcraft-commercial.webp',
    en: {
      title: 'Multi-Unit Synthetic Underlayment & Decking',
      system: 'Synthetic Barrier · Commercial Crew Staging',
      summary:
        'Staged multi-unit roof replacement utilizing tear-resistant synthetic membrane underlayment and perimeter drip-edge protection.',
      highlights: [
        'High-traction synthetic waterproof deck barrier',
        'Coordinated crew safety staging and material flow',
        'Clean drip-edge and gutter apron alignment',
      ],
    },
    ar: {
      title: 'تأسيس عازل تركيبي لمشروع متعدد الوحدات',
      system: 'غشاء عزل تركيبي · تنفيذ مرحلي منظم',
      summary:
        'مشروع استبدال أسقف على مراحل باستخدام أغشية عزل تركيبية مقاومة للتمزق وحماية معدنية لحواف الإفريز.',
      highlights: [
        'طبقة عزل مائي عالية المتانة فوق كامل السطح',
        'تنظيم مراحل العمل وسلامة التنفيذ في الموقع',
        'محاذاة دقيقة لحواف التصريف والمزاريب',
      ],
    },
  },
  {
    id: 'shingle-staging',
    category: 'residential',
    image: '/images/roofcraft-shingles.webp',
    en: {
      title: 'Architectural Shingle Replacement & Gutter Prep',
      system: 'Laminated Architectural Shingles · Eaves Trim',
      summary:
        'Clean residential re-roofing with dual-layer laminated shingles, ridge cap staging, and refreshed aluminum eaves.',
      highlights: [
        'Dual-layer wind-rated architectural shingle courses',
        'Clean starter strip and aluminum gutter protection',
        'Consistent ridge cap finish across roof planes',
      ],
    },
    ar: {
      title: 'استبدال أسقف سكنية وتجهيز المزاريب',
      system: 'ألواح شينغل مزدوجة الطبقات · تشطيب الحواف',
      summary:
        'تجديد سقف سكني بألواح شينغل مزدوجة الطبقات مقاومة للرياح مع تجهيز حواف الألمنيوم والمزاريب.',
      highlights: [
        'ألواح متعددة الطبقات بثبات عالٍ أمام الرياح والأمطار',
        'تركيب شرائح البداية وحماية حواف التصريف',
        'تشطيب متناسق لقمة السقف والواجهات الجانبية',
      ],
    },
  },
];

export const roofcraftCopy = {
  en: {
    brand: 'ROOFCRAFT',
    tagline: 'Roofing & Exterior Protection',
    nav: {
      services: 'Services',
      why: 'Why Roofcraft',
      projects: 'Projects',
      process: 'Process',
      faq: 'FAQ',
      cta: 'Request a Quote',
    },
    hero: {
      eyebrow: 'Residential & Commercial Roofing',
      title: 'Protection Starts at the Top.',
      subtitle:
        'Professional roofing and exterior solutions designed to protect your property and provide lasting peace of mind.',
      primaryCta: 'Request a Roof Quote',
      secondaryCta: 'Explore Services',
      pillars: [
        'Inspection-first assessments',
        'Residential & commercial systems',
        'Clean exterior waterproofing',
      ],
    },
    servicesSection: {
      eyebrow: 'Core Capabilities',
      title: 'Complete Roofing & Exterior Services',
      subtitle:
        'Every roof system is specified around local weather exposure, drainage geometry, and long-term structural protection.',
      selectAction: 'Request Quote for This Service',
    },
    whySection: {
      eyebrow: 'Built on Discipline',
      title: 'Why Property Owners Choose ROOFCRAFT',
      subtitle:
        'We focus on clear scope documentation, durable materials, and clean execution around your home or commercial building.',
      items: [
        {
          title: 'Thorough Surface & Moisture Inspection',
          detail:
            'We evaluate underlayment, flashing junctions, and drainage paths before recommending repair versus full replacement.',
        },
        {
          title: 'Weather-Matched Materials',
          detail:
            'From terracotta and natural slate to architectural shingles and membranes, materials are selected for heat and rain resilience.',
        },
        {
          title: 'Clean, Respectful Job Sites',
          detail:
            'Scheduled material staging, protected landscaping, and systematic daily cleanup keep disruptions to a minimum.',
        },
        {
          title: 'Transparent Scope & Line Items',
          detail:
            'Clear written estimates outline materials, flashing work, and exterior trim details before any installation starts.',
        },
      ],
    },
    gallerySection: {
      eyebrow: 'Completed Scope Examples',
      title: 'Roofing & Exterior Project Gallery',
      subtitle: 'Filter by project type or open any installation to inspect system details.',
      filters: {
        all: 'All Projects',
        residential: 'Residential',
        commercial: 'Commercial',
        restoration: 'Slate & Repair',
      },
      viewDetails: 'Inspect Project',
      closeModal: 'Close project details',
    },
    processSection: {
      eyebrow: 'How We Work',
      title: 'A Disciplined Four-Step Roofing Process',
      steps: [
        {
          num: '01',
          title: 'On-Site Roof Inspection',
          detail:
            'Inspect shingles or tiles, flashing seams, vents, gutters, and underlying decking condition.',
        },
        {
          num: '02',
          title: 'Written Scope & Quote',
          detail:
            'Receive a clear breakdown of recommended materials, waterproofing layers, and scheduled phases.',
        },
        {
          num: '03',
          title: 'Protected Installation',
          detail:
            'Site protection, careful removal if needed, synthetic barrier installation, and precision roofing work.',
        },
        {
          num: '04',
          title: 'Final Walkthrough',
          detail:
            'Joint visual check of ridge lines, flashing joints, gutter flow, and thorough site cleanup.',
        },
      ],
    },
    areasSection: {
      eyebrow: 'Service Coverage',
      title: 'Residential Neighborhoods & Commercial Districts',
      body: 'Serving standalone homes, multi-unit residential complexes, retail storefronts, and light-industrial roofs across urban and suburban service zones.',
      zones: [
        'Single-Family Homes & Villas',
        'Multi-Unit Townhouses',
        'Commercial & Office Roofs',
        'Warehouses & Low-Slope Decks',
      ],
    },
    quoteForm: {
      eyebrow: 'Free Estimate Inquiry',
      title: 'Request a Roofing Quote',
      subtitle:
        'Select your service type and share a few details about your roof or exterior project.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      contactLabel: 'Email or Phone',
      contactPlaceholder: 'you@example.com',
      propertyTypeLabel: 'Property Type',
      propertyTypes: ['Residential Home', 'Villa / Multi-Slope', 'Commercial Building'],
      serviceLabel: 'Service Needed',
      areaLabel: 'City / Neighborhood',
      areaPlaceholder: 'e.g., North District',
      notesLabel: 'Roof Condition or Notes (Optional)',
      notesPlaceholder: 'Describe any leaks, roof age, material preference, or exterior work needed.',
      submit: 'Submit Quote Request',
      confirmedTitle: 'Quote Request Prepared (Interactive Preview)',
      confirmedBody:
        'This interactive demo validates and summarizes your roofing quote request locally. No external inquiry was dispatched.',
      newRequest: 'Prepare Another Quote',
      errors: {
        nameRequired: 'Please enter your name.',
        contactRequired: 'Please enter an email address or phone number.',
        areaRequired: 'Please enter your neighborhood or service area.',
      },
    },
    faqSection: {
      eyebrow: 'Common Questions',
      title: 'Roofing & Exterior FAQ',
      items: [
        {
          q: 'How do I know if my roof needs a repair or a full replacement?',
          a: 'Isolated missing shingles or localized flashing leaks can often be repaired cleanly. Widespread granule loss, curling, repeated moisture intrusion, or aged underlayment typically points toward full replacement.',
        },
        {
          q: 'Do you inspect gutters and exterior flashing during a roof assessment?',
          a: 'Yes. Most roof leaks begin around flashing seams, skylights, vents, or backed-up gutters, so every inspection reviews both the primary roof surface and perimeter drainage.',
        },
        {
          q: 'How long does a typical residential roof installation take?',
          a: 'Duration depends on roof pitch, square footage, weather conditions, and whether full tear-off or decking repair is required. Exact timelines are confirmed alongside your written scope.',
        },
        {
          q: 'Can you work on commercial flat or low-slope roofs?',
          a: 'Yes. We provide membrane waterproofing, parapet flashing, and drainage upgrades tailored to commercial and mixed-use buildings.',
        },
      ],
    },
    footer: {
      note: 'ROOFCRAFT interactive showcase — designed to demonstrate a contractor & exterior services website experience.',
      backToTop: 'Back to Top',
      requestQuote: 'Request a Quote',
    },
  },
  ar: {
    brand: 'ROOFCRAFT',
    tagline: 'حلول الأسقف والعزل والواجهات الخارجية',
    nav: {
      services: 'الخدمات',
      why: 'لماذا نحن',
      projects: 'معرض الأعمال',
      process: 'خطوات التنفيذ',
      faq: 'الأسئلة الشائعة',
      cta: 'اطلب عرض سعر',
    },
    hero: {
      eyebrow: 'خدمات الأسقف السكنية والتجارية',
      title: 'الحماية الحقيقية تبدأ من السقف.',
      subtitle:
        'حلول احترافية للأسقف والواجهات الخارجية مصممة لحماية عقارك ومنحك راحة بال تدوم طويلًا.',
      primaryCta: 'اطلب عرض سعر للسقف',
      secondaryCta: 'استعرض الخدمات',
      pillars: [
        'فحص فني دقيق قبل التنفيذ',
        'أنظمة للمنازل والمباني التجارية',
        'عزل مائي متكامل للأسطح والحواف',
      ],
    },
    servicesSection: {
      eyebrow: 'الخدمات المتخصصة',
      title: 'خدمات متكاملة للأسقف والواجهات الخارجية',
      subtitle:
        'نختار كل نظام تسقيف وعزل بما يتناسب مع طبيعة المناخ، ميول التصريف، ومتطلبات الحماية الإنشائية طويلة الأمد.',
      selectAction: 'اطلب عرض سعر لهذه الخدمة',
    },
    whySection: {
      eyebrow: 'جودة التنفيذ',
      title: 'لماذا يختار أصحاب العقارات ROOFCRAFT؟',
      subtitle:
        'نلتزم بتوصيف واضح لنطاق العمل، خامات موثوقة، وتنفيذ منظم يحترم محيط منزلك أو منشأتك.',
      items: [
        {
          title: 'معاينة شاملة للسطح ومصادر الرطوبة',
          detail:
            'نفحص طبقات العزل، فواصل التمدد، ومجاري التصريف قبل التوصية بالإصلاح الجزئي أو الاستبدال الكامل.',
        },
        {
          title: 'خامات ملائمة للظروف المناخية',
          detail:
            'من القرميد والألواح الحجرية إلى الشينغل وأغشية العزل، نعتمد أنظمة تقاوم الحرارة والأمطار بفاعلية.',
        },
        {
          title: 'تنظيم الموقع ونظافة العمل',
          detail:
            'جدولة واضحة لتوريد المواد، حماية الواجهات والحدائق المحيطة، وتنظيف يومي منظم لموقع العمل.',
        },
        {
          title: 'تسعير ونطاق عمل واضح',
          detail:
            'عرض فني ومالي مفصل يوضح المواد المستخدمة وأعمال العزل والحواف الخارجية قبل بدء التنفيذ.',
        },
      ],
    },
    gallerySection: {
      eyebrow: 'أمثلة من المشاريع',
      title: 'معرض مشاريع الأسقف والواجهات',
      subtitle: 'صفّ المشاريع حسب النوع أو افتح أي مشروع للاطلاع على تفاصيل النظام المستخدم.',
      filters: {
        all: 'جميع المشاريع',
        residential: 'سكني',
        commercial: 'تجاري',
        restoration: 'ترميم وإصلاح',
      },
      viewDetails: 'تفاصيل المشروع',
      closeModal: 'إغلاق تفاصيل المشروع',
    },
    processSection: {
      eyebrow: 'منهجية التنفيذ',
      title: 'أربع خطوات واضحة من الفحص حتى التسليم',
      steps: [
        {
          num: '01',
          title: 'الفحص الميداني للسقف',
          detail:
            'فحص الألواح، الفواصل حول المناور والمداخن، المزاريب، وسلامة القاعدة السطحية.',
        },
        {
          num: '02',
          title: 'خطة العمل وعرض السعر',
          detail:
            'تقديم توصيف واضح للمواد المقترحة وطبقات العزل والجدول الزمني المقدر للتنفيذ.',
        },
        {
          num: '03',
          title: 'التنفيذ والعزل الدقيق',
          detail:
            'تأمين محيط العقار، إزالة الطبقات التالفة عند الحاجة، وتركيب العوازل والتغطية النهائية.',
        },
        {
          num: '04',
          title: 'الفحص النهائي والتسليم',
          detail:
            'مراجعة ميدانية لخطوط الالتقاء والمزاريب وتجربة التصريف مع تسليم الموقع نظيفًا بالكامل.',
        },
      ],
    },
    areasSection: {
      eyebrow: 'نطاق الخدمة',
      title: 'تغطية للمنازل السكنية والمباني التجارية',
      body: 'خدمات مخصصة للفلل والمنازل المستقلة، المجمعات السكنية، المباني الإدارية والتجارية، والأسطح قليلة الانحدار.',
      zones: [
        'الفلل والمنازل المستقلة',
        'مجمعات التاون هاوس',
        'المباني التجارية والإدارية',
        'المستودعات والأسطح المستوية',
      ],
    },
    quoteForm: {
      eyebrow: 'طلب معاينة وعرض سعر',
      title: 'اطلب عرض سعر لمشروع السقف',
      subtitle: 'اختر الخدمة المطلوبة وشاركنا نبذة مختصرة عن حالة السقف وموقع العقار.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اسمك الكريم',
      contactLabel: 'البريد الإلكتروني أو الهاتف',
      contactPlaceholder: 'you@example.com',
      propertyTypeLabel: 'نوع العقار',
      propertyTypes: ['منزل سكني', 'فيلا / سقف مائل', 'مبنى تجاري'],
      serviceLabel: 'الخدمة المطلوبة',
      areaLabel: 'المدينة / الحي',
      areaPlaceholder: 'مثال: الحي الشمالي',
      notesLabel: 'حالة السقف أو ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'اذكر أي تسربات حالية، عمر السقف، أو المواد التي تفضلها.',
      submit: 'إرسال طلب عرض السعر',
      confirmedTitle: 'تم تجهيز طلب عرض السعر (معاينة تفاعلية)',
      confirmedBody:
        'يوضح هذا النموذج التفاعلي تجربة التحقق وتلخيص طلبات عروض الأسعار في واجهة المستخدم. لم يتم إرسال طلب فعلي عبر خادم خارجي.',
      newRequest: 'إعداد طلب عرض سعر جديد',
      errors: {
        nameRequired: 'يرجى إدخال الاسم.',
        contactRequired: 'يرجى إدخال البريد الإلكتروني أو رقم التواصل.',
        areaRequired: 'يرجى تحديد المدينة أو الحي.',
      },
    },
    faqSection: {
      eyebrow: 'أسئلة متكررة',
      title: 'الأسئلة الشائعة حول الأسقف والعزل',
      items: [
        {
          q: 'كيف أعرف إن كان السقف يحتاج إلى إصلاح جزئي أم استبدال كامل؟',
          a: 'الأضرار الموضعية في بعض الألواح أو تسربات الفواصل غالبًا ما تُعالج بإصلاح محدد. أما تآكل السطح العام أو تكرار تسرب الرطوبة فيستدعي تقييم الاستبدال الكامل.',
        },
        {
          q: 'هل يشمل الفحص فحص المزاريب وفواصل الحواف؟',
          a: 'نعم، معظم التسربات تبدأ من الفواصل أو نقاط تصريف الأمطار، لذا يشمل الفحص كامل السطح والحواف والمزاريب.',
        },
        {
          q: 'كم يستغرق تنفيذ سقف منزل سكني؟',
          a: 'تعتمد المدة على مساحة السقف ودرجة ميله وحالة القاعدة السطحية، ويُحدد الجدول الزمني بوضوح ضمن عرض السعر المكتوب.',
        },
        {
          q: 'هل تقدمون حلولًا للأسطح التجارية المستوية؟',
          a: 'نعم، نوفر أنظمة عزل مائي بالأغشية المتخصصة ومعالجة الحواف وتصريف المياه للأسطح التجارية والمستودعات.',
        },
      ],
    },
    footer: {
      note: 'معاينة تفاعلية لمشروع ROOFCRAFT — مصمم لاستعراض تجربة موقع إلكتروني لشركات الأسقف والمقاولات الخارجية.',
      backToTop: 'العودة للأعلى',
      requestQuote: 'اطلب عرض سعر',
    },
  },
};
