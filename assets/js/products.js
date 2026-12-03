/*
  ARIH product catalogue — edit this file to add or update products.

  Fields
    id        unique slug (used for #anchor links and the image file name)
    category  "pillow" (bag noodles) | "bowl" | "beverages"
    name      product name as printed on pack
    kr        Korean name (shown in mono type)
    tagline   one-line flavour description
    weight    net weight per pack (null if not announced)
    mrp       MRP in ₹ incl. of all taxes (null if not announced)
    spice     0–3
    status    "available" | "coming"
    image     pack shot path, or null (coming-soon items stay text-only)
*/
window.ARIH_PRODUCTS = [
  {
    id: "gochujang-butter", category: "pillow",
    name: "Gochujang Butter", kr: "고추장 버터",
    tagline: "Korean red chilli paste folded into a rich butter finish.",
    weight: "135 g", mrp: 150, spice: 2, status: "available",
    image: "assets/img/packs/gochujang-butter.webp"
  },
  {
    id: "soy-sauce-butter", category: "pillow",
    name: "Soy Sauce Butter", kr: "간장 버터",
    tagline: "Savoury soy and butter. Mild, glossy, comforting.",
    weight: "135 g", mrp: 150, spice: 0, status: "available",
    image: "assets/img/packs/soy-sauce-butter.webp"
  },
  {
    id: "black-pepper-tteokbokki", category: "pillow",
    name: "Black Pepper Tteokbokki", kr: "흑후추 떡볶이",
    tagline: "Sweet-and-spicy tteokbokki sauce, sharpened with black pepper.",
    weight: "140 g", mrp: 150, spice: 2, status: "available",
    image: "assets/img/packs/black-pepper-tteokbokki.webp"
  },
  {
    id: "spicy-seaweed", category: "pillow",
    name: "Spicy Seaweed", kr: "매운 김",
    tagline: "Stir-fried style noodles with roasted Korean seaweed.",
    weight: "130 g", mrp: 150, spice: 1, status: "available",
    image: "assets/img/packs/spicy-seaweed.webp"
  },
  {
    id: "k-super-spicy-seaweed", category: "pillow",
    name: "K-Super Spicy Seaweed", kr: "K-슈퍼 매운 김",
    tagline: "The seaweed favourite, turned up to Korean-level heat.",
    weight: null, mrp: null, spice: 3, status: "available",
    image: "assets/img/packs/k-super-spicy-seaweed.webp"
  },
  {
    id: "noodle-bowl", category: "bowl",
    name: "Modern Noodle Bowl", kr: "모던 누들 볼",
    tagline: "Our soupless modern noodles in a ready-to-eat bowl.",
    status: "coming", image: null
  },
  {
    id: "energy-drink", category: "beverages",
    name: "Postbiotic Energy Drink", kr: "포스트바이오틱 에너지",
    tagline: "Natural caffeine for steady, balanced focus.",
    status: "coming", image: null
  },
  {
    id: "dual-biotic-soda", category: "beverages",
    name: "Dual Biotic Soda", kr: "듀얼 바이오틱 소다",
    tagline: "A lightly carbonated botanical soda with pre- and postbiotics.",
    status: "coming", image: null
  }
];

window.ARIH_CATEGORIES = {
  pillow:    { num: "I.",   title: "Modern Noodle",   note: "format: PILLOW · single pack MRP ₹150" },
  bowl:      { num: "II.",  title: "Noodle Bowl",     note: "format: BOWL · coming soon" },
  beverages: { num: "III.", title: "Beverages",       note: "energy & soda · coming soon" }
};
