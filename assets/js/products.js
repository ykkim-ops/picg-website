/*
  ARIH product catalogue — edit this file to add or update products.
  Each product appears automatically on the home page (featured: true)
  and on products.html (all items, grouped by category).

  Fields
    id        unique slug (used for #anchor links)
    category  "noodles" | "cup" | "beverages"
    name      product name as printed on pack
    tagline   one-line flavour description
    weight    net weight per pack
    mrp       MRP in ₹ (incl. of all taxes) — leave null if not yet announced
    spice     0–3 (shows chilli level)
    status    "available" | "coming"
    colors    [main, accent] — used for the illustrated pack until a pack shot is added
    image     optional path to an official pack shot, e.g. "assets/img/products/gochujang-butter.png"
    featured  true to show on the home page
*/
window.ARIH_PRODUCTS = [
  {
    id: "gochujang-butter",
    category: "noodles",
    name: "Gochujang Butter Noodles",
    tagline: "Korean red chilli paste with a rich butter finish",
    weight: "135 g",
    mrp: 150,
    spice: 2,
    status: "available",
    colors: ["#E8405A", "#FFD7DC"],
    image: null,
    featured: true
  },
  {
    id: "soy-sauce-butter",
    category: "noodles",
    name: "Modern Noodles Soy Sauce Butter",
    tagline: "Savoury soy sauce and butter, mild and comforting",
    weight: "135 g",
    mrp: 150,
    spice: 0,
    status: "available",
    colors: ["#C9A36B", "#F6EAD3"],
    image: null,
    featured: true
  },
  {
    id: "black-pepper-tteokbokki",
    category: "noodles",
    name: "Black Pepper Tteokbokki Modern Noodles",
    tagline: "Korean sweet & spicy tteokbokki sauce with black pepper",
    weight: "140 g",
    mrp: 150,
    spice: 2,
    status: "available",
    colors: ["#F2A93B", "#FFEFCF"],
    image: null,
    featured: true
  },
  {
    id: "spicy-seaweed",
    category: "noodles",
    name: "Spicy Seaweed Modern Noodles",
    tagline: "Stir-fried style noodles with roasted seaweed",
    weight: "130 g",
    mrp: 150,
    spice: 1,
    status: "available",
    colors: ["#3FA66B", "#D8F1E2"],
    image: null,
    featured: true
  },
  {
    id: "k-super-spicy-seaweed",
    category: "noodles",
    name: "K-Super Spicy Seaweed Noodles",
    tagline: "The seaweed favourite, turned up to Korean-level heat",
    weight: null,
    mrp: null,
    spice: 3,
    status: "coming",
    colors: ["#1F7A4C", "#CFEBDD"],
    image: null,
    featured: false
  },
  {
    id: "cup-noodles",
    category: "cup",
    name: "ARIH Cup Noodles",
    tagline: "Our modern noodle flavours in a ready-to-eat cup",
    weight: null,
    mrp: null,
    spice: 1,
    status: "coming",
    colors: ["#7A5CC9", "#E6DDFB"],
    image: null,
    featured: false
  },
  {
    id: "dual-biotic-soda",
    category: "beverages",
    name: "Dual Biotic Soda",
    tagline: "A sparkling soda range in three flavours",
    weight: null,
    mrp: null,
    spice: 0,
    status: "coming",
    colors: ["#2FA4D9", "#D6F0FB"],
    image: null,
    featured: false
  },
  {
    id: "energy-drink",
    category: "beverages",
    name: "ARIH Energy Drink",
    tagline: "An energy drink range in three flavours",
    weight: null,
    mrp: null,
    spice: 0,
    status: "coming",
    colors: ["#222433", "#E3E5F0"],
    image: null,
    featured: false
  }
];

window.ARIH_CATEGORIES = {
  noodles: { title: "Bag Noodles", note: "Single pack MRP ₹150 · 4-pack MRP ₹600" },
  cup: { title: "Cup Noodles", note: "Coming soon" },
  beverages: { title: "Beverages", note: "Coming in 2027" }
};
