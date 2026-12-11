export interface DeliveryZone {
  id: string;
  name: { mn: string; en: string };
  districts: { mn: string; en: string };
  eta: { mn: string; en: string };
  feeMnt: number;
  eligibleForFreeThreshold: boolean;
}

/** Official GOODBABY Mongolia policy: free UB delivery on orders >= 600,000₮ */
export const FREE_DELIVERY_THRESHOLD_MNT = 600000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-standard',
    name: { mn: 'УБ хот доторх хүргэлт (А бүс)', en: 'Ulaanbaatar City (Zone A)' },
    districts: {
      mn: 'БЗД, СБД, ЧД, БГД, ХУД, СХД-ийн төв хэсэг',
      en: 'Bayanzurkh, Sukhbaatar, Chingeltei, Bayangol, Khan-Uul, central SKD',
    },
    eta: { mn: '24–48 цагийн дотор', en: 'Within 24–48 hours' },
    feeMnt: 10000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'ub-outer',
    name: { mn: 'УБ захын бүс (Б бүс)', en: 'Ulaanbaatar Outer Districts (Zone B)' },
    districts: {
      mn: 'Яармаг, Нисэх, Зайсан, Гачуурт, Баянхошуу, 7 буудал',
      en: 'Yarmag, Nisekh, Zaisan, Gachuurt, Bayankhoshuu, 7 Buudal',
    },
    eta: { mn: '24–48 цагийн дотор', en: 'Within 24–48 hours' },
    feeMnt: 15000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'aimag-cargo',
    name: { mn: 'Орон нутгийн унаанд тавих', en: 'Province / Aimag Dispatch' },
    districts: {
      mn: '21 аймгийн унаа, шуудангийн терминал хүртэл хүргэж өгнө',
      en: 'Drop-off to intercity transport terminal for all 21 aimags',
    },
    eta: { mn: '1–3 ажлын өдөр', en: '1–3 business days' },
    feeMnt: 20000,
    eligibleForFreeThreshold: false,
  },
  {
    id: 'store-pickup',
    name: { mn: 'Салбараас өөрөө авах', en: 'Flagship Store Pickup' },
    districts: {
      mn: 'Имарт 5 давхар GB дэлгүүр / Билэг их дэлгүүр 3 давхар',
      en: 'Emart 5F GB Store or Bileg Department Store 3F',
    },
    eta: { mn: '2 цагийн дараа бэлэн', en: 'Ready in 2 hours' },
    feeMnt: 0,
    eligibleForFreeThreshold: true,
  },
];

export function calculateDeliveryFee(zoneId: string, subtotalMnt: number): number {
  const zone = DELIVERY_ZONES.find((item) => item.id === zoneId) ?? DELIVERY_ZONES[0];
  if (zone.feeMnt === 0) return 0;
  if (zone.eligibleForFreeThreshold && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return 0;
  }
  return zone.feeMnt;
}

export type OrderStatusKey =
  | 'new'
  | 'paid'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: { mn: string; en: string };
  description: { mn: string; en: string };
}

export const ORDER_STATUSES: OrderStatusDefinition[] = [
  {
    key: 'new',
    label: { mn: 'Захиалга үүссэн', en: 'Order Placed' },
    description: {
      mn: 'Таны захиалга erxes системд бүртгэгдлээ',
      en: 'Order registered in erxes',
    },
  },
  {
    key: 'paid',
    label: { mn: 'QPay баталгаажсан', en: 'QPay Confirmed' },
    description: {
      mn: '100% төлбөр баталгаажиж eBarimt үүслээ',
      en: '100% payment confirmed & eBarimt issued',
    },
  },
  {
    key: 'preparing',
    label: { mn: 'Бэлтгэж байна', en: 'Preparing' },
    description: {
      mn: 'Агуулахаас шалгаж, хаяг баталгаажуулж байна',
      en: 'Inspecting items & confirming address by phone',
    },
  },
  {
    key: 'out_for_delivery',
    label: { mn: 'Хүргэлтэд гарсан', en: 'Out for Delivery' },
    description: {
      mn: 'Хүргэлтийн жолооч замдаа гарлаа',
      en: 'Courier is en route to your address',
    },
  },
  {
    key: 'delivered',
    label: { mn: 'Хүргэгдсэн', en: 'Delivered' },
    description: {
      mn: 'Хэрэглэгчид амжилттай хүлээлгэн өглөө',
      en: 'Successfully delivered to customer',
    },
  },
];
