export interface MerchItem {
  id: string;
  title: string;
  price: string;
  image: string;
  note?: string;
  category: string;
}

export const merchItems: MerchItem[] = [
  { id: "raahath-vinyl", title: "RAAHATH (LIMITED VINYL)", price: "$35.00", image: "/raahath.webp", note: "LTD EDITION 180G CLEAR VINYL", category: "Vinyl" },
  { id: "mada-trance-vinyl", title: "MADA TRANCE (EP VINYL)", price: "$28.00", image: "/made-trance.webp", note: "GATEFOLD SLEEVE + OBI STRIP", category: "Vinyl" },
  { id: "panthalchant-vinyl", title: "PANTHALCHANT (VINYL SINGLE)", price: "$22.00", image: "/panthalchant.webp", note: "PICTURE DISC COLLECTION", category: "Vinyl" },
  { id: "ottakam-vinyl", title: "OTTAKAM (EP VINYL)", price: "$28.00", image: "/ottakam.webp", note: "180G TRANSPARENT PEACH VINYL", category: "Vinyl" },
  { id: "wraith-v-tee", title: "WRAITH V LOGO TEE", price: "$45.00", image: "/kannuneer.webp", note: "HEAVYWEIGHT COTTON, OVERSIZED FIT", category: "Apparel" },
  { id: "tour-hoodie", title: "2026 WORLD TOUR HOODIE", price: "$85.00", image: "/kannuneer.webp", note: "FRENCH TERRY, PUFF PRINT BACK", category: "Apparel" },
];
