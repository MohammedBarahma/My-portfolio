export type FixoraServiceGroup = 'systems' | 'climate' | 'finishing';

export interface FixoraService {
  id: string;
  group: FixoraServiceGroup;
  image: string;
  en: {
    title: string;
    categoryLabel: string;
    summary: string;
    tasks: string[];
  };
  ar: {
    title: string;
    categoryLabel: string;
    summary: string;
    tasks: string[];
  };
}

export const fixoraServices: FixoraService[] = [
  {
    id: 'plumbing',
    group: 'systems',
    image: '/images/fixora-plumbing.webp',
    en: {
      title: 'Plumbing & Fixture Care',
      categoryLabel: 'Water & Piping',
      summary: 'Clean diagnostics and repair for kitchen sinks, bathroom mixers, leaks, and drain lines.',
      tasks: ['Faucet & mixer replacement', 'Under-sink leak sealing', 'Drain clearing & pressure check'],
    },
    ar: {
      title: 'السباكة وصيانة الأدوات الصحية',
      categoryLabel: 'المياه والتمديدات',
      summary: 'فحص ومعالجة نظيفة لتسربات المياه، خلاطات المطابخ والحمامات، ومشاكل الصرف الصحي.',
      tasks: ['استبدال الخلاطات والمغاسل', 'إصلاح تسربات الأنابيب', 'تسليك الصرف وفحص الضغط'],
    },
  },
  {
    id: 'electrical',
    group: 'systems',
    image: '/images/fixora-electrical.webp',
    en: {
      title: 'Electrical Maintenance',
      categoryLabel: 'Power & Lighting',
      summary: 'Safe residential troubleshooting for outlets, breakers, switches, and interior lighting.',
      tasks: ['Switch & outlet installation', 'Breaker & load inspection', 'Pendant & recessed lighting'],
    },
    ar: {
      title: 'الصيانة الكهربائية المنزلية',
      categoryLabel: 'الكهرباء والإضاءة',
      summary: 'فحص وإصلاح آمن للأفياش، المفاتيح، القواطع الكهربائية، ووحدات الإضاءة الداخلية.',
      tasks: ['تركيب المفاتيح والأفياش', 'فحص القواطع والأحمال', 'تثبيت وحدات الإنارة'],
    },
  },
  {
    id: 'air-conditioning',
    group: 'climate',
    image: '/images/fixora-interior.webp',
    en: {
      title: 'Air Conditioning Service',
      categoryLabel: 'Cooling & Airflow',
      summary: 'Seasonal AC filter cleaning, airflow balancing, thermostat checks, and cooling upkeep.',
      tasks: ['Coil & filter deep cleaning', 'Drain line flushing', 'Thermostat calibration'],
    },
    ar: {
      title: 'صيانة وتنظيف التكييف',
      categoryLabel: 'التبريد والتهوية',
      summary: 'تنظيف دوري للفلاتر والمراوح، موازنة تدفق الهواء، وفحص الثرموستات لرفع كفاءة التبريد.',
      tasks: ['غسيل الفلاتر والوحدات الداخلية', 'تنظيف أنابيب التصريف', 'فحص حساس الحرارة'],
    },
  },
  {
    id: 'home-repairs',
    group: 'finishing',
    image: '/images/fixora-hero.webp',
    en: {
      title: 'Home Repairs & Fixtures',
      categoryLabel: 'Carpentry & Hardware',
      summary: 'Everyday door alignment, cabinet hinges, shelving mounting, and trim restoration.',
      tasks: ['Door & hinge adjustment', 'Wall mounting & anchors', 'Cabinet hardware repair'],
    },
    ar: {
      title: 'الإصلاحات المنزلية والنجارة الخفيفة',
      categoryLabel: 'الأبواب والتثبيت',
      summary: 'ضبط الأبواب والمفصلات، تثبيت الرفوف والشاشات، ومعالجة الأعطال اليومية بدقة.',
      tasks: ['وزن الأبواب والمفصلات', 'تثبيت الرفوف واللوحات', 'إصلاح خزائن المطبخ'],
    },
  },
  {
    id: 'painting',
    group: 'finishing',
    image: '/images/fixora-painting.webp',
    en: {
      title: 'Interior Painting & Refresh',
      categoryLabel: 'Walls & Finishes',
      summary: 'Neat surface preparation, crack patching, and smooth matte or eggshell wall painting.',
      tasks: ['Surface patching & priming', 'Accent & full-room coats', 'Clean floor & trim masking'],
    },
    ar: {
      title: 'الدهانات وتجديد الجدران',
      categoryLabel: 'التشطيبات الداخلية',
      summary: 'تجهيز الجدران ومعالجة التشققات وتنفيذ دهانات داخلية نظيفة ومتجانسة.',
      tasks: ['معجنة وصنفرة الجدران', 'دهان الغرف والواجهات الداخلية', 'تغطية وحماية الأثاث والأرضيات'],
    },
  },
  {
    id: 'general-maintenance',
    group: 'climate',
    image: '/images/fixora-hero.webp',
    en: {
      title: 'Preventive Home Checkups',
      categoryLabel: 'Home Improvement',
      summary: 'Combined seasonal walkthrough covering seals, fixtures, caulking, and routine upkeep.',
      tasks: ['Silicone & grout refresh', 'Window & door weatherstripping', 'Multi-point home checklist'],
    },
    ar: {
      title: 'الصيانة الوقائية وتحسين المنزل',
      categoryLabel: 'العناية الشاملة',
      summary: 'زيارة شاملة لمعالجة الفواصل، السليكون، عوازل النوافذ، والملاحظات المتراكمة دفعة واحدة.',
      tasks: ['تجديد فواصل السيليكون', 'عزل النوافذ والأبواب', 'قائمة فحص شاملة للمنزل'],
    },
  },
];

export const fixoraCopy = {
  en: {
    brand: 'FIXORA',
    tagline: 'Home Services & Everyday Maintenance',
    nav: {
      services: 'Services',
      why: 'Why Fixora',
      how: 'How It Works',
      gallery: 'Featured Work',
      faq: 'FAQ',
      cta: 'Request Service',
    },
    hero: {
      eyebrow: 'Trusted Residential Care',
      title: 'Your Home, Taken Care Of.',
      subtitle:
        'Reliable home maintenance and repair services, delivered through a simple and convenient experience.',
      primaryCta: 'Book a Service Visit',
      secondaryCta: 'Browse Services',
      highlights: [
        'Upfront service selection',
        'Respectful in-home care',
        'Single visit or seasonal upkeep',
      ],
    },
    overviewSection: {
      eyebrow: 'Home Maintenance Coverage',
      title: 'Everything Your Home Needs Under One Roof',
      subtitle:
        'Filter by trade category or pick the exact service you need to pre-fill your request below.',
      filters: {
        all: 'All Services',
        systems: 'Plumbing & Electrical',
        climate: 'Cooling & Upkeep',
        finishing: 'Repairs & Painting',
      },
      bookAction: 'Select This Service',
    },
    whySection: {
      eyebrow: 'Peace of Mind at Home',
      title: 'Designed Around Respect for Your Space',
      items: [
        {
          title: 'Clear Scope Before Any Work Begins',
          detail: 'You see the task list, required materials, and visit plan before tools come out.',
        },
        {
          title: 'Clean Residential Habits',
          detail: 'Protective floor covers, careful furniture masking, and tidy cleanup after every job.',
        },
        {
          title: 'Multi-Trade Convenience',
          detail: 'Combine plumbing, electrical, AC, or handyman fixes into one organized request.',
        },
        {
          title: 'Direct Communication',
          detail: 'Simple appointment preferences and straightforward updates without confusing jargon.',
        },
      ],
    },
    howSection: {
      eyebrow: 'Simple Process',
      title: 'How FIXORA Works',
      steps: [
        {
          num: '01',
          title: 'Pick Your Service',
          detail: 'Choose plumbing, electrical, AC, painting, or general home repair.',
        },
        {
          num: '02',
          title: 'Share Time & Issue',
          detail: 'Add a quick note on what needs attention and your preferred visit window.',
        },
        {
          num: '03',
          title: 'Clear Visit & Repair',
          detail: 'Clean work inside your home with care for surfaces and fixtures.',
        },
        {
          num: '04',
          title: 'Final Quality Check',
          detail: 'Test the repair together and leave your room tidy and ready to use.',
        },
      ],
    },
    gallerySection: {
      eyebrow: 'In-Home Standards',
      title: 'Focused Care Across Every Room',
      subtitle: 'Examples of residential maintenance environments and attention to clean finishes.',
      cards: [
        {
          image: '/images/fixora-plumbing.webp',
          title: 'Bathroom & Kitchen Fixtures',
          caption: 'Leak-free mixer installations, sink sealing, and stone countertop care.',
        },
        {
          image: '/images/fixora-electrical.webp',
          title: 'Safe Electrical Troubleshooting',
          caption: 'Organized panel checks, lighting upgrades, and clean switch replacements.',
        },
        {
          image: '/images/fixora-painting.webp',
          title: 'Color Selection & Wall Refreshes',
          caption: 'Thoughtful shade testing, neat preparation, and smooth interior finishes.',
        },
        {
          image: '/images/fixora-interior.webp',
          title: 'Living Room Comfort & Airflow',
          caption: 'Quiet climate upkeep, fixture mounting, and routine home preservation.',
        },
      ],
    },
    requestForm: {
      eyebrow: 'Service Request',
      title: 'Request a Home Service Visit',
      subtitle:
        'Select your service category, preferred timing, and a quick description of what needs fixing.',
      serviceLabel: 'Service Needed',
      windowLabel: 'Preferred Visit Window',
      windows: ['Morning (09:00 – 12:00)', 'Afternoon (13:00 – 17:00)', 'Evening (17:00 – 20:00)'],
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      contactLabel: 'Phone or Email',
      contactPlaceholder: 'you@example.com',
      areaLabel: 'Neighborhood / Area',
      areaPlaceholder: 'e.g., West Garden District',
      detailsLabel: 'What needs attention?',
      detailsPlaceholder: 'e.g., Kitchen faucet dripping slightly and two hallway switches to replace.',
      submit: 'Submit Service Request',
      confirmedTitle: 'Service Request Prepared (Interactive Preview)',
      confirmedBody:
        'This frontend demonstration validates your booking inputs and displays a summary preview. No live technician dispatch or backend submission was sent.',
      newRequest: 'Create Another Request',
      errors: {
        nameRequired: 'Please enter your name.',
        contactRequired: 'Please enter a phone number or email.',
        areaRequired: 'Please enter your neighborhood or area.',
        detailsRequired: 'Please briefly describe the repair or maintenance task.',
      },
    },
    faqSection: {
      eyebrow: 'Helpful Answers',
      title: 'Home Service FAQ',
      items: [
        {
          q: 'Can I request multiple small repairs in a single visit?',
          a: 'Yes. Mention all items in your request notes—combining minor plumbing, hardware, and electrical fixes into one visit saves time.',
        },
        {
          q: 'Do I need to supply replacement parts myself?',
          a: 'Standard fasteners and sealing consumables are covered in scope, while visible fixtures like faucets, lighting, or paint colors can either be provided by you or specified after inspection.',
        },
        {
          q: 'How are visit windows scheduled?',
          a: 'You choose a preferred morning, afternoon, or evening window in the request form so scheduling stays convenient for your household.',
        },
        {
          q: 'Are surfaces protected during painting or repairs?',
          a: 'Yes. Drop cloths, surface masking, and cleanup are standard practice before leaving any room.',
        },
      ],
    },
    footer: {
      note: 'FIXORA interactive showcase — built to demonstrate a conversion-focused home services website.',
      backToTop: 'Back to Top',
      requestService: 'Request Service',
    },
  },
  ar: {
    brand: 'FIXORA',
    tagline: 'خدمات الصيانة والعناية المنزلية',
    nav: {
      services: 'الخدمات',
      why: 'لماذا فيكسورا',
      how: 'كيف نعمل',
      gallery: 'أمثلة العناية',
      faq: 'الأسئلة الشائعة',
      cta: 'اطلب خدمة',
    },
    hero: {
      eyebrow: 'عناية موثوقة بالمنزل',
      title: 'منزلك في أيدٍ أمينة، دون عناء.',
      subtitle:
        'خدمات صيانة وإصلاح منزلية موثوقة، نقدمها عبر تجربة حجز واضحة ومريحة تناسب يومك.',
      primaryCta: 'اطلب زيارة صيانة',
      secondaryCta: 'تصفح الخدمات',
      highlights: [
        'اختيار واضح للخدمة المطلوبة',
        'عناية بنظافة وترتيب المنزل',
        'إصلاحات فردية أو صيانة دورية',
      ],
    },
    overviewSection: {
      eyebrow: 'خدمات الصيانة',
      title: 'كل ما يحتاجه منزلك من صيانة في مكان واحد',
      subtitle:
        'صفّ الخدمات حسب التخصص أو اختر الخدمة المناسبة ليتم تحديدها تلقائيًا في نموذج الطلب أدناه.',
      filters: {
        all: 'جميع الخدمات',
        systems: 'سباكة وكهرباء',
        climate: 'تكييف وصيانة وقائية',
        finishing: 'إصلاحات ودهانات',
      },
      bookAction: 'اختيار هذه الخدمة',
    },
    whySection: {
      eyebrow: 'راحة بال داخل منزلك',
      title: 'تجربة مصممة باحترام خصوصية ونظافة بيتك',
      items: [
        {
          title: 'توضيح نطاق العمل قبل البدء',
          detail: 'تتعرف على خطوات الإصلاح والمستلزمات المطلوبة بوضوح قبل بدء أي عمل داخل المنزل.',
        },
        {
          title: 'حرص كامل على نظافة المكان',
          detail: 'تغطية الأرضيات والأثاث المحيط وترك الغرفة مرتبة ونظيفة بعد إنهاء المهمة.',
        },
        {
          title: 'تخصصات متعددة في طلب واحد',
          detail: 'إمكانية جمع أعمال السباكة والكهرباء والتكييف والإصلاحات الخفيفة في زيارة منظمة.',
        },
        {
          title: 'تواصل مباشر وسلس',
          detail: 'مواعيد مرنة وتحديثات واضحة بلغة بسيطة دون تعقيد أو مصطلحات مبهمة.',
        },
      ],
    },
    howSection: {
      eyebrow: 'خطوات بسيطة',
      title: 'كيف تعمل خدمة FIXORA؟',
      steps: [
        {
          num: '01',
          title: 'اختر الخدمة',
          detail: 'حدد مجال الصيانة المطلوب من سباكة أو كهرباء أو تكييف أو دهان.',
        },
        {
          num: '02',
          title: 'حدد الوقت والتفاصيل',
          detail: 'اكتب وصفًا مختصرًا للمطلوب واختر الفترة الزمنية المناسبة لك.',
        },
        {
          num: '03',
          title: 'تنفيذ منظم ونظيف',
          detail: 'إنجاز الصيانة بدقة مع الحفاظ على نظافة الأسطح والأرضيات.',
        },
        {
          num: '04',
          title: 'فحص وتشغيل نهائي',
          detail: 'تجربة الجزء الذي تم إصلاحه معك والتأكد من جاهزيته الكاملة.',
        },
      ],
    },
    gallerySection: {
      eyebrow: 'جودة التفاصيل',
      title: 'عناية متكاملة في كل ركن من المنزل',
      subtitle: 'نماذج توضح مستوى الترتيب والتشطيب في بيئات الصيانة المنزلية.',
      cards: [
        {
          image: '/images/fixora-plumbing.webp',
          title: 'صيانة المطابخ والحمامات',
          caption: 'تركيب نظيف للخلاطات، معالجة التسربات، وعناية بالأسطح الرخامية.',
        },
        {
          image: '/images/fixora-electrical.webp',
          title: 'فحص الكهرباء والإنارة',
          caption: 'فحص منظم للوحات التوزيع وتبديل المفاتيح ووحدات الإضاءة بأمان.',
        },
        {
          image: '/images/fixora-painting.webp',
          title: 'اختيار الألوان وتجديد الجدران',
          caption: 'تنسيق درجات الدهان وتجهيز الجدران لتشطيب داخلي متجانس.',
        },
        {
          image: '/images/fixora-interior.webp',
          title: 'راحة الغرف وتدفق الهواء',
          caption: 'صيانة دورية للتكييف وتثبيت المستلزمات المنزلية بعناية.',
        },
      ],
    },
    requestForm: {
      eyebrow: 'طلب خدمة منزلية',
      title: 'احجز موعد صيانة لمنزلك',
      subtitle: 'اختر نوع الخدمة والوقت المناسب واكتب نبذة قصيرة عمّا يحتاج إلى صيانة.',
      serviceLabel: 'الخدمة المطلوبة',
      windowLabel: 'الفترة المفضلة للزيارة',
      windows: ['صباحًا (09:00 – 12:00)', 'ظهرًا (13:00 – 17:00)', 'مساءً (17:00 – 20:00)'],
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اسمك الكريم',
      contactLabel: 'رقم الهاتف أو البريد الإلكتروني',
      contactPlaceholder: 'you@example.com',
      areaLabel: 'الحي / المنطقة',
      areaPlaceholder: 'مثال: حي الحدائق',
      detailsLabel: 'ما الذي يحتاج إلى صيانة؟',
      detailsPlaceholder: 'مثال: تسريب بسيط أسفل مغسلة المطبخ وتغيير مفتاحين للإنارة.',
      submit: 'تأكيد طلب الخدمة',
      confirmedTitle: 'تم تجهيز طلب الخدمة (معاينة تفاعلية)',
      confirmedBody:
        'تتحقق هذه الواجهة من الحقول وتعرض ملخص الطلب محليًا لأغراض العرض فقط، ولم يتم إرسال بلاغ فعلي لنظام خارجي.',
      newRequest: 'إنشاء طلب صيانة آخر',
      errors: {
        nameRequired: 'يرجى إدخال الاسم.',
        contactRequired: 'يرجى إدخال رقم الهاتف أو البريد الإلكتروني.',
        areaRequired: 'يرجى إدخال الحي أو المنطقة.',
        detailsRequired: 'يرجى كتابة وصف مختصر للمشكلة أو الصيانة المطلوبة.',
      },
    },
    faqSection: {
      eyebrow: 'إجابات سريعة',
      title: 'الأسئلة الشائعة حول الصيانة المنزلية',
      items: [
        {
          q: 'هل يمكنني طلب أكثر من إصلاح بسيط في نفس الزيارة؟',
          a: 'نعم، اذكر جميع الملاحظات في حقل التفاصيل لجمع أعمال السباكة أو الكهرباء أو التثبيت في زيارة واحدة منظمة.',
        },
        {
          q: 'هل أحتاج لتوفير قطع الغيار بنفسي؟',
          a: 'المستلزمات الأساسية للتثبيت والعزل تكون ضمن نطاق العمل، أما القطع الظاهرة كالخلاطات ووحدات الإنارة وألوان الدهان فيمكنك توفيرها أو اعتمادها بعد المعاينة.',
        },
        {
          q: 'كيف يتم تحديد وقت الزيارة؟',
          a: 'تختار الفترة المفضلة لديك (صباحية أو مسائية) في نموذج الطلب بما يتناسب مع جدولك اليومي.',
        },
        {
          q: 'هل يتم الحفاظ على نظافة المنزل أثناء العمل؟',
          a: 'نعم، تغطية الأسطح والأرضيات وتنظيف مكان العمل قبل المغادرة جزء ثابت من خطوات التنفيذ.',
        },
      ],
    },
    footer: {
      note: 'معاينة تفاعلية لمشروع FIXORA — مصمم لاستعراض تجربة موقع خدمات صيانة منزلية واضحة وسهلة الاستخدام.',
      backToTop: 'العودة للأعلى',
      requestService: 'اطلب خدمة',
    },
  },
};
