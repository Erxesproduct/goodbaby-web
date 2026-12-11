export type CategoryId =
  | 'strollers'
  | 'car-seats'
  | 'swings'
  | 'ride-ons'
  | 'feeding'
  | 'newborn'
  | 'toys';

export interface ProductCategory {
  id: CategoryId;
  name: { mn: string; en: string };
}

export interface Product {
  id: string;
  sku: string;
  brand: 'GB' | 'Happy Dino' | 'Goodbaby';
  category: CategoryId;
  name: { mn: string; en: string };
  shortDescription: { mn: string; en: string };
  priceMnt: number;
  originalPriceMnt?: number;
  imageUrl: string;
  inStock: boolean;
  featured?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  { id: 'strollers', name: { mn: 'Хүүхдийн тэрэг', en: 'Strollers' } },
  { id: 'car-seats', name: { mn: 'Аюулгүйн суудал', en: 'Car Seats' } },
  { id: 'swings', name: { mn: 'Саатуулагч', en: 'Swings & Play' } },
  { id: 'ride-ons', name: { mn: 'Дугуй & Машин', en: 'Ride-Ons' } },
  { id: 'feeding', name: { mn: 'Хоолны ширээ & Хооллолт', en: 'Feeding' } },
  { id: 'newborn', name: { mn: 'Нярайн хэрэгсэл', en: 'Newborn & Care' } },
  { id: 'toys', name: { mn: 'Тоглоом', en: 'Toys' } },
];

export const PRODUCTS: Product[] = [
  {
    "id": "gb-533210",
    "sku": "GB-533210",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "POCKIT 3X аялалын тэрэг",
      "en": "POCKIT 3X аялалын тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 1250000,
    "originalPriceMnt": 1450000,
    "imageUrl": "https://cdn.zochil.shop/41b3fd0c-b832-4091-9042-2f8bbd7c0f95.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-862158",
    "sku": "GB-862158",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "GB ORSA C4007 хүүхдийн тэрэг",
      "en": "GB ORSA C4007 хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 850000,
    "originalPriceMnt": 1950000,
    "imageUrl": "https://cdn.zochil.shop/03649a4d-d962-4c80-9907-88c03581f80a.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-862156",
    "sku": "GB-862156",
    "brand": "GB",
    "category": "car-seats",
    "name": {
      "mn": "GB CS768 Аюулгүйн суудал",
      "en": "GB CS768 Аюулгүйн суудал"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 625000,
    "originalPriceMnt": 1250000,
    "imageUrl": "https://cdn.zochil.shop/e569da16-5620-42cb-a11a-0944476af854.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-862127",
    "sku": "GB-862127",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "D628-C хүүхдийн тэрэг",
      "en": "D628-C хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 539000,
    "originalPriceMnt": 899000,
    "imageUrl": "https://cdn.zochil.shop/2823572b-3b97-4ed2-ab42-6372244450ca.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-995669",
    "sku": "GB-995669",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "2688 Land cruiser",
      "en": "2688 Land cruiser"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 400000,
    "originalPriceMnt": 500000,
    "imageUrl": "https://cdn.zochil.shop/c1850ed2-a24c-485b-a1f8-a067f42fc033.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-923824",
    "sku": "GB-923824",
    "brand": "Goodbaby",
    "category": "car-seats",
    "name": {
      "mn": "Carmind аюулгүйн суудал 0-10 нас",
      "en": "Carmind аюулгүйн суудал 0-10 нас"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 380000,
    "originalPriceMnt": 480000,
    "imageUrl": "https://cdn.zochil.shop/61f6af09-bc26-4736-ab8f-cbf962ab6271.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-862119",
    "sku": "GB-862119",
    "brand": "Happy Dino",
    "category": "feeding",
    "name": {
      "mn": "Happydino Хоолны ширээ",
      "en": "Happydino Хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 259000,
    "originalPriceMnt": 369000,
    "imageUrl": "https://cdn.zochil.shop/c6321970-aa0d-4145-82de-46c2f27c7ce8.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-1005705",
    "sku": "GB-1005705",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Baby Electric Swing БҮҮВЭЙЛЭГЧ ОР",
      "en": "Baby Electric Swing БҮҮВЭЙЛЭГЧ ОР"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 210000,
    "originalPriceMnt": 240000,
    "imageUrl": "https://cdn.zochil.shop/ec4139c6-8bad-4009-be74-78474145bec3.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "gb-533235",
    "sku": "GB-533235",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Ихэр хүүхдийн тэрэг",
      "en": "Ихэр хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 1450000,
    "originalPriceMnt": 1750000,
    "imageUrl": "https://cdn.zochil.shop/a19d0ba6-5557-475d-a588-c53644c1682c.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-703082",
    "sku": "GB-703082",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "ORSA E5011 Stroller Хүүхдийн тэрэг",
      "en": "ORSA E5011 Stroller Хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 1400000,
    "originalPriceMnt": 2000000,
    "imageUrl": "https://cdn.zochil.shop/362143e6-1cd0-48c9-ac46-3ddf0feed136.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-896395",
    "sku": "GB-896395",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Хүүхдийн цахилгаан унадаг машин (улаан пикап)",
      "en": "Хүүхдийн цахилгаан унадаг машин (улаан пикап)"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 750000,
    "originalPriceMnt": 800000,
    "imageUrl": "https://cdn.zochil.shop/de34c01e-3535-4b4a-ba05-2db1bc858e70.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331559",
    "sku": "GB-331559",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Y9500 Хоолны ширээ",
      "en": "Y9500 Хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 679000,
    "originalPriceMnt": 875000,
    "imageUrl": "https://cdn.zochil.shop/72fc42c9-07fe-4146-acb4-9ac707da89d7.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-896416",
    "sku": "GB-896416",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Toyota tacoma унадаг машин",
      "en": "Toyota tacoma унадаг машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 650000,
    "originalPriceMnt": 800000,
    "imageUrl": "https://cdn.zochil.shop/cc4b876d-069d-4fcd-a14b-220f1dc42f6f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-896410",
    "sku": "GB-896410",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Rolls royce унадаг машин",
      "en": "Rolls royce унадаг машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 650000,
    "originalPriceMnt": 800000,
    "imageUrl": "https://cdn.zochil.shop/b0423ef8-2150-44e7-8913-68a1b10e5496.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-544008",
    "sku": "GB-544008",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "GB D1800 Хүүхдийн тэрэг",
      "en": "GB D1800 Хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 650000,
    "originalPriceMnt": 1450000,
    "imageUrl": "https://cdn.zochil.shop/23ae8194-8565-4fe4-9821-0b948325b0b2.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-533253",
    "sku": "GB-533253",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Аялалын тэрэг",
      "en": "Аялалын тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 650000,
    "originalPriceMnt": 1450000,
    "imageUrl": "https://cdn.zochil.shop/e5b8be59-9b70-4a73-b810-12fb57a1577d.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-533690",
    "sku": "GB-533690",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "А1000 аялалын тэрэг",
      "en": "А1000 аялалын тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 589000,
    "originalPriceMnt": 969000,
    "imageUrl": "https://cdn.zochil.shop/b31c7804-7789-40e9-9243-a63c57685aa9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-634977",
    "sku": "GB-634977",
    "brand": "Happy Dino",
    "category": "strollers",
    "name": {
      "mn": "HAPPYDINO LC756 гар шилждэг тэрэг",
      "en": "HAPPYDINO LC756 гар шилждэг тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 579000,
    "originalPriceMnt": 629000,
    "imageUrl": "https://cdn.zochil.shop/7dcf6338-9c3b-450a-8cbf-327fc32c7d0b.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-995671",
    "sku": "GB-995671",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Цагдаа мотоцикл",
      "en": "Цагдаа мотоцикл"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 550000,
    "originalPriceMnt": 650000,
    "imageUrl": "https://cdn.zochil.shop/89d356d3-fdd1-41c7-87ad-ff03f0d2b5ce.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-862122",
    "sku": "GB-862122",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "GB D628-T аялалын тэрэг",
      "en": "GB D628-T аялалын тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 539000,
    "originalPriceMnt": 899000,
    "imageUrl": "https://cdn.zochil.shop/f86954cd-e92e-4333-9d3b-3ff6d1bb34b8.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-699188",
    "sku": "GB-699188",
    "brand": "GB",
    "category": "car-seats",
    "name": {
      "mn": "CS729 аюулгүйн суудал",
      "en": "CS729 аюулгүйн суудал"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 500000,
    "originalPriceMnt": 1000000,
    "imageUrl": "https://cdn.zochil.shop/10a68fd3-3d75-4faf-a6e2-03a04f872df4.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331104",
    "sku": "GB-331104",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LC466 хүүхдийн тэрэг",
      "en": "LC466 хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 489000,
    "originalPriceMnt": 589000,
    "imageUrl": "https://cdn.zochil.shop/0585da2d-c83d-4d6a-a47a-4c0a83740823.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331561",
    "sku": "GB-331561",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Y2004 Хоолны ширээ",
      "en": "Y2004 Хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 460000,
    "originalPriceMnt": 685000,
    "imageUrl": "https://cdn.zochil.shop/684e54df-09c4-4390-b0c1-23248da57423.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-699211",
    "sku": "GB-699211",
    "brand": "GB",
    "category": "strollers",
    "name": {
      "mn": "D628-C хүүхдийн тэрэг",
      "en": "D628-C хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 450000,
    "originalPriceMnt": 899000,
    "imageUrl": "https://cdn.zochil.shop/e83d938f-dea6-43bf-bc14-754f954a506c.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-356258",
    "sku": "GB-356258",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Аюулгүйн суудал болдог тэрэг",
      "en": "Аюулгүйн суудал болдог тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 450000,
    "originalPriceMnt": 500000,
    "imageUrl": "https://cdn.zochil.shop/c4c3c907-65d3-4fb7-b6ff-f4dbe29bc27f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331397",
    "sku": "GB-331397",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LD650-A Хүүхдийн тэрэг",
      "en": "LD650-A Хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 369000,
    "originalPriceMnt": 519000,
    "imageUrl": "https://cdn.zochil.shop/90b0a6b3-ebab-42f5-86e1-85c7f2542952.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-333504",
    "sku": "GB-333504",
    "brand": "Goodbaby",
    "category": "car-seats",
    "name": {
      "mn": "Аюулгүйн суудал-Carseat",
      "en": "Аюулгүйн суудал-Carseat"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 360000,
    "originalPriceMnt": 460000,
    "imageUrl": "https://cdn.zochil.shop/9ef38913-19fc-49f9-a002-9df788c8cf66.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-902337",
    "sku": "GB-902337",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Goodbaby D678 аялалын тэрэг",
      "en": "Goodbaby D678 аялалын тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 350000,
    "originalPriceMnt": 800000,
    "imageUrl": "https://cdn.zochil.shop/72f2944f-9027-4963-a05c-56cd7ccf24c2.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-484290",
    "sku": "GB-484290",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "LMY908 хоолны ширээ",
      "en": "LMY908 хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 329000,
    "originalPriceMnt": 409000,
    "imageUrl": "https://cdn.zochil.shop/2b0f4fbd-fd8c-4095-a14e-33536c0525dc.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-837008",
    "sku": "GB-837008",
    "brand": "Goodbaby",
    "category": "car-seats",
    "name": {
      "mn": "аюулгүйн суудал",
      "en": "аюулгүйн суудал"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 320000,
    "originalPriceMnt": 420000,
    "imageUrl": "https://cdn.zochil.shop/90992c84-8505-476f-9e7e-d33dca0b757f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331755",
    "sku": "GB-331755",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LSR600 хүүхдийн тэрэг",
      "en": "LSR600 хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 319000,
    "originalPriceMnt": 369000,
    "imageUrl": "https://cdn.zochil.shop/f1484db9-6571-4f7f-a8a2-baea3eb2457a.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-744963",
    "sku": "GB-744963",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LD650-15L хүүхдийн тэрэг",
      "en": "LD650-15L хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 289000,
    "originalPriceMnt": 519000,
    "imageUrl": "https://cdn.zochil.shop/2aa5db1f-5938-4a38-9e40-31f83b6cbb4e.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331564",
    "sku": "GB-331564",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "SC300-H скүүтэр",
      "en": "SC300-H скүүтэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 229000,
    "originalPriceMnt": 270000,
    "imageUrl": "https://cdn.zochil.shop/32505c2d-57a4-4dc1-a567-bf776b0bfc44.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-532442",
    "sku": "GB-532442",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Baby Electric Swing БҮҮВЭЙЛЭГЧ ОР",
      "en": "Baby Electric Swing БҮҮВЭЙЛЭГЧ ОР"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 210000,
    "originalPriceMnt": 250000,
    "imageUrl": "https://cdn.zochil.shop/9b930ff0-1a00-44f1-8080-0d0425647674.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-484307",
    "sku": "GB-484307",
    "brand": "Happy Dino",
    "category": "car-seats",
    "name": {
      "mn": "LSC188 суудалтай скүүтэр",
      "en": "LSC188 суудалтай скүүтэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 199000,
    "originalPriceMnt": 229000,
    "imageUrl": "https://cdn.zochil.shop/0a34a6aa-07e2-4d91-9429-ce1dec2b3ecd.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331680",
    "sku": "GB-331680",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LFD690 хүүхдийн орны матрас",
      "en": "LFD690 хүүхдийн орны матрас"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 199000,
    "originalPriceMnt": 229000,
    "imageUrl": "https://cdn.zochil.shop/d6812d4b-3888-42a9-91b7-78e0b4e4b9fd.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-995657",
    "sku": "GB-995657",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "C609 хоолны ширээ",
      "en": "C609 хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 190000,
    "originalPriceMnt": 230000,
    "imageUrl": "https://cdn.zochil.shop/47c79d35-a7a3-412e-96cc-db8ce5357fa4.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-995663",
    "sku": "GB-995663",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "1988 мотоцикл",
      "en": "1988 мотоцикл"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 180000,
    "originalPriceMnt": 220000,
    "imageUrl": "https://cdn.zochil.shop/dd10089a-6c80-43b1-9eba-c05f9cc29cf7.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-897573",
    "sku": "GB-897573",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "3 дугуйт мотоцикл",
      "en": "3 дугуйт мотоцикл"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 180000,
    "originalPriceMnt": 220000,
    "imageUrl": "https://cdn.zochil.shop/71b329b5-9789-42a8-a642-ac7196659acf.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331405",
    "sku": "GB-331405",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LD500 хүүхдийн тэрэг",
      "en": "LD500 хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 180000,
    "originalPriceMnt": 359000,
    "imageUrl": "https://cdn.zochil.shop/f4bc42e9-5c48-478d-a542-53cbb7b624dd.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997184",
    "sku": "GB-997184",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Гурван давхар даавуун 6 хос бэлгийн багц",
      "en": "Гурван давхар даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 179000,
    "originalPriceMnt": 359000,
    "imageUrl": "https://cdn.zochil.shop/8d8a20a9-0ee1-42ac-80b0-0b8a1fb6b0f8.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331751",
    "sku": "GB-331751",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LB1007 balance bike",
      "en": "LB1007 balance bike"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 179000,
    "originalPriceMnt": 279000,
    "imageUrl": "https://cdn.zochil.shop/3050e13c-51d6-4f85-aeb1-0eca8d004051.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997183",
    "sku": "GB-997183",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Гурван давхар даавуун 6 хос бэлгийн багц",
      "en": "Гурван давхар даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 179000,
    "originalPriceMnt": 359000,
    "imageUrl": "https://cdn.zochil.shop/29b78e40-b958-4b5d-82dc-946a8a0014a2.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-532447",
    "sku": "GB-532447",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Baby Rocker 2 IN 1 Бүүвэйлэгч болон хоолны ширээ",
      "en": "Baby Rocker 2 IN 1 Бүүвэйлэгч болон хоолны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 170000,
    "originalPriceMnt": 190000,
    "imageUrl": "https://cdn.zochil.shop/ba12ff99-3004-46c7-b083-42af820a9f26.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997181",
    "sku": "GB-997181",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "2 давхар сүлжмэл даавуун 6 хос бэлгийн багц",
      "en": "2 давхар сүлжмэл даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 159000,
    "originalPriceMnt": 319000,
    "imageUrl": "https://cdn.zochil.shop/81acebb8-224e-43f1-ae22-6acdf76bc221.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-402824",
    "sku": "GB-402824",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "LD099 хүүхдийн тэрэг",
      "en": "LD099 хүүхдийн тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 159000,
    "originalPriceMnt": 199000,
    "imageUrl": "https://cdn.zochil.shop/82cea099-6593-4733-9529-403a44fc46ec.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331757",
    "sku": "GB-331757",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LSC128 scooter",
      "en": "LSC128 scooter"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 159000,
    "originalPriceMnt": 189000,
    "imageUrl": "https://cdn.zochil.shop/e8d92801-c3db-411a-9b42-9a502c94286a.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997179",
    "sku": "GB-997179",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "2 давхар сүлжмэл даавуун 6 хос бэлгийн багц",
      "en": "2 давхар сүлжмэл даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 159000,
    "originalPriceMnt": 319000,
    "imageUrl": "https://cdn.zochil.shop/170d4ca9-9adb-4c52-bd29-09751692b01d.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-1005707",
    "sku": "GB-1005707",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Үсэрдэг савлуур",
      "en": "Үсэрдэг савлуур"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 150000,
    "originalPriceMnt": 180000,
    "imageUrl": "https://cdn.zochil.shop/0cb47922-c2ad-42bc-b757-cd2d8a126667.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997169",
    "sku": "GB-997169",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Нярайн Дан даавуун 6 хос бэлгийн багц",
      "en": "Нярайн Дан даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 139000,
    "originalPriceMnt": 279000,
    "imageUrl": "https://cdn.zochil.shop/ee0dca93-2c21-437d-be1b-ee5230314263.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-997165",
    "sku": "GB-997165",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Нярайн Дан даавуун 6 хос бэлгийн багц",
      "en": "Нярайн Дан даавуун 6 хос бэлгийн багц"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 139000,
    "originalPriceMnt": 279000,
    "imageUrl": "https://cdn.zochil.shop/c1473d7b-4df0-4924-8e57-c0c6973abe39.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-1005697",
    "sku": "GB-1005697",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Тоглоомтой дэвсгэр",
      "en": "Тоглоомтой дэвсгэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 130000,
    "originalPriceMnt": 160000,
    "imageUrl": "https://cdn.zochil.shop/4a4e2df7-bd29-485d-996b-ff825c93f4c9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-767693",
    "sku": "GB-767693",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Удирлагатай RC машин",
      "en": "Удирлагатай RC машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 130000,
    "originalPriceMnt": 225000,
    "imageUrl": "https://cdn.zochil.shop/2cf1b503-b1a9-483d-bdc4-ca8009123b91.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-853335",
    "sku": "GB-853335",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "Toyota GR SUPRA GT4 түрдэг машин",
      "en": "Toyota GR SUPRA GT4 түрдэг машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 120000,
    "originalPriceMnt": 140000,
    "imageUrl": "https://cdn.zochil.shop/a1ffe96f-a29b-4669-9431-d2056a356713.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-1005700",
    "sku": "GB-1005700",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Хөгжимтэй дэвсгэр",
      "en": "Хөгжимтэй дэвсгэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 120000,
    "originalPriceMnt": 160000,
    "imageUrl": "https://cdn.zochil.shop/d2486d47-9dd7-431f-8275-26fcec953b39.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-1005699",
    "sku": "GB-1005699",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Хөгжимтэй дэвсгэр",
      "en": "Хөгжимтэй дэвсгэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 120000,
    "originalPriceMnt": 160000,
    "imageUrl": "https://cdn.zochil.shop/5670e523-f0e6-4096-9859-ec53f5088298.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331758",
    "sku": "GB-331758",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LSC103 scooter",
      "en": "LSC103 scooter"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 119000,
    "originalPriceMnt": 139000,
    "imageUrl": "https://cdn.zochil.shop/ae779b29-85d5-4264-9bf8-c146217be380.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331725",
    "sku": "GB-331725",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LYP305 эвхдэг ванн",
      "en": "LYP305 эвхдэг ванн"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 119000,
    "originalPriceMnt": 149000,
    "imageUrl": "https://cdn.zochil.shop/36b581b8-45c4-4ca9-99e5-96480bbbabb1.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-533193",
    "sku": "GB-533193",
    "brand": "Goodbaby",
    "category": "swings",
    "name": {
      "mn": "Baby Bouncer Бүүвэйлэгч",
      "en": "Baby Bouncer Бүүвэйлэгч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 110000,
    "originalPriceMnt": 130000,
    "imageUrl": "https://cdn.zochil.shop/4ed82143-ba11-473f-b01a-17f72f2d6aa5.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-896422",
    "sku": "GB-896422",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Ferrari хөлд оруулагч",
      "en": "Ferrari хөлд оруулагч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 100000,
    "originalPriceMnt": 160000,
    "imageUrl": "https://cdn.zochil.shop/0009c0e1-19bf-4ba9-bea9-225257a7f3ef.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-896420",
    "sku": "GB-896420",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Сансрын хөлөг Хөлд оруулагч",
      "en": "Сансрын хөлөг Хөлд оруулагч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 100000,
    "originalPriceMnt": 160000,
    "imageUrl": "https://cdn.zochil.shop/da52c091-71b8-4b0e-b708-5660508cf1f0.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-890280",
    "sku": "GB-890280",
    "brand": "GB",
    "category": "newborn",
    "name": {
      "mn": "GB 7A гелэн дэр",
      "en": "GB 7A гелэн дэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 100000,
    "originalPriceMnt": 200000,
    "imageUrl": "https://cdn.zochil.shop/ba1f6e9d-c69e-4af1-bee1-8f31f92794ee.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-890267",
    "sku": "GB-890267",
    "brand": "GB",
    "category": "newborn",
    "name": {
      "mn": "GB гелэн дэр",
      "en": "GB гелэн дэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 100000,
    "originalPriceMnt": 200000,
    "imageUrl": "https://cdn.zochil.shop/909a80b8-87d0-4d1e-b0ba-d36d0a0a32d0.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-853315",
    "sku": "GB-853315",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "3 дугуйт түрдэг саравчтай",
      "en": "3 дугуйт түрдэг саравчтай"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 100000,
    "originalPriceMnt": 150000,
    "imageUrl": "https://cdn.zochil.shop/8371bb5f-5011-4da3-b18f-8d3fd0d9def1.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331728",
    "sku": "GB-331728",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LYP304 хүүхдийн ванн",
      "en": "LYP304 хүүхдийн ванн"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 89000,
    "originalPriceMnt": 129000,
    "imageUrl": "https://cdn.zochil.shop/018074c4-db8e-4a1d-ba4e-3b23a1d21912.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-533032",
    "sku": "GB-533032",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LY303 ванн",
      "en": "LY303 ванн"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 89000,
    "originalPriceMnt": 129000,
    "imageUrl": "https://cdn.zochil.shop/15cd2fdd-6225-4105-a628-949a5a7a08ef.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-552955",
    "sku": "GB-552955",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Электрон хөхний саалтуур",
      "en": "Электрон хөхний саалтуур"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 87500,
    "originalPriceMnt": 175000,
    "imageUrl": "https://cdn.zochil.shop/950fafa5-ab01-4309-8ae1-a9c12c077558.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-890266",
    "sku": "GB-890266",
    "brand": "GB",
    "category": "newborn",
    "name": {
      "mn": "GB латекс дэр",
      "en": "GB латекс дэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 85000,
    "originalPriceMnt": 150000,
    "imageUrl": "https://cdn.zochil.shop/5a908797-bb4b-4cd0-8466-1dd1f9f6e229.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-331759",
    "sku": "GB-331759",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LSC60A scooter",
      "en": "LSC60A scooter"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 79000,
    "originalPriceMnt": 159000,
    "imageUrl": "https://cdn.zochil.shop/0ecef59d-86bc-4ca3-9b2e-a1f27d8f6ce8.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-862125",
    "sku": "GB-862125",
    "brand": "Happy Dino",
    "category": "strollers",
    "name": {
      "mn": "Happydino LC958 тэрэг",
      "en": "Happydino LC958 тэрэг"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 669000,
    "imageUrl": "https://cdn.zochil.shop/6a43302f-1d08-4ccd-816f-fc421a7557c0.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-402849",
    "sku": "GB-402849",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "LMC299 хүүхдийн ор",
      "en": "LMC299 хүүхдийн ор"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 549000,
    "imageUrl": "https://cdn.zochil.shop/a0d05f21-f72a-481c-9a9f-7734dc0eb46e.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-881149",
    "sku": "GB-881149",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Мөрөөдлийн гал тогоо",
      "en": "Мөрөөдлийн гал тогоо"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 420000,
    "imageUrl": "https://cdn.zochil.shop/6db03148-f4b9-4dbd-b1f4-68e18aec7dae.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-881152",
    "sku": "GB-881152",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Мөрөөдлийн гал тогоо",
      "en": "Мөрөөдлийн гал тогоо"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 290000,
    "imageUrl": "https://cdn.zochil.shop/587bc7b4-b892-44a2-8ae6-7cd94302df97.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-881150",
    "sku": "GB-881150",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Мөрөөдлийн гал тогоо",
      "en": "Мөрөөдлийн гал тогоо"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 290000,
    "imageUrl": "https://cdn.zochil.shop/8201d478-4db4-43ab-a69b-fdc67fd68b40.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-881148",
    "sku": "GB-881148",
    "brand": "Goodbaby",
    "category": "toys",
    "name": {
      "mn": "Багажны ширээ",
      "en": "Багажны ширээ"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 230000,
    "imageUrl": "https://cdn.zochil.shop/ea70b59b-59d4-4f48-b7c4-6bcb2b9a5dfd.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-552996",
    "sku": "GB-552996",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Ухаалаг термостат сүү халаагч",
      "en": "Ухаалаг термостат сүү халаагч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 185000,
    "imageUrl": "https://cdn.zochil.shop/0f4bd183-cf81-42ec-8b91-9699b7dbd37d.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350823",
    "sku": "GB-350823",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Дижитал дэлгэцтэй сүү халаагч",
      "en": "Дижитал дэлгэцтэй сүү халаагч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 135000,
    "imageUrl": "https://cdn.zochil.shop/9eee22f6-33fb-4185-a512-8a15960df6a0.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350815",
    "sku": "GB-350815",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Зөөврийн аяганы хос",
      "en": "Зөөврийн аяганы хос"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 130000,
    "imageUrl": "https://cdn.zochil.shop/5edb2004-6ed9-4d1c-97d7-e5816b1ac96f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-853343",
    "sku": "GB-853343",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Toyota GR SUPRA GT4 машин",
      "en": "Toyota GR SUPRA GT4 машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 120000,
    "imageUrl": "https://cdn.zochil.shop/0eb4641b-c97a-4036-b4dc-c64c2a7c5f27.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-485003",
    "sku": "GB-485003",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Эвхдэг зөөлөн гудас",
      "en": "Эвхдэг зөөлөн гудас"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 119000,
    "imageUrl": "https://cdn.zochil.shop/fb274445-babf-4fd8-954f-07e9609d51e9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-853480",
    "sku": "GB-853480",
    "brand": "Happy Dino",
    "category": "newborn",
    "name": {
      "mn": "Хүүхдийн үүргэвч Happy dino",
      "en": "Хүүхдийн үүргэвч Happy dino"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 90000,
    "imageUrl": "https://cdn.zochil.shop/552f5b7a-0916-4a6d-99cd-e4718b8862f5.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-876009",
    "sku": "GB-876009",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "D858 удирдлагатай машин",
      "en": "D858 удирдлагатай машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 90000,
    "imageUrl": "https://cdn.zochil.shop/0d1ffd5c-0b64-4874-99c9-551cdeb7bcab.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-411824",
    "sku": "GB-411824",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "REDLICIOUS Латекс хүүхдийн дэр",
      "en": "REDLICIOUS Латекс хүүхдийн дэр"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 85000,
    "imageUrl": "https://cdn.zochil.shop/35d92a85-9534-4195-a6f9-ee93ba0a3419.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350512",
    "sku": "GB-350512",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хөхний саалтуур",
      "en": "Хөхний саалтуур"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 85000,
    "imageUrl": "https://cdn.zochil.shop/9ae3a587-854b-4887-84fb-9053b3bad999.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350506",
    "sku": "GB-350506",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Бариултай угж",
      "en": "Бариултай угж"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 80000,
    "imageUrl": "https://cdn.zochil.shop/c52f33b4-535e-409a-9917-5360860e0401.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350814",
    "sku": "GB-350814",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Зэвэрдэггүй Ган аяга",
      "en": "Зэвэрдэггүй Ган аяга"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 75000,
    "imageUrl": "https://cdn.zochil.shop/d3b3f0bb-b73a-47ec-b0a6-fa4410511d34.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-853358",
    "sku": "GB-853358",
    "brand": "Goodbaby",
    "category": "ride-ons",
    "name": {
      "mn": "School bus-машин",
      "en": "School bus-машин"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 70000,
    "imageUrl": "https://cdn.zochil.shop/0e9741b2-f09a-4e84-a9ec-18e304d8ae28.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350511",
    "sku": "GB-350511",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Үүргэвчтэй соруултай сав 350мл",
      "en": "Үүргэвчтэй соруултай сав 350мл"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 70000,
    "imageUrl": "https://cdn.zochil.shop/214fd71f-611c-492d-9533-8798db27ed5f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494588",
    "sku": "GB-494588",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "далайн ертөнц өмсдөг живх",
      "en": "далайн ертөнц өмсдөг живх"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 65000,
    "imageUrl": "https://cdn.zochil.shop/689465b3-7111-4841-a026-9fb54109da35.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494577",
    "sku": "GB-494577",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "далайн ертөнц наадаг живх",
      "en": "далайн ертөнц наадаг живх"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 65000,
    "imageUrl": "https://cdn.zochil.shop/86a29bdb-7afd-43c6-8dba-5c94b997c813.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350819",
    "sku": "GB-350819",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Бариултай соруултай сав 240мл",
      "en": "Бариултай соруултай сав 240мл"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 65000,
    "imageUrl": "https://cdn.zochil.shop/97f9f4e1-9954-4c09-b5a5-cc81a4a820e7.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186525",
    "sku": "GB-186525",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүндрүүлэгч бөмбөлөгтэй гуурсан угж ( байгалийн гаралтай- химийн бодис агуулаагүй ) хэвтэж уухад тохиромжтой",
      "en": "Хүндрүүлэгч бөмбөлөгтэй гуурсан угж ( байгалийн гаралтай- химийн бодис агуулаагүй ) хэвтэж уухад тохиромжтой"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 60000,
    "imageUrl": "https://cdn.zochil.shop/bc996418-4364-4a88-b2d2-51798789eca9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-411844",
    "sku": "GB-411844",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Цэвэр даавуун 6 давхар самбай өлгий",
      "en": "Цэвэр даавуун 6 давхар самбай өлгий"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 60000,
    "imageUrl": "https://cdn.zochil.shop/a3355267-857a-40d1-9c3f-a274a3264e85.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494623",
    "sku": "GB-494623",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "TRITAN хүндрүүлэгчтэй усны сав",
      "en": "TRITAN хүндрүүлэгчтэй усны сав"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 57000,
    "imageUrl": "https://cdn.zochil.shop/32262777-7250-4a07-b38c-f72e84703d34.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-350509",
    "sku": "GB-350509",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Силкон угж",
      "en": "Силкон угж"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 55000,
    "imageUrl": "https://cdn.zochil.shop/04fedf19-ca51-42cd-830d-81b1edbacd8e.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186494",
    "sku": "GB-186494",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн ам гэмтэхээс сэргийлсэн өөрөө идэж сурах хоолны аяга , халба 4 хос",
      "en": "Хүүхдийн ам гэмтэхээс сэргийлсэн өөрөө идэж сурах хоолны аяга , халба 4 хос"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 53000,
    "imageUrl": "https://cdn.zochil.shop/819c1a70-f911-4466-8cea-c7a1581736f9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494608",
    "sku": "GB-494608",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "4 хос PP аяга халбаганы ком",
      "en": "4 хос PP аяга халбаганы ком"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 53000,
    "imageUrl": "https://cdn.zochil.shop/6ed911ff-cfeb-450f-8292-1d319ea016d1.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186550",
    "sku": "GB-186550",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн гуурстай усны аяга( байгалийн гаралтай- химийн бодис агуулаагүй )",
      "en": "Хүүхдийн гуурстай усны аяга( байгалийн гаралтай- химийн бодис агуулаагүй )"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 47000,
    "imageUrl": "https://cdn.zochil.shop/5ad0f952-d83f-4740-95a5-416dd887b68a.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-875155",
    "sku": "GB-875155",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Халиман хэлбэрт суултуур",
      "en": "Халиман хэлбэрт суултуур"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 45000,
    "imageUrl": "https://cdn.zochil.shop/4b7fc0c9-031f-406e-9ed7-06353d3ed997.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187645",
    "sku": "GB-187645",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн гуурстай усны аяга( байгалийн гаралтай- химийн бодис агуулаагүй )",
      "en": "Хүүхдийн гуурстай усны аяга( байгалийн гаралтай- химийн бодис агуулаагүй )"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 43000,
    "imageUrl": "https://cdn.zochil.shop/d36c6710-cdd9-4e97-a002-7d015b39fa51.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186527",
    "sku": "GB-186527",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн цэвэр Болор шилэн нярайн сүүний угж",
      "en": "Хүүхдийн цэвэр Болор шилэн нярайн сүүний угж"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 38500,
    "imageUrl": "https://cdn.zochil.shop/6d8cd663-f002-41b1-94a7-ffadbe7ca915.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186500",
    "sku": "GB-186500",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн халуунаа барьдаг дотор тал цэвэр ган ( хоолны аяга ,халбага 3 хос)",
      "en": "Хүүхдийн халуунаа барьдаг дотор тал цэвэр ган ( хоолны аяга ,халбага 3 хос)"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 36000,
    "imageUrl": "https://cdn.zochil.shop/7ca98514-59f6-43c8-9689-4294a4fb355d.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494592",
    "sku": "GB-494592",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "3 хос ган аяга халбага ком",
      "en": "3 хос ган аяга халбага ком"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 36000,
    "imageUrl": "https://cdn.zochil.shop/5a835c53-3d61-4626-839f-ea99c320b6cd.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-484655",
    "sku": "GB-484655",
    "brand": "Goodbaby",
    "category": "strollers",
    "name": {
      "mn": "Борооны TPU хаалт",
      "en": "Борооны TPU хаалт"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 30000,
    "imageUrl": "https://cdn.zochil.shop/97238770-952e-4968-98ac-d1744de71d1b.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494622",
    "sku": "GB-494622",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Халуун барьдаг ган аяга",
      "en": "Халуун барьдаг ган аяга"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 29000,
    "imageUrl": "https://cdn.zochil.shop/bfee9c53-1d02-4a75-a202-fa5eedc2ec09.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-875156",
    "sku": "GB-875156",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Халиман хэлбэрт босоо суултуур",
      "en": "Халиман хэлбэрт босоо суултуур"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 25000,
    "imageUrl": "https://cdn.zochil.shop/4d14d536-5a5d-4160-82ad-689e35c9ef1d.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186519",
    "sku": "GB-186519",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн хоол хадгалах сав ( химийн бодис агуулаагүй )",
      "en": "Хүүхдийн хоол хадгалах сав ( химийн бодис агуулаагүй )"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 21000,
    "imageUrl": "https://cdn.zochil.shop/ec7ce492-cdc5-4aaf-a133-704b351ada5f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186513",
    "sku": "GB-186513",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн цэвэр ган халуунаа барьдаг цайны аяга",
      "en": "Хүүхдийн цэвэр ган халуунаа барьдаг цайны аяга"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 21000,
    "imageUrl": "https://cdn.zochil.shop/049bdea0-20af-4804-bbd7-df9d81e42bf5.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-186508",
    "sku": "GB-186508",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн цэвэр ган халуунаа барьдаг хоолны аяга ( химийн бодис агуулагүй )",
      "en": "Хүүхдийн цэвэр ган халуунаа барьдаг хоолны аяга ( химийн бодис агуулагүй )"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 21000,
    "imageUrl": "https://cdn.zochil.shop/1bd68ce3-80ef-4dff-8706-44f1444e9d40.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494591",
    "sku": "GB-494591",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Жимс шахагч соосог",
      "en": "Жимс шахагч соосог"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 21000,
    "imageUrl": "https://cdn.zochil.shop/54eaf5dc-0eb0-4fe4-b192-08faf5a7efef.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187914",
    "sku": "GB-187914",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн силикон соосго ( ам гэмтэхээс сэргийлсэн)",
      "en": "Хүүхдийн силикон соосго ( ам гэмтэхээс сэргийлсэн)"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 17000,
    "imageUrl": "https://cdn.zochil.shop/581b4ff8-dcd1-4ac6-93c2-2728fc04f090.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187924",
    "sku": "GB-187924",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн силикон соосго ( нярайн ам гэмтэхээс сэргийлсэн)",
      "en": "Хүүхдийн силикон соосго ( нярайн ам гэмтэхээс сэргийлсэн)"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 17000,
    "imageUrl": "https://cdn.zochil.shop/f2f64204-9083-4837-80fd-061fe6f71a55.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187684",
    "sku": "GB-187684",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Хүүхдийн силикон х (шүдний загатнаа арилгах хоолны халбага ) хими бодис агуулаагүй",
      "en": "Хүүхдийн силикон х (шүдний загатнаа арилгах хоолны халбага ) хими бодис агуулаагүй"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 17000,
    "imageUrl": "https://cdn.zochil.shop/620e9ec4-ae6f-493b-93bb-60f348ad3cb7.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494620",
    "sku": "GB-494620",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "2 хос шөлний аяга",
      "en": "2 хос шөлний аяга"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 13000,
    "imageUrl": "https://cdn.zochil.shop/3b54ae20-a007-4cbe-825c-e91247948148.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187690",
    "sku": "GB-187690",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Химийн бодис ороогүй ( хүүхдийн ам гэмтээхгүй ) хоол идэж сурахад зориулсан халбага",
      "en": "Химийн бодис ороогүй ( хүүхдийн ам гэмтээхгүй ) хоол идэж сурахад зориулсан халбага"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 13000,
    "imageUrl": "https://cdn.zochil.shop/75bc5867-5334-4b72-9d09-8fe6273a2180.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494600",
    "sku": "GB-494600",
    "brand": "Goodbaby",
    "category": "feeding",
    "name": {
      "mn": "Угж угаагч",
      "en": "Угж угаагч"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 10000,
    "imageUrl": "https://cdn.zochil.shop/80cdc012-ca16-465f-90fd-b57ba9d5d4b9.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-494621",
    "sku": "GB-494621",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Ямааны сүүтэй нойтон салфетка",
      "en": "Ямааны сүүтэй нойтон салфетка"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 10000,
    "imageUrl": "https://cdn.zochil.shop/1e894ca5-e269-425c-9346-c23ef8cec640.png",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187813",
    "sku": "GB-187813",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Хүүхдийн ургамлын гаралтай нойтон салфетки , харшил өгөхгүй, тэжээлээр хангах зөөлөн бүтэцтэй",
      "en": "Хүүхдийн ургамлын гаралтай нойтон салфетки , харшил өгөхгүй, тэжээлээр хангах зөөлөн бүтэцтэй"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 9500,
    "imageUrl": "https://cdn.zochil.shop/3b46e7a9-d56d-438a-aeaf-ab1428cc65a5.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187823",
    "sku": "GB-187823",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Хүүхдийн далайн цэвэр уснаас гаргаж авсан (харшил өгөхгүй) сальфетки",
      "en": "Хүүхдийн далайн цэвэр уснаас гаргаж авсан (харшил өгөхгүй) сальфетки"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 8500,
    "imageUrl": "https://cdn.zochil.shop/820aab38-d892-4e8b-9776-d5f59f2c8be1.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "gb-187762",
    "sku": "GB-187762",
    "brand": "Goodbaby",
    "category": "newborn",
    "name": {
      "mn": "Хүүхдийн чих цэвэрлэх хөвөн",
      "en": "Хүүхдийн чих цэвэрлэх хөвөн"
    },
    "shortDescription": {
      "mn": "Албан ёсны GB & Happy Dino Mongolia бүтээгдэхүүн.",
      "en": "Official GB & Happy Dino Mongolia product."
    },
    "priceMnt": 5000,
    "imageUrl": "https://cdn.zochil.shop/3f054f79-b161-451e-bf80-774981c01880.jpg",
    "inStock": true,
    "featured": false
  }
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
