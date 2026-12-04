export type NookCategory = 'morning' | 'mains' | 'pastries' | 'drinks';

export interface NookMenuItem {
  id: string;
  category: NookCategory;
  price: string;
  vegetarian: boolean;
  chefPick: boolean;
  featured?: boolean;
  image?: string;
  en: {
    name: string;
    description: string;
  };
  ar: {
    name: string;
    description: string;
  };
}

export const nookMenuItems: NookMenuItem[] = [
  {
    id: 'fig-tartine',
    category: 'morning',
    price: '$14',
    vegetarian: true,
    chefPick: true,
    featured: true,
    image: '/images/nook-hero.webp',
    en: {
      name: 'Whipped Labneh & Fig Tartine',
      description: 'Stone-milled sourdough toast, strained labneh, roasted figs, thyme blossom honey, and olive oil.',
    },
    ar: {
      name: 'تارتين اللبنة المخفوقة والتين',
      description: 'خبز ساوردو مطحون بالحجر مع لبنة كريمية، تين مشوي، عسل الزعتر، وزيت زيتون بكر.',
    },
  },
  {
    id: 'poached-greens',
    category: 'morning',
    price: '$15',
    vegetarian: true,
    chefPick: false,
    en: {
      name: 'Herb Omelette & Charred Greens',
      description: 'Soft-folded pasture eggs, tarragon, sautéed baby spinach, and toasted sesame dukkah.',
    },
    ar: {
      name: 'أومليت الأعشاب والخضار المشوية',
      description: 'بيض مطهو بنعومة مع الطرخون، سبانخ طازجة، ودقة السمسم المحمص.',
    },
  },
  {
    id: 'flatbread-hearth',
    category: 'mains',
    price: '$18',
    vegetarian: true,
    chefPick: true,
    featured: true,
    image: '/images/nook-flatbread.webp',
    en: {
      name: 'Wood-Fired Heirloom Flatbread',
      description: 'Slow-fermented dough blistered in the hearth, topped with confit tomatoes, goat cheese, and basil.',
    },
    ar: {
      name: 'خبز التنور بالطماطم الكرزية',
      description: 'عجينة مخمرة ببطء ومخبوزة على الحطب مع طماطم مطهوة بزيت الزيتون وجبن الماعز والريحان.',
    },
  },
  {
    id: 'roasted-sea-bass',
    category: 'mains',
    price: '$26',
    vegetarian: false,
    chefPick: true,
    en: {
      name: 'Citrus & Fennel Roasted Sea Bass',
      description: 'Crisp-skin fillet over braised fennel, saffron potatoes, and preserved lemon emulsion.',
    },
    ar: {
      name: 'سمك القاروص المشوي بالحمضيات والشمر',
      description: 'فيليه مقرمش يُقدّم فوق شمر مطهو ببطء وبطاطا بالزعفران وصلصة الليمون المحفوظ.',
    },
  },
  {
    id: 'herb-chicken',
    category: 'mains',
    price: '$22',
    vegetarian: false,
    chefPick: false,
    en: {
      name: 'Hearth-Roasted Half Chicken',
      description: 'Za’atar & garlic marinade, charred leek purée, and warm chickpea pan jus.',
    },
    ar: {
      name: 'نصف دجاجة مشوية بالزعتر البري',
      description: 'متبلة بالزعتر والثوم مع هريس الكراث المشوي وصلصة الحمص الدافئة.',
    },
  },
  {
    id: 'cardamom-bun',
    category: 'pastries',
    price: '$6',
    vegetarian: true,
    chefPick: true,
    en: {
      name: 'Brown-Butter Cardamom Knot',
      description: 'Flaky brioche laminated with cultured butter and freshly ground green cardamom.',
    },
    ar: {
      name: 'لفافة الهيل بالزبدة البنية',
      description: 'معجنات بريوش مورّقة بالزبدة المحمصة والهيل الأخضر المطحون طازجًا.',
    },
  },
  {
    id: 'pistachio-galette',
    category: 'pastries',
    price: '$8',
    vegetarian: true,
    chefPick: false,
    en: {
      name: 'Roasted Pistachio & Apricot Galette',
      description: 'Crisp buckwheat pastry crust filled with almond-pistachio cream and orchard apricots.',
    },
    ar: {
      name: 'جاليت الفستق المحمص والمشمش',
      description: 'عجينة الحنطة السوداء المقرمشة محشوة بكريمة الفستق واللوز وشرائح المشمش.',
    },
  },
  {
    id: 'single-origin-flat',
    category: 'drinks',
    price: '$5',
    vegetarian: true,
    chefPick: true,
    en: {
      name: 'Single-Origin Cortado',
      description: 'Double ristretto pulled from washed Ethiopian beans with silky micro-foam.',
    },
    ar: {
      name: 'كورتادو أحادي المصدر',
      description: 'جرعة ريستريتو مزدوجة من بن إثيوبي مغسول مع رغوة حليب ناعمة.',
    },
  },
  {
    id: 'rosemary-citrus',
    category: 'drinks',
    price: '$6',
    vegetarian: true,
    chefPick: false,
    en: {
      name: 'Sparkling Rosemary & Blood Orange',
      description: 'Cold-pressed citrus infused with garden rosemary and botanical bitters.',
    },
    ar: {
      name: 'حمضيات فوارة بإكليل الجبل',
      description: 'عصير برتقال دموي معصور على البارد منقوع بإكليل الجبل الطازج.',
    },
  },
];
