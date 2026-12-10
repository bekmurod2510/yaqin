export const CATEGORIES = [
  { slug: "foto-video", name: "Foto va video" },
  { slug: "sayohat", name: "Sayohat va kemping" },
  { slug: "oyin", name: "O‘yin konsollari" },
  { slug: "asboblar", name: "Asboblar" },
  { slug: "tadbir", name: "Tadbir jihozlari" },
  { slug: "elektronika", name: "Elektronika" },
  { slug: "boshqa", name: "Boshqa" },
] as const;

export const DISTRICTS = [
  "Bektemir",
  "Chilonzor",
  "Mirobod",
  "Mirzo Ulug‘bek",
  "Olmazor",
  "Sergeli",
  "Shayxontohur",
  "Uchtepa",
  "Yakkasaroy",
  "Yangihayot",
  "Yashnobod",
  "Yunusobod",
] as const;

export const NAV_LINKS = [
  { href: "/how-it-works", label: "Yaqin qanday ishlaydi" },
  { href: "/guarantee", label: "Kafolat" },
  { href: "/faq", label: "Savol-javob" },
  { href: "/contact", label: "Aloqa" },
] as const;

/** Contact details shown in the footer and on the contact page. Empty values are hidden. */
export const CONTACT = {
  email: "",
  telegram: "", // username without @
  phone: "",
};

/** Popular searches shown as chips next to the hero. */
export const POPULAR = {
  all: [
    "Noutbuk",
    "PlayStation 5",
    "Palatka",
    "Proyektor",
    "Kamera",
    "Kolonka",
    "Uyqu qopi",
    "Drel",
    "Dron",
    "Velosiped",
    "Mangal",
    "GoPro",
    "Mikrofon",
    "Shtativ",
  ],
  "foto-video": [
    "Kamera",
    "Obyektiv",
    "Shtativ",
    "GoPro",
    "Dron",
    "Halqa chiroq",
    "Mikrofon",
    "Stabilizator",
  ],
} as const;
