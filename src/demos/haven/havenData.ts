export type HavenPropertyType = 'villa' | 'penthouse' | 'townhouse' | 'coastal';

export interface HavenProperty {
  id: string;
  type: HavenPropertyType;
  price: string;
  areaSqm: number;
  bedrooms: number;
  bathrooms: number;
  gallery: string[];
  en: {
    title: string;
    location: string;
    status: string;
    summary: string;
    highlights: string[];
    specs: Array<{ label: string; value: string }>;
  };
  ar: {
    title: string;
    location: string;
    status: string;
    summary: string;
    highlights: string[];
    specs: Array<{ label: string; value: string }>;
  };
}

export const havenProperties: HavenProperty[] = [
  {
    id: 'courtyard-limestone-villa',
    type: 'villa',
    price: '$1,450,000',
    areaSqm: 480,
    bedrooms: 4,
    bathrooms: 5,
    gallery: ['/images/haven-hero.webp', '/images/haven-loft.webp', '/images/haven-townhouse.webp'],
    en: {
      title: 'The Olive Courtyard Villa',
      location: 'West Ridge Quarter',
      status: 'Available',
      summary:
        'Single-level limestone residence arranged around a shaded travertine court and a tranquil reflecting pool.',
      highlights: [
        'Cantilevered cedar pergola along the south garden',
        '3.8-meter floor-to-ceiling thermal glazing',
        'Private guest pavilion with separate courtyard entry',
      ],
      specs: [
        { label: 'Plot Area', value: '820 m²' },
        { label: 'Interior Area', value: '480 m²' },
        { label: 'Orientation', value: 'South-East Daylight' },
        { label: 'Materiality', value: 'Honed limestone & oiled oak' },
      ],
    },
    ar: {
      title: 'فيلا فناء الزيتون الحجرية',
      location: 'حي التل الغربي',
      status: 'متاحة للمعاينة',
      summary:
        'مسكن حجري من طابق واحد يلتف حول فناء ترافرتين مظلل وحوض مائي هادئ.',
      highlights: [
        'برغولا خشب أرز ممتدة بمحاذاة الحديقة الجنوبية',
        'نوافذ عازلة بارتفاع 3.8 متر من الأرض للسقف',
        'جناح ضيوف مستقل بمدخل خاص على الفناء',
      ],
      specs: [
        { label: 'مساحة الأرض', value: '820 م²' },
        { label: 'المساحة الداخلية', value: '480 م²' },
        { label: 'التوجيه', value: 'إضاءة جنوبية شرقية' },
        { label: 'الخامات', value: 'حجر جيري وخشب بلوط طبيعي' },
      ],
    },
  },
  {
    id: 'skyline-oak-penthouse',
    type: 'penthouse',
    price: '$1,120,000',
    areaSqm: 310,
    bedrooms: 3,
    bathrooms: 4,
    gallery: ['/images/haven-loft.webp', '/images/haven-hero.webp', '/images/haven-coastal.webp'],
    en: {
      title: 'Gallery Floor Penthouse',
      location: 'Botanical Boulevard',
      status: 'For Sale',
      summary:
        'Full-floor residence featuring continuous wide-plank oak flooring, panoramic steel-framed windows, and a sculptural travertine hearth.',
      highlights: [
        'Direct elevator arrival into private gallery foyer',
        'Wrap-around landscaped sky terrace',
        'Acoustic concealed climate & lighting systems',
      ],
      specs: [
        { label: 'Interior Area', value: '310 m²' },
        { label: 'Terrace', value: '85 m²' },
        { label: 'Ceiling Height', value: '3.6 m' },
        { label: 'Parking', value: '2 Private EV Bays' },
      ],
    },
    ar: {
      title: 'بنتهاوس الطابق العلوي المفتوح',
      location: 'جادة الحدائق',
      status: 'للبيع',
      summary:
        'مسكن يشغل الطابق بالكامل بأرضيات بلوط عريضة ونوافذ بانورامية بإطار معدني وتفاصيل حجر الترافرتين.',
      highlights: [
        'وصول مباشر بالمصعد إلى بهو عرض خاص',
        'شرفة سماوية محيطة مزروعة بالنباتات',
        'أنظمة تكييف وإضاءة مخفية هادئة صوتيًا',
      ],
      specs: [
        { label: 'المساحة الداخلية', value: '310 م²' },
        { label: 'الشرفة', value: '85 م²' },
        { label: 'ارتفاع السقف', value: '3.6 م' },
        { label: 'المواقف', value: 'موقفان خاصان' },
      ],
    },
  },
  {
    id: 'horizon-coastal-pavilion',
    type: 'coastal',
    price: '$1,890,000',
    areaSqm: 540,
    bedrooms: 5,
    bathrooms: 6,
    gallery: ['/images/haven-coastal.webp', '/images/haven-hero.webp', '/images/haven-loft.webp'],
    en: {
      title: 'Horizon Coastal Pavilion',
      location: 'North Cove Headland',
      status: 'New Listing',
      summary:
        'Elevated coastal residence opening completely toward the sea horizon with shaded outdoor dining and an infinity stone terrace.',
      highlights: [
        'Uninterrupted 180-degree coastal horizon sightlines',
        'Salt-resistant cedar louvers and lime plaster walls',
        'Lower-level studio suite opening to coastal garden',
      ],
      specs: [
        { label: 'Plot Area', value: '1,050 m²' },
        { label: 'Interior Area', value: '540 m²' },
        { label: 'Terrace Pool', value: '14 m Infinity Edge' },
        { label: 'Materiality', value: 'Lime plaster & marine cedar' },
      ],
    },
    ar: {
      title: 'جناح الأفق الساحلي',
      location: 'رأس الخليج الشمالي',
      status: 'إدراج جديد',
      summary:
        'مسكن ساحلي مرتفع ينفتح بالكامل نحو أفق البحر مع جلسات خارجية مظللة وشرفة حجرية ممتدة.',
      highlights: [
        'إطلالة بحرية مفتوحة بزاوية 180 درجة',
        'كاسرات شمس من خشب الأرز المعالج وجدران جصية طبيعية',
        'جناح استوديو سفلي متصل بالحديقة الساحلية',
      ],
      specs: [
        { label: 'مساحة الأرض', value: '1,050 م²' },
        { label: 'المساحة الداخلية', value: '540 م²' },
        { label: 'المسبح', value: '14 م بحافة لا متناهية' },
        { label: 'الخامات', value: 'جص طبيعي وأرز معالج' },
      ],
    },
  },
  {
    id: 'archway-garden-townhouse',
    type: 'townhouse',
    price: '$790,000',
    areaSqm: 245,
    bedrooms: 3,
    bathrooms: 3,
    gallery: ['/images/haven-townhouse.webp', '/images/haven-loft.webp', '/images/haven-hero.webp'],
    en: {
      title: 'Archway Garden Townhouse',
      location: 'Old Cedar Lane',
      status: 'For Sale',
      summary:
        'Quiet three-story urban townhouse defined by an arched timber entry, generous vertical daylight wells, and a walled back garden.',
      highlights: [
        'Double-height stairwell skylight illuminating all floors',
        'Bespoke solid-timber arched front portal',
        'Quiet walled rear garden with mature greenery',
      ],
      specs: [
        { label: 'Interior Area', value: '245 m²' },
        { label: 'Garden Court', value: '95 m²' },
        { label: 'Levels', value: '3 Floors' },
        { label: 'Materiality', value: 'Warm plaster & walnut joinery' },
      ],
    },
    ar: {
      title: 'تاون هاوس القوس والحديقة',
      location: 'ممر الأرز القديم',
      status: 'للبيع',
      summary:
        'منزل حضري هادئ من ثلاثة طوابق يتميز بمدخل خشبي مقوّس وبئر إضاءة طبيعية وحديقة خلفية محاطة بأسوار.',
      highlights: [
        'منور سماوي بارتفاع مزدوج يغمر الطوابق بالضوء',
        'بوابة رئيسية مقوّسة من الخشب الصلب المصنوع يدويًا',
        'حديقة خلفية هادئة بأشجار ناضجة',
      ],
      specs: [
        { label: 'المساحة الداخلية', value: '245 م²' },
        { label: 'فناء الحديقة', value: '95 م²' },
        { label: 'الطوابق', value: '3 طوابق' },
        { label: 'الخامات', value: 'لياسة دافئة ونجارة جوز' },
      ],
    },
  },
];
