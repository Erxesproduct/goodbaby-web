export type Locale = 'mn' | 'en';

export const BRAND = {
  name: 'GOODBABY',
  subtitle: 'GB · Happy Dino Mongolia',
  country: 'Mongolia',
  phone: '8816-6688',
  extraPhones: ['8864-6688', '8676-6688', '8067-8910'],
  email: 'goodbabyMongolia@gmail.com',
  logoUrl: 'https://cdn.zochil.shop/e82d7bc0-a555-4e97-b1b3-7949242d10c5.jpg',
  tagline: {
    mn: 'GB & Happy Dino брэндийн Монгол дахь цор ганц албан ёсны дэлгүүр',
    en: 'The Exclusive Official GB & Happy Dino Store in Mongolia',
  },
  description: {
    mn: 'Goodbaby International Holdings компани нь эх, хүүхдийн бүтээгдэхүүн үйлдвэрлэх чиглэлээр дэлхийд тэргүүлэгч бөгөөд Герман, АНУ, Хятад зэрэг улсуудад үйл ажиллагаа явуулдаг. Бид GB, Happy Dino брэндийн хүүхдийн тэрэг, автомашины аюулгүйн суудал, саатуулагч, хоолны ширээ болон нярайн хэрэгслийг албан ёсны баталгаатайгаар хүргэж байна.',
    en: 'Goodbaby International Holdings is a global leader in juvenile products across Germany, the US, and Asia. As the exclusive official distributor of GB and Happy Dino in Mongolia, we bring certified strollers, car seats, swings, high chairs, and newborn essentials with official warranty.',
  },
  social: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@gbMongolia.mn',
      href: 'https://www.facebook.com/gbMongolia.mn',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@goodbabyhappydino',
      href: 'https://www.youtube.com/@goodbabyhappydino',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@Goodbaby.mn',
      href: 'https://www.instagram.com/Goodbaby.mn/',
    },
  ],
  stores: [
    {
      code: 'GB-IMART',
      name: { mn: 'Имарт 5 давхар салбар', en: 'Emart 5F Flagship' },
      address: {
        mn: 'БЗД, 1-р хороо, Бээжингийн гудамж-23, Имарт 5 давхарт GB дэлгүүр',
        en: 'Beijing St 23, 1st Khoroo, Bayanzurkh District, Emart 5F GB Store',
      },
      hours: '10:00 – 21:00',
      phone: '8816-6688',
    },
    {
      code: 'GB-BILEG',
      name: { mn: 'Билэг их дэлгүүр салбар', en: 'Bileg Department Store' },
      address: {
        mn: '3, 4-р хороолол, Билэг их дэлгүүр 3 давхарт GB дэлгүүр',
        en: '3rd & 4th Microdistrict, Bileg Department Store 3F GB Store',
      },
      hours: '10:00 – 20:30',
      phone: '8864-6688',
    },
    {
      code: 'GB-ONLINE',
      name: { mn: 'Онлайн дэлгүүр', en: 'Official Online Store' },
      address: {
        mn: 'www.goodbaby.mn · Улаанбаатар болон орон нутгийн хүргэлт',
        en: 'www.goodbaby.mn · Ulaanbaatar & nationwide delivery',
      },
      hours: '24/7',
      phone: '8676-6688',
    },
  ],
  broadcasts: [
    {
      id: 'stroller-sale',
      tag: { mn: 'ХЯМДРАЛ', en: 'FEATURED SALE' },
      title: {
        mn: 'GB ORSA, D628 & Pockit 3X аяллын тэрэгнүүд 56% хүртэл хямдарлаа',
        en: 'Up to 56% Off GB ORSA, D628 & Pockit 3X Travel Strollers',
      },
      summary: {
        mn: 'Онгоцны гар тээшинд багтах хөнгөн эвхдэг Pockit 3X болон амортизатортой D628 цувралууд бэлэн худалдаалагдаж байна.',
        en: 'Cabin-friendly ultra-compact Pockit 3X and all-terrain D628 strollers in stock across Ulaanbaatar.',
      },
      href: '/products?category=strollers',
      external: false,
      cta: { mn: 'Тэрэг үзэх', en: 'Shop Strollers' },
    },
    {
      id: 'youtube-demos',
      tag: { mn: 'ВИДЕО ТАНИЛЦУУЛГА', en: 'YOUTUBE CHANNEL' },
      title: {
        mn: 'Goodbaby & Happy Dino — Эвхэх заавар & бүтээгдэхүүний видео',
        en: 'Goodbaby & Happy Dino — Folding Guides & Product Demos',
      },
      summary: {
        mn: 'Хүүхдийн тэрэг эвхэх, ISOFIX аюулгүйн суудал суурилуулах болон шинэ загваруудын бичлэгийг албан ёсны сувгаас үзээрэй.',
        en: 'Watch one-hand stroller fold demos, ISOFIX car seat installations, and new arrivals on @goodbabyhappydino.',
      },
      href: 'https://www.youtube.com/@goodbabyhappydino',
      external: true,
      cta: { mn: 'YouTube үзэх', en: 'Watch on YouTube' },
    },
    {
      id: 'fb-community',
      tag: { mn: 'АЛБАН ЁСНЫ ХУУДАС', en: 'FACEBOOK LIVE' },
      title: {
        mn: 'GB Mongolia Facebook — Шинэ ирэлт & урамшууллын мэдээ',
        en: 'GB Mongolia Facebook — Weekly Arrivals & Family Promos',
      },
      summary: {
        mn: 'Шинээр ирсэн бараа, шууд дамжуулалт, эцэг эхчүүдэд зориулсан зөвлөгөөг gbMongolia.mn хуудаснаас дагаарай.',
        en: 'Follow @gbMongolia.mn for live product showcases, restock alerts, and exclusive family offers.',
      },
      href: 'https://www.facebook.com/gbMongolia.mn',
      external: true,
      cta: { mn: 'Facebook дагах', en: 'Follow on Facebook' },
    },
  ],
} as const;
