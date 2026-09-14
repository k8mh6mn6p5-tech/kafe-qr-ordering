export type Category = "Semua" | "Specialty Coffee" | "Artisanal Pastry" | "Brunch";

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: Exclude<Category, "Semua">;
  tag?: string;
  tagKind?: "best" | "fresh" | "veg" | "soldout";
  available: boolean;
  tasting?: string;
}

export const MENUS: MenuItem[] = [
  {
    id: "flat-white",
    name: "Artisanal Flat White",
    desc: "Double shot espresso Flores Bajawa, micro-foam lembut bertekstur beludru.",
    price: 38000,
    category: "Specialty Coffee",
    tag: "Best Seller",
    tagKind: "best",
    available: true,
    tasting: "Dark Chocolate, Roasted Hazelnut, Brown Sugar",
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    desc: "Butter croissant renyah dengan isian frangipane manis & taburan almond panggang.",
    price: 35000,
    category: "Artisanal Pastry",
    tag: "Fresh Baked",
    tagKind: "fresh",
    available: true,
  },
  {
    id: "cold-drip",
    name: "Cold Drip Java Honey",
    desc: "Ekstraksi tetes lambat 12 jam. Segar dengan aroma madu alami dan keasaman seimbang.",
    price: 42000,
    category: "Specialty Coffee",
    tag: "Habis",
    tagKind: "soldout",
    available: false,
  },
  {
    id: "avo-sourdough",
    name: "Avocado Sourdough",
    desc: "Smashed hass avocado, dukkah spice, lemon zest, feta cheese di atas roti sourdough panggang.",
    price: 48000,
    category: "Brunch",
    tag: "Vegetarian",
    tagKind: "veg",
    available: true,
  },
];

export interface CafeTable {
  no: number;
  zone: string;
  seats: number;
}

const ZONES = ["North Courtyard", "Indoor Bar", "Patio Selatan"];

export const TABLES: CafeTable[] = Array.from({ length: 18 }, (_, i) => ({
  no: i + 1,
  zone: ZONES[Math.floor(i / 6)],
  seats: [2, 4, 4, 6, 2, 4][i % 6],
}));

export const MILK_OPTIONS = [
  { id: "dairy", name: "Fresh Dairy Milk", desc: "Standar kafe • Creamy & silky microfoam", addon: 0 },
  { id: "oatside", name: "Oatside Barista Edition", desc: "Nutty gurih, ramah pencernaan", addon: 6000 },
  { id: "almond", name: "Almond Milk", desc: "Aroma almond panggang lembut", addon: 8000 },
];

export const TEMP_OPTIONS = [
  { id: "hot", name: "Hot", desc: "Saji Hangat", addon: 0 },
  { id: "iced", name: "Iced", desc: "+Rp 2.000", addon: 2000 },
];
