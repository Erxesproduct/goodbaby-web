export type CategoryId =
  | 'strollers'
  | 'car-seats'
  | 'swings'
  | 'ride-ons'
  | 'feeding'
  | 'newborn';

export interface ProductCategory {
  id: CategoryId;
  erxesCode: string;
  name: { mn: string; en: string };
  description: { mn: string; en: string };
}

export interface Product {
  id: string;
  sku: string;
  brand: 'GB' | 'Happy Dino' | 'Goodbaby';
  category: CategoryId;
  name: { mn: string; en: string };
  shortDescription: { mn: string; en: string };
  ageRange: { mn: string; en: string };
  priceMnt: number;
  originalPriceMnt?: number;
  imageUrl: string;
  badge?: { mn: string; en: string };
  inStock: boolean;
  featured?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  {
    id: 'strollers',
    erxesCode: 'GB-CAT-STROLLER',
    name: { mn: 'Хүүхдийн тэрэг', en: 'Strollers' },
    description: {
      mn: 'Аяллын хөнгөн эвхдэг Pockit, ORSA, D628 болон хоёр тал руу шилждэг тэрэгнүүд',
      en: 'Cabin-friendly Pockit travel strollers, reversible-handle & full-suspension models',
    },
  },
  {
    id: 'car-seats',
    erxesCode: 'GB-CAT-CARSEAT',
    name: { mn: 'Аюулгүйн суудал', en: 'Car Seats' },
    description: {
      mn: '0–12 нас хүртэлх ISOFIX, 360° эргэдэг автомашины аюулгүйн суудлууд',
      en: 'ISOFIX and 360° rotating child car seats tested to international safety standards',
    },
  },
  {
    id: 'swings',
    erxesCode: 'GB-CAT-SWING',
    name: { mn: 'Саатуулагч & Бүүвэйлэгч', en: 'Swings & Bouncers' },
    description: {
      mn: 'Цахилгаан бүүвэйлэгч ор, үсэрдэг савлуур, хөгжимтэй тоглоомон дэвсгэр',
      en: 'Electric baby swings, ergonomic bouncers, and musical play mats',
    },
  },
  {
    id: 'ride-ons',
    erxesCode: 'GB-CAT-RIDEON',
    name: { mn: 'Дугуй, Машин & Скүүтэр', en: 'Ride-Ons & Scooters' },
    description: {
      mn: 'Цахилгаан унадаг машин, мотоцикл болон суудалтай скүүтэрүүд',
      en: 'Electric ride-on cars, kids motorcycles, and convertible seat scooters',
    },
  },
  {
    id: 'feeding',
    erxesCode: 'GB-CAT-FEEDING',
    name: { mn: 'Хоолны ширээ & Хооллолт', en: 'High Chairs & Feeding' },
    description: {
      mn: 'Олон үйлдэлт хоолны ширээ, термостат сүү халаагч, BPA-free усны сав',
      en: 'Multi-stage high chairs, smart milk warmers, and BPA-free feeding sets',
    },
  },
  {
    id: 'newborn',
    erxesCode: 'GB-CAT-NEWBORN',
    name: { mn: 'Нярайн багц & Арчилгаа', en: 'Newborn & Bath Care' },
    description: {
      mn: '100% хөвөн даавуун нярайн 6 хос бэлгийн багц, эвхдэг ванн, орны матрас',
      en: 'Pure cotton 6-piece newborn gift sets, foldable baby tubs, and crib essentials',
    },
  },
];

export const PRODUCTS: Product[] = [
  // Strollers
  {
    id: 'gb-pockit-3x',
    sku: 'GB-533210',
    brand: 'GB',
    category: 'strollers',
    name: { mn: 'GB POCKIT 3X аяллын тэрэг', en: 'GB POCKIT 3X Travel Stroller' },
    shortDescription: {
      mn: 'Онгоцны гар тээшинд багтах хэт авсаархан эвхэлттэй, хөнгөн цагаан рамтай аяллын тэрэг.',
      en: 'Ultra-compact cabin-size fold travel stroller with lightweight aluminum frame and UPF50+ canopy.',
    },
    ageRange: { mn: '6 сар – 4 нас (22 кг)', en: '6m – 4 yrs (up to 22 kg)' },
    priceMnt: 1250000,
    originalPriceMnt: 1450000,
    imageUrl: 'https://cdn.zochil.shop/41b3fd0c-b832-4091-9042-2f8bbd7c0f95.jpg',
    badge: { mn: 'Бестселлер', en: 'Bestseller' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-orsa-c4007',
    sku: 'GB-862158',
    brand: 'GB',
    category: 'strollers',
    name: { mn: 'GB ORSA C4007 хүүхдийн тэрэг', en: 'GB ORSA C4007 Stroller' },
    shortDescription: {
      mn: 'Нярайгаас эхлэн хэвтүүлж хэрэглэх, зөөлөн амортизатортой премиум хүүхдийн тэрэг.',
      en: 'Premium full-recline newborn-ready stroller with four-wheel suspension and spacious storage basket.',
    },
    ageRange: { mn: '0 – 4 нас', en: '0 – 4 yrs' },
    priceMnt: 850000,
    originalPriceMnt: 1950000,
    imageUrl: 'https://cdn.zochil.shop/03649a4d-d962-4c80-9907-88c03581f80a.jpg',
    badge: { mn: '-56% Хямдрал', en: '56% Off' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-d628-c',
    sku: 'GB-862127',
    brand: 'GB',
    category: 'strollers',
    name: { mn: 'GB D628-C хүүхдийн тэрэг', en: 'GB D628-C Compact Stroller' },
    shortDescription: {
      mn: 'Нэг гараар хурдан эвхэгддэг, амьсгалдаг тортой өдөр тутмын хотын тэрэг.',
      en: 'One-hand quick-fold everyday urban stroller with breathable mesh backrest.',
    },
    ageRange: { mn: '0 – 3 нас', en: '0 – 3 yrs' },
    priceMnt: 539000,
    originalPriceMnt: 899000,
    imageUrl: 'https://cdn.zochil.shop/2823572b-3b97-4ed2-ab42-6372244450ca.jpg',
    badge: { mn: '-40% Хямдрал', en: '40% Off' },
    inStock: true,
    featured: true,
  },
  {
    id: 'hd-lc756',
    sku: 'HD-634977',
    brand: 'Happy Dino',
    category: 'strollers',
    name: {
      mn: 'HAPPYDINO LC756 гар шилждэг тэрэг',
      en: 'Happy Dino LC756 Reversible-Handle Stroller',
    },
    shortDescription: {
      mn: 'Ээж рүү болон урагш харуулан түрэх хоёр чиглэлт бариултай, бүрэн хаагдах саравчтай.',
      en: 'Two-way reversible handlebar for parent-facing or world-facing strolls with full sun canopy.',
    },
    ageRange: { mn: '0 – 3 нас', en: '0 – 3 yrs' },
    priceMnt: 579000,
    originalPriceMnt: 629000,
    imageUrl: 'https://cdn.zochil.shop/7dcf6338-9c3b-450a-8cbf-327fc32c7d0b.jpg',
    inStock: true,
  },
  {
    id: 'gb-d678-travel',
    sku: 'GB-902337',
    brand: 'Goodbaby',
    category: 'strollers',
    name: { mn: 'Goodbaby D678 аяллын тэрэг', en: 'Goodbaby D678 Travel Stroller' },
    shortDescription: {
      mn: 'Хөнгөн жинтэй, хурдан эвхэгдэх аяллын болон зугаалгын авсаархан тэрэг.',
      en: 'Featherweight travel stroller engineered for quick folding and smooth city sidewalks.',
    },
    ageRange: { mn: '6 сар – 3 нас', en: '6m – 3 yrs' },
    priceMnt: 350000,
    originalPriceMnt: 800000,
    imageUrl: 'https://cdn.zochil.shop/72f2944f-9027-4963-a05c-56cd7ccf24c2.jpg',
    badge: { mn: 'Онцгой үнэ', en: 'Special Deal' },
    inStock: true,
  },

  // Car Seats
  {
    id: 'gb-cs768',
    sku: 'GB-862156',
    brand: 'GB',
    category: 'car-seats',
    name: { mn: 'GB CS768 Аюулгүйн суудал', en: 'GB CS768 Safety Car Seat' },
    shortDescription: {
      mn: 'Хажуугийн цохилтоос хамгаалах L.S.P системтэй, 5 цэгийн бүстэй GB премиум суудал.',
      en: 'GB flagship car seat with linear side-impact protection, 5-point harness, and plush headrest.',
    },
    ageRange: { mn: '0 – 7 нас (0–25 кг)', en: '0 – 7 yrs (0–25 kg)' },
    priceMnt: 625000,
    originalPriceMnt: 1250000,
    imageUrl: 'https://cdn.zochil.shop/e569da16-5620-42cb-a11a-0944476af854.jpg',
    badge: { mn: '-50% Хямдрал', en: '50% Off' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-carmind-0-10',
    sku: 'GB-923824',
    brand: 'Goodbaby',
    category: 'car-seats',
    name: {
      mn: 'Carmind аюулгүйн суудал (0–10 нас)',
      en: 'Carmind All-Stage Car Seat (0–10 yrs)',
    },
    shortDescription: {
      mn: 'Нярайгаас 10 нас хүртэл өсөлт даган тохируулагдах олон шатлалт автомашины суудал.',
      en: 'All-in-one convertible car seat that grows with your child from newborn to 10 years.',
    },
    ageRange: { mn: '0 – 10 нас (0–36 кг)', en: '0 – 10 yrs (0–36 kg)' },
    priceMnt: 380000,
    originalPriceMnt: 480000,
    imageUrl: 'https://cdn.zochil.shop/61f6af09-bc26-4736-ab8f-cbf962ab6271.jpg',
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-cs729',
    sku: 'GB-699188',
    brand: 'GB',
    category: 'car-seats',
    name: { mn: 'GB CS729 аюулгүйн суудал', en: 'GB CS729 ISOFIX Car Seat' },
    shortDescription: {
      mn: 'ISOFIX бэхэлгээтэй, өндөр зэрэглэлийн хамгаалалттай хүүхдийн автомашины суудал.',
      en: 'Secure ISOFIX installation with multi-position recline and washable breathable fabric.',
    },
    ageRange: { mn: '9 сар – 12 нас', en: '9m – 12 yrs' },
    priceMnt: 500000,
    originalPriceMnt: 1000000,
    imageUrl: 'https://cdn.zochil.shop/10a68fd3-3d75-4faf-a6e2-03a04f872df4.jpg',
    badge: { mn: '-50% Хямдрал', en: '50% Off' },
    inStock: true,
  },

  // Swings & Bouncers
  {
    id: 'gb-electric-swing',
    sku: 'GB-1005705',
    brand: 'Goodbaby',
    category: 'swings',
    name: {
      mn: 'Baby Electric Swing бүүвэйлэгч ор',
      en: 'Baby Electric Swing & Cradle',
    },
    shortDescription: {
      mn: 'Алсын удирдлагатай, бүүвэйн ая болон шумуулын тортой ухаалаг цахилгаан бүүвэйлэгч.',
      en: 'Remote-controlled electric baby swing with gentle lullabies, timer, and breathable mosquito net.',
    },
    ageRange: { mn: '0 – 12 сар', en: '0 – 12 months' },
    priceMnt: 210000,
    originalPriceMnt: 240000,
    imageUrl: 'https://cdn.zochil.shop/ec4139c6-8bad-4009-be74-78474145bec3.jpg',
    badge: { mn: 'Шинэ', en: 'New' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-jumper-swing',
    sku: 'GB-1005707',
    brand: 'Goodbaby',
    category: 'swings',
    name: { mn: 'Үсэрдэг савлуур саатуулагч', en: 'Activity Jumper & Bouncer' },
    shortDescription: {
      mn: '360° эргэх суудал, хөгжөөнт тоглоомуудтай хүүхдийн хөдөлгөөн хөгжүүлэх саатуулагч.',
      en: '360° rotating activity jumper that builds leg strength with interactive sensory toys.',
    },
    ageRange: { mn: '6 – 18 сар', en: '6 – 18 months' },
    priceMnt: 150000,
    originalPriceMnt: 180000,
    imageUrl: 'https://cdn.zochil.shop/0cb47922-c2ad-42bc-b757-cd2d8a126667.jpg',
    inStock: true,
  },
  {
    id: 'gb-music-playmat',
    sku: 'GB-1005700',
    brand: 'Goodbaby',
    category: 'swings',
    name: { mn: 'Хөгжимтэй төгөлдөр хуурт дэвсгэр', en: 'Musical Kick & Play Gym Mat' },
    shortDescription: {
      mn: 'Хөлөөрөө дарах төгөлдөр хуур, өлгөөтэй тоглоомтой нярайн хөгжлийн зөөлөн дэвсгэр.',
      en: 'Soft sensory play gym with kick-activated piano keys and detachable hanging rattles.',
    },
    ageRange: { mn: '0 – 18 сар', en: '0 – 18 months' },
    priceMnt: 120000,
    originalPriceMnt: 160000,
    imageUrl: 'https://cdn.zochil.shop/d2486d47-9dd7-431f-8275-26fcec953b39.jpg',
    inStock: true,
  },

  // Ride-Ons & Scooters
  {
    id: 'gb-land-cruiser-2688',
    sku: 'GB-995669',
    brand: 'Goodbaby',
    category: 'ride-ons',
    name: {
      mn: '2688 Land Cruiser цахилгаан машин',
      en: '2688 Land Cruiser Electric Ride-On',
    },
    shortDescription: {
      mn: 'Эцэг эхийн удирдлага, LED гэрэл, хөгжимтэй хүүхдийн жийп цахилгаан машин.',
      en: 'Kids SUV ride-on with 2.4G parental remote control, LED headlights, and built-in music.',
    },
    ageRange: { mn: '2 – 6 нас', en: '2 – 6 yrs' },
    priceMnt: 400000,
    originalPriceMnt: 500000,
    imageUrl: 'https://cdn.zochil.shop/c1850ed2-a24c-485b-a1f8-a067f42fc033.jpg',
    badge: { mn: 'Эрэлттэй', en: 'Popular' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-tacoma-rideon',
    sku: 'GB-896416',
    brand: 'Goodbaby',
    category: 'ride-ons',
    name: {
      mn: 'Toyota Tacoma цахилгаан пикап машин',
      en: 'Toyota Tacoma Electric Pickup Ride-On',
    },
    shortDescription: {
      mn: 'Зөөлөн резин дугуй, хос хөдөлгүүр, аюулгүйн бүстэй томоохон пикап загвар.',
      en: 'Dual-motor electric pickup with soft EVA wheels, seat belt, and rear cargo bed.',
    },
    ageRange: { mn: '2 – 7 нас', en: '2 – 7 yrs' },
    priceMnt: 650000,
    originalPriceMnt: 800000,
    imageUrl: 'https://cdn.zochil.shop/cc4b876d-069d-4fcd-a14b-220f1dc42f6f.jpg',
    inStock: true,
  },
  {
    id: 'gb-lsc188-scooter',
    sku: 'HD-484307',
    brand: 'Happy Dino',
    category: 'ride-ons',
    name: { mn: 'LSC188 суудалтай скүүтэр', en: 'LSC188 2-in-1 Seat Scooter' },
    shortDescription: {
      mn: 'Сууж болон зогсож унах боломжтой, гэрэлтдэг дугуйтай тогтвортой 3 дугуйт скүүтэр.',
      en: 'Convertible sit-and-stand 3-wheel scooter with lean-to-steer stability and LED wheels.',
    },
    ageRange: { mn: '1.5 – 6 нас', en: '1.5 – 6 yrs' },
    priceMnt: 199000,
    originalPriceMnt: 229000,
    imageUrl: 'https://cdn.zochil.shop/0a34a6aa-07e2-4d91-9429-ce1dec2b3ecd.jpg',
    inStock: true,
  },

  // High Chairs & Feeding
  {
    id: 'hd-highchair-862119',
    sku: 'HD-862119',
    brand: 'Happy Dino',
    category: 'feeding',
    name: { mn: 'Happydino олон үйлдэлт хоолны ширээ', en: 'Happy Dino Multi-Stage High Chair' },
    shortDescription: {
      mn: 'Өндөр нам тохируулагдах, давхар тавиуртай, амархан цэвэрлэгддэг арьсан бүрээстэй.',
      en: 'Height-adjustable high chair with removable double tray and wipe-clean eco-leather cushion.',
    },
    ageRange: { mn: '6 сар – 4 нас', en: '6m – 4 yrs' },
    priceMnt: 259000,
    originalPriceMnt: 369000,
    imageUrl: 'https://cdn.zochil.shop/c6321970-aa0d-4145-82de-46c2f27c7ce8.jpg',
    badge: { mn: '-30% Хямдрал', en: '30% Off' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-y9500-highchair',
    sku: 'GB-331559',
    brand: 'GB',
    category: 'feeding',
    name: { mn: 'GB Y9500 премиум хоолны ширээ', en: 'GB Y9500 Premium High Chair' },
    shortDescription: {
      mn: 'Эвхэгдэж босоо хадгалагддаг, түгжээтэй дугуйтай дээд зэрэглэлийн хоолны ширээ.',
      en: 'Freestanding foldable luxury high chair with lockable casters and reclining backrest.',
    },
    ageRange: { mn: '6 сар – 4 нас', en: '6m – 4 yrs' },
    priceMnt: 679000,
    originalPriceMnt: 875000,
    imageUrl: 'https://cdn.zochil.shop/72fc42c9-07fe-4146-acb4-9ac707da89d7.jpg',
    inStock: true,
  },
  {
    id: 'gb-smart-warmer',
    sku: 'GB-552996',
    brand: 'Goodbaby',
    category: 'feeding',
    name: {
      mn: 'Ухаалаг термостат сүү халаагч',
      en: 'Smart Thermostat Baby Bottle Warmer',
    },
    shortDescription: {
      mn: 'Сүү болон хүүхдийн хоолны хэмийг тогтмол барих дижитал дэлгэцтэй ухаалаг халаагч.',
      en: 'Precision digital thermostat warmer that keeps breast milk and formula at ideal temperature.',
    },
    ageRange: { mn: '0+ сар', en: '0+ months' },
    priceMnt: 185000,
    imageUrl: 'https://cdn.zochil.shop/0f4bd183-cf81-42ec-8b91-9699b7dbd37d.jpg',
    inStock: true,
  },
  {
    id: 'gb-tritan-bottle',
    sku: 'GB-494623',
    brand: 'Goodbaby',
    category: 'feeding',
    name: {
      mn: 'TRITAN хүндрүүлэгчтэй усны сав',
      en: 'TRITAN Weighted-Straw Sippy Cup',
    },
    shortDescription: {
      mn: 'BPA агуулаагүй Tritan материалтай, аль ч өнцгөөс уух хүндрүүлэгч бөмбөлөгтэй гуурс.',
      en: 'BPA-free Tritan sippy bottle with 360° weighted straw for spill-free drinking at any angle.',
    },
    ageRange: { mn: '6+ сар', en: '6+ months' },
    priceMnt: 57000,
    imageUrl: 'https://cdn.zochil.shop/32262777-7250-4a07-b38c-f72e84703d34.png',
    inStock: true,
  },

  // Newborn & Bath Care
  {
    id: 'gb-newborn-gift-3layer',
    sku: 'GB-997184',
    brand: 'Goodbaby',
    category: 'newborn',
    name: {
      mn: 'Гурван давхар даавуун 6 хос бэлгийн багц',
      en: '3-Layer Pure Cotton 6-Piece Newborn Gift Set',
    },
    shortDescription: {
      mn: 'Нярайн арьсанд ээлтэй 100% органик хөвөн даавуун 6 хос хувцасны гоёмсог бэлгийн хайрцаг.',
      en: 'Ultra-soft 3-layer organic cotton 6-piece layette presented in a keepsake newborn gift box.',
    },
    ageRange: { mn: '0 – 6 сар', en: '0 – 6 months' },
    priceMnt: 179000,
    originalPriceMnt: 359000,
    imageUrl: 'https://cdn.zochil.shop/8d8a20a9-0ee1-42ac-80b0-0b8a1fb6b0f8.png',
    badge: { mn: '-50% Хямдрал', en: '50% Off' },
    inStock: true,
    featured: true,
  },
  {
    id: 'gb-lyp305-bath',
    sku: 'GB-331725',
    brand: 'Goodbaby',
    category: 'newborn',
    name: { mn: 'LYP305 эвхдэг нярайн ванн', en: 'LYP305 Foldable Baby Bathtub' },
    shortDescription: {
      mn: 'Зай хэмнэн хавтгай эвхэгддэг, гулгамтгай бус хөлтэй нярайн угаалгын ванн.',
      en: 'Space-saving collapsible baby bathtub with non-slip legs and quick-drain plug.',
    },
    ageRange: { mn: '0 – 2 нас', en: '0 – 2 yrs' },
    priceMnt: 119000,
    originalPriceMnt: 149000,
    imageUrl: 'https://cdn.zochil.shop/36b581b8-45c4-4ca9-99e5-96480bbbabb1.jpg',
    inStock: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
