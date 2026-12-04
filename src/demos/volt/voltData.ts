export type VoltCategory = 'kitchen' | 'climate' | 'audio' | 'care';

export interface VoltProduct {
  id: string;
  sku: string;
  category: VoltCategory;
  price: number;
  featured: boolean;
  image: string;
  gallery: string[];
  en: {
    name: string;
    shortDesc: string;
    specs: Array<{ label: string; value: string }>;
  };
  ar: {
    name: string;
    shortDesc: string;
    specs: Array<{ label: string; value: string }>;
  };
}

export const voltProducts: VoltProduct[] = [
  {
    id: 'volt-barista-one',
    sku: 'VH-K104',
    category: 'kitchen',
    price: 680,
    featured: true,
    image: '/images/volt-hero.webp',
    gallery: ['/images/volt-hero.webp', '/images/volt-kettle.webp'],
    en: {
      name: 'Forma Dual-Boiler Espresso System',
      shortDesc:
        'PID temperature-stabilized espresso machine with brushed aluminum deck and matte steel housing.',
      specs: [
        { label: 'Boiler', value: 'Dual stainless PID (93°C)' },
        { label: 'Pump Pressure', value: '9 bar regulated' },
        { label: 'Reservoir', value: '2.2 L removable glass' },
        { label: 'Finish', value: 'Anodized slate & brushed alloy' },
      ],
    },
    ar: {
      name: 'ماكينة إسبرسو فورما ثنائية الغلاية',
      shortDesc:
        'نظام تحضير قهوة بثبات حراري PID مع هيكل فولاذي مطفي ولوحة ألمنيوم مصقولة.',
      specs: [
        { label: 'الغلاية', value: 'ثنائية من الستانلس ستيل (93°م)' },
        { label: 'الضغط', value: '9 بار منظم' },
        { label: 'الخزان', value: '2.2 لتر زجاجي قابل للفك' },
        { label: 'التشطيب', value: 'رمادي مؤكسد وألمنيوم مصقول' },
      ],
    },
  },
  {
    id: 'volt-pour-kettle',
    sku: 'VH-K209',
    category: 'kitchen',
    price: 165,
    featured: true,
    image: '/images/volt-kettle.webp',
    gallery: ['/images/volt-kettle.webp', '/images/volt-hero.webp'],
    en: {
      name: 'Arc Gooseneck Precision Kettle',
      shortDesc:
        'Variable-temperature electric pour-over kettle with walnut handle and silent hold mode.',
      specs: [
        { label: 'Capacity', value: '0.9 L' },
        { label: 'Temperature Range', value: '40°C – 100°C (1° steps)' },
        { label: 'Power', value: '1200 W rapid heat' },
        { label: 'Handle', value: 'Oiled American walnut' },
      ],
    },
    ar: {
      name: 'غلاية آرك الدقيقة بعنق الإوزة',
      shortDesc:
        'غلاية كهربائية للقهوة المختصة مع تحكم دقيق بدرجة الحرارة ومقبض خشب الجوز.',
      specs: [
        { label: 'السعة', value: '0.9 لتر' },
        { label: 'نطاق الحرارة', value: '40°م – 100°م (تدرج بدرجة)' },
        { label: 'القدرة', value: '1200 واط تسخين سريع' },
        { label: 'المقبض', value: 'خشب جوز طبيعي معالج' },
      ],
    },
  },
  {
    id: 'volt-pure-h13',
    sku: 'VH-C301',
    category: 'climate',
    price: 390,
    featured: true,
    image: '/images/volt-purifier.webp',
    gallery: ['/images/volt-purifier.webp', '/images/volt-hero.webp'],
    en: {
      name: 'Breeze H13 Architectural Air Purifier',
      shortDesc:
        '360-degree medical-grade HEPA H13 filtration with whisper-quiet 22 dB night acoustic profile.',
      specs: [
        { label: 'Filtration', value: 'True HEPA H13 + Activated Carbon' },
        { label: 'Coverage', value: 'Up to 65 m²' },
        { label: 'Noise Floor', value: '22 dB (Night Mode)' },
        { label: 'Sensors', value: 'Laser PM2.5 + VOC monitor' },
      ],
    },
    ar: {
      name: 'منقي هواء بريز المعماري H13',
      shortDesc:
        'ترشيح هواء بزاوية 360 درجة عبر مرشح HEPA H13 مع وضع ليلي هادئ جدًا بمستوى 22 ديسيبل.',
      specs: [
        { label: 'الترشيح', value: 'مرشح HEPA H13 + كربون نشط' },
        { label: 'التغطية', value: 'حتى 65 متر مربع' },
        { label: 'مستوى الصوت', value: '22 ديسيبل (الوضع الليلي)' },
        { label: 'المستشعرات', value: 'ليزر لقياس PM2.5 والمركبات' },
      ],
    },
  },
  {
    id: 'volt-monolith-audio',
    sku: 'VH-A412',
    category: 'audio',
    price: 440,
    featured: false,
    image: '/images/volt-speaker.webp',
    gallery: ['/images/volt-speaker.webp', '/images/volt-purifier.webp'],
    en: {
      name: 'Tone S1 Woven Acoustic Speaker',
      shortDesc:
        'Room-filling wireless stereo speaker wrapped in acoustic wool with a milled rotary volume dial.',
      specs: [
        { label: 'Drivers', value: '2x silk tweeters + 5" woofer' },
        { label: 'Connectivity', value: 'Wi-Fi, AirPlay, Bluetooth 5.3' },
        { label: 'Cabinet', value: 'Milled aluminum + wool weave' },
        { label: 'Weight', value: '3.8 kg' },
      ],
    },
    ar: {
      name: 'مكبر صوت تون S1 بنسيج صوتي',
      shortDesc:
        'سماعة لاسلكية متوازنة مغلفة بنسيج صوفي صوتي مع قرص تحكم معدني دقيق.',
      specs: [
        { label: 'وحدات الصوت', value: 'مضخم 5 بوصة + تويتر ثنائي' },
        { label: 'الاتصال', value: 'Wi-Fi و AirPlay و Bluetooth 5.3' },
        { label: 'الهيكل', value: 'ألمنيوم مصقول ونسيج صوفي' },
        { label: 'الوزن', value: '3.8 كجم' },
      ],
    },
  },
  {
    id: 'volt-glide-floor',
    sku: 'VH-S508',
    category: 'care',
    price: 520,
    featured: false,
    image: '/images/volt-vacuum.webp',
    gallery: ['/images/volt-vacuum.webp', '/images/volt-purifier.webp'],
    en: {
      name: 'Sweep R2 LiDAR Floor Care Unit',
      shortDesc:
        'Low-profile autonomous floor vacuum with optical room mapping and quiet brushless suction.',
      specs: [
        { label: 'Navigation', value: '360° Solid-state LiDAR' },
        { label: 'Suction', value: '4500 Pa brushless motor' },
        { label: 'Runtime', value: 'Up to 150 minutes' },
        { label: 'Height', value: '8.4 cm clearance' },
      ],
    },
    ar: {
      name: 'مكنسة روبوتية سويب R2 بالليدار',
      shortDesc:
        'وحدة عناية ذكية بالأرضيات بتصميم منخفض، مسح بصري للغرف، وشفط هادئ.',
      specs: [
        { label: 'الملاحة', value: 'ليدار 360 درجة دقيق' },
        { label: 'قوة الشفط', value: '4500 باسكال' },
        { label: 'التشغيل', value: 'حتى 150 دقيقة' },
        { label: 'الارتفاع', value: '8.4 سم فقط' },
      ],
    },
  },
  {
    id: 'volt-studio-purifier-mini',
    sku: 'VH-C305',
    category: 'climate',
    price: 220,
    featured: false,
    image: '/images/volt-purifier.webp',
    gallery: ['/images/volt-purifier.webp', '/images/volt-speaker.webp'],
    en: {
      name: 'Breeze Compact Desk Air Unit',
      shortDesc:
        'Focused personal air filtration designed for home offices, studios, and bedside tables.',
      specs: [
        { label: 'Filtration', value: '3-stage HEPA H13' },
        { label: 'Coverage', value: 'Up to 24 m²' },
        { label: 'Power Draw', value: '18 W max' },
        { label: 'Dimensions', value: '21 × 21 × 34 cm' },
      ],
    },
    ar: {
      name: 'منقي هواء بريز المكتبي المدمج',
      shortDesc:
        'تنقية هواء مدمجة مخصصة لغرف المكتب والاستوديوهات وطاولات السرير.',
      specs: [
        { label: 'الترشيح', value: 'ثلاثي المراحل HEPA H13' },
        { label: 'التغطية', value: 'حتى 24 متر مربع' },
        { label: 'الاستهلاك', value: '18 واط كحد أقصى' },
        { label: 'الأبعاد', value: '21 × 21 × 34 سم' },
      ],
    },
  },
];
