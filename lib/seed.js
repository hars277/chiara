export const categoryOptions = [
  "All Categories",
  "Necklaces",
  "Bracelets",
  "Earrings",
  "Rings",
  "Gift Sets",
  "New Arrivals"
];

export const sectionOptions = [
  "top-styles",
  "new-arrivals",
  "editor-picks",
  "gifting"
];

export const collectionOptions = [
  "Demi Fine",
  "Luna Pearl",
  "Solitaire Edit",
  "Gift Studio",
  "Evening Luxe"
];

export const seedProducts = [
  {
    id: "seed-1",
    slug: "lumina-solitaire-necklace",
    name: "Lumina Solitaire Necklace",
    price: 2899,
    compareAt: 4199,
    badge: "Buy 1 Get 1",
    category: "Necklaces",
    collection: "Solitaire Edit",
    section: "top-styles",
    image: "/products/lumina-solitaire.png",
    description: "Rose-gold warmth with a sculpted mother-of-pearl silhouette and a diamond inspired centre point. Built to feel like a signature evening piece.",
    details: ["18K rose-gold finish", "Mother-of-pearl inspired inlay", "Statement pendant", "Gift-ready packaging"]
  },
  {
    id: "seed-2",
    slug: "pearl-fan-pendant",
    name: "Pearl Fan Pendant",
    price: 2599,
    compareAt: 3799,
    badge: "Top Rated",
    category: "Necklaces",
    collection: "Luna Pearl",
    section: "new-arrivals",
    image: "/products/pearl-fan.png",
    description: "A soft pearl-inspired fan pendant designed for romantic gifting and day-to-evening layering.",
    details: ["Warm neutral lustre", "Delicate chain", "Everyday luxe scale", "Water-resistant finish"]
  },
  {
    id: "seed-3",
    slug: "midnight-arc-bracelet",
    name: "Midnight Arc Bracelet",
    price: 2229,
    compareAt: 3184,
    badge: "Best Seller",
    category: "Bracelets",
    collection: "Demi Fine",
    section: "top-styles",
    image: "/products/midnight-arc.png",
    description: "A polished bracelet inspired by curved light trails and blue-hour styling.",
    details: ["Polished finish", "Adjustable clasp", "Layering-friendly", "Signature gift pouch"]
  },
  {
    id: "seed-4",
    slug: "rose-aura-hoops",
    name: "Rose Aura Hoops",
    price: 1999,
    compareAt: 2840,
    badge: "Only 5 Left",
    category: "Earrings",
    collection: "Evening Luxe",
    section: "editor-picks",
    image: "/products/rose-aura.png",
    description: "Evening hoops with delicate sparkle and a refined rose tint, styled for cocktails, bridal dinners and gifting.",
    details: ["Medium statement size", "Lightweight construction", "Soft blush metal tone", "Luxury case included"]
  },
  {
    id: "seed-5",
    slug: "celeste-drape-ring",
    name: "Celeste Drape Ring",
    price: 1749,
    compareAt: 2499,
    badge: "Gift Pick",
    category: "Rings",
    collection: "Demi Fine",
    section: "gifting",
    image: "/products/celeste-drape.png",
    description: "A softly sculpted ring designed to feel modern, minimal and quietly expensive.",
    details: ["Comfort fit", "Adjustable band", "Polished rose glow", "Gift note option"]
  },
  {
    id: "seed-6",
    slug: "eternal-gift-set",
    name: "Eternal Gift Set",
    price: 3499,
    compareAt: 4999,
    badge: "Ships in 24 Hours",
    category: "Gift Sets",
    collection: "Gift Studio",
    section: "gifting",
    image: "/products/eternal-gift.png",
    description: "A ready-to-gift pairing curated for birthdays, anniversaries and premium festive drops.",
    details: ["Curated two-piece pairing", "Premium sleeve box", "Fast dispatch", "Occasion card included"]
  }
];

export const journalPosts = [
  {
    id: "j1",
    title: "The midnight-blue jewellery edit",
    excerpt: "How to style rose gold against deep navy for a premium editorial look.",
    image: "/products/rose-aura.png"
  },
  {
    id: "j2",
    title: "How to build a gifting stack",
    excerpt: "From pendant to note card — a softer, more luxurious gifting journey.",
    image: "/products/eternal-gift.png"
  },
  {
    id: "j3",
    title: "Jewellery for love, not just occasions",
    excerpt: "Why everyday demi-fine pieces create stronger memory than one-time buys.",
    image: "/products/lumina-solitaire.png"
  }
];

export const collectionCards = [
  {
    title: "Demi Fine Signatures",
    subtitle: "Everyday polish with a slower luxury mood.",
    href: "/collections",
    image: "/products/midnight-arc.png"
  },
  {
    title: "Gift Studio",
    subtitle: "Ready-to-gift jewellery stories wrapped in soft blue and blush.",
    href: "/collections",
    image: "/products/eternal-gift.png"
  },
  {
    title: "Evening Luxe",
    subtitle: "Shimmer-led silhouettes for dinners, events and bridal edits.",
    href: "/collections",
    image: "/products/rose-aura.png"
  }
];
