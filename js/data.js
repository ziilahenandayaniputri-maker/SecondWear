// SecondWear E-commerce Dummy Database

// Dynamic SVG Generator for Aesthetic Fashion Placeholders
function generateAestheticPlaceholder(name, category, colorSeed) {
  const colors = [
    { bg: "#F3ECE0", border: "#D4C5B3", accent: "#8C6239", text: "#734F2C" },
    { bg: "#FAF6F0", border: "#E5DEC9", accent: "#B08D6C", text: "#8C6239" },
    { bg: "#EFE4D6", border: "#CDBFA8", accent: "#8C6239", text: "#5C3E21" },
    { bg: "#E5DEC9", border: "#C6B59D", accent: "#734F2C", text: "#3E2A18" },
    { bg: "#EAF2EC", border: "#BCD0C4", accent: "#3F5E4D", text: "#223E30" },
    { bg: "#E8F4F8", border: "#B4CEDB", accent: "#2A6F97", text: "#1A4D6C" }
  ];
  
  const c = colors[colorSeed % colors.length];
  
  // Icon outline representations based on category
  let iconSvg = "";
  if (category === "jacket" || category === "hoodie" || category === "sweater") {
    iconSvg = `<path d="M20 70 L35 45 L50 40 L65 40 L80 45 L95 70 L85 90 L75 80 L75 160 L45 160 L45 80 L35 90 Z" fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
               <path d="M50 40 L60 60 L70 40" fill="none" stroke="${c.accent}" stroke-width="2" />`;
  } else if (category === "shirt" || category === "t-shirt") {
    iconSvg = `<path d="M25 60 L40 45 L52 40 L68 40 L80 45 L95 60 L85 75 L73 70 L73 155 L47 155 L47 70 L35 75 Z" fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
               <line x1="60" y1="40" x2="60" y2="155" stroke="${c.accent}" stroke-width="1.5" stroke-dasharray="3,3"/>`;
  } else if (category === "jeans") {
    iconSvg = `<path d="M40 40 L80 40 L88 150 L62 150 L60 90 L58 150 L32 150 Z" fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linejoin="round"/>
               <path d="M40 60 L80 60 M50 40 L50 60 M70 40 L70 60" stroke="${c.accent}" stroke-width="1.5"/>`;
  } else if (category === "dress") {
    iconSvg = `<path d="M48 40 L72 40 L85 90 L95 160 L25 160 L35 90 Z" fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linejoin="round"/>
               <path d="M48 40 C52 50, 68 50, 72 40" fill="none" stroke="${c.accent}" stroke-width="2"/>`;
  } else { // accessories
    iconSvg = `<rect x="35" y="60" width="50" height="45" rx="6" fill="none" stroke="${c.accent}" stroke-width="2.5"/>
               <path d="M45 60 C45 40, 75 40, 75 60" fill="none" stroke="${c.accent}" stroke-width="2.5"/>`;
  }

  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200" width="100%" height="100%">
      <rect width="120" height="200" fill="${c.bg}"/>
      <rect x="6" y="6" width="108" height="188" fill="none" stroke="${c.border}" stroke-width="1"/>
      <g transform="translate(0, 10)">
        ${iconSvg}
      </g>
      <text x="60" y="170" font-family="Playfair Display, Georgia, serif" font-weight="600" font-size="7" fill="${c.text}" text-anchor="middle" letter-spacing="0.5">${name.toUpperCase()}</text>
      <text x="60" y="182" font-family="Inter, sans-serif" font-weight="500" font-size="6" fill="${c.accent}" text-anchor="middle" letter-spacing="1">${category.toUpperCase()}</text>
    </svg>
  `.trim();
  
  return "data:image/svg+xml;utf8," + encodeURIComponent(svgStr);
}

const RAY_BAN_POOL = [
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80"
];

const TIMBERLAND_POOL = [
  "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80"
];

const LEVIS_POOL = [
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80"
];

const NIKE_POOL = [
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80"
];

const ADIDAS_POOL = [
  "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80"
];

const SHOULDER_BAG_POOL = [
  "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
];

const JACKET_POOL = [
  "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80"
];

const HOODIE_POOL = [
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1609743522653-52354461eb27?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80"
];

const JEANS_POOL = [
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=600&q=80"
];

const SHIRT_POOL = [
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=600&q=80"
];

const T_SHIRT_POOL = [
  "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
];

const SWEATER_POOL = [
  "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80"
];

const DRESS_POOL = [
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80"
];

const ACCESSORIES_POOL = [
  "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
];

const FALLBACK_GENERAL_POOL = [
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
];

const INITIAL_PRODUCT_MAP = {
  "prod-001": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
  "prod-002": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  "prod-003": "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
  "prod-004": "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80",
  "prod-005": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
  "prod-006": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
  "prod-007": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
  "prod-008": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
  "prod-009": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
  "prod-010": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
  "prod-011": "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
  "prod-012": "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
  "prod-013": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
  "prod-014": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  "prod-015": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  "prod-016": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  "prod-017": "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80",
  "prod-018": "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80",
  "prod-019": "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80",
  "prod-020": "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=600&q=80",
  "prod-021": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
  "prod-022": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
  "prod-023": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
  "prod-024": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
  "prod-025": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  "prod-026": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  "prod-027": "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=600&q=80",
  "prod-028": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
  "prod-029": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
  "prod-030": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80"
};

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getRealisticFallbackImage(brand, category, name, id = "") {
  const b = (brand || "").toLowerCase().trim();
  const c = (category || "").toLowerCase().trim();
  const n = (name || "").toLowerCase().trim();
  const targetId = (id || "").trim();

  if (targetId && INITIAL_PRODUCT_MAP[targetId]) {
    return INITIAL_PRODUCT_MAP[targetId];
  }

  const seed = hashString(b + "_" + c + "_" + n + "_" + targetId);

  // 1. Match Product Brand + Product Name
  if (b.includes("ray-ban") || b.includes("rayban") || n.includes("ray-ban") || n.includes("rayban") || n.includes("sunglasses") || n.includes("glasses")) {
    return RAY_BAN_POOL[seed % RAY_BAN_POOL.length];
  }
  if (b.includes("timberland") || n.includes("timberland") || n.includes("boots")) {
    return TIMBERLAND_POOL[seed % TIMBERLAND_POOL.length];
  }
  if (n.includes("canvas shoulder bag") || n.includes("shoulder bag") || n.includes("canvas bag") || n.includes("tote bag") || n.includes("tote")) {
    return SHOULDER_BAG_POOL[seed % SHOULDER_BAG_POOL.length];
  }
  if ((b.includes("levi's") || b.includes("levis")) && (n.includes("jeans") || n.includes("denim") || n.includes("501") || n.includes("jacket"))) {
    return LEVIS_POOL[seed % LEVIS_POOL.length];
  }
  if (b.includes("nike") && (n.includes("windbreaker") || n.includes("jacket") || n.includes("hoodie") || n.includes("sneaker") || n.includes("shoes"))) {
    return NIKE_POOL[seed % NIKE_POOL.length];
  }
  if (b.includes("adidas") && (n.includes("sweater") || n.includes("crewneck") || n.includes("jacket") || n.includes("hoodie"))) {
    return ADIDAS_POOL[seed % ADIDAS_POOL.length];
  }

  // 2. Match Product Brand + Category
  if (b.includes("ray-ban") || b.includes("rayban")) {
    return RAY_BAN_POOL[seed % RAY_BAN_POOL.length];
  }
  if (b.includes("timberland")) {
    return TIMBERLAND_POOL[seed % TIMBERLAND_POOL.length];
  }
  if (b.includes("levi's") || b.includes("levis")) {
    return LEVIS_POOL[seed % LEVIS_POOL.length];
  }
  if (b.includes("nike")) {
    return NIKE_POOL[seed % NIKE_POOL.length];
  }
  if (b.includes("adidas")) {
    return ADIDAS_POOL[seed % ADIDAS_POOL.length];
  }

  // 3. Fallback to Category Placeholder
  if (c.includes("jacket")) {
    return JACKET_POOL[seed % JACKET_POOL.length];
  }
  if (c.includes("hoodie")) {
    return HOODIE_POOL[seed % HOODIE_POOL.length];
  }
  if (c.includes("jeans") || n.includes("jeans") || n.includes("denim")) {
    return JEANS_POOL[seed % JEANS_POOL.length];
  }
  if (c.includes("shirt") && !c.includes("t-shirt")) {
    return SHIRT_POOL[seed % SHIRT_POOL.length];
  }
  if (c.includes("t-shirt") || c.includes("tee")) {
    return T_SHIRT_POOL[seed % T_SHIRT_POOL.length];
  }
  if (c.includes("sweater")) {
    return SWEATER_POOL[seed % SWEATER_POOL.length];
  }
  if (c.includes("dress")) {
    return DRESS_POOL[seed % DRESS_POOL.length];
  }
  if (c.includes("accessories") || n.includes("hat") || n.includes("beanie") || n.includes("ring") || n.includes("watch") || n.includes("belt")) {
    if (n.includes("watch") || b.includes("seiko")) {
      return "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80";
    }
    if (n.includes("ring") || n.includes("jewel") || n.includes("necklace")) {
      return "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80";
    }
    if (n.includes("beanie")) {
      return "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80";
    }
    if (n.includes("bucket hat")) {
      return "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=600&q=80";
    }
    return ACCESSORIES_POOL[seed % ACCESSORIES_POOL.length];
  }

  return FALLBACK_GENERAL_POOL[seed % FALLBACK_GENERAL_POOL.length];
}

function sanitizeProduct(p, idx = 0) {
  const id = p.id || `prod-gen-${Math.random().toString(36).substr(2, 9)}`;
  const name = p.name || "Aesthetic Thrift Item";
  const price = Number(p.price) || 0;
  const category = p.category || "accessories";
  const size = p.size || "All Size";
  const condition = p.condition || "9/10";
  const stock = typeof p.stock === "number" ? p.stock : 5;
  const label = p.label || p.brand || "No Brand";
  const brand = p.brand || p.label || "No Brand";
  
  const vibe = p.vibe || "casual"; // streetwear | vintage | luxury | minimal | casual
  const rarity = p.rarity || "common"; // common | rare | limited
  
  let badge = "NONE";
  if (p.badge) {
    const bUpper = p.badge.toUpperCase();
    if (["NEW", "HOT", "RARE"].includes(bUpper)) {
      badge = bUpper;
    } else if (bUpper === "BESTSELLER" || bUpper === "LOW STOCK" || bUpper === "LOW_STOCK") {
      badge = "HOT";
    } else if (bUpper === "BUDGET FRIENDLY" || bUpper === "BUDGET_FRIENDLY") {
      badge = "NEW";
    } else {
      badge = "NONE";
    }
  }
  
  const highlight = typeof p.highlight === "boolean" ? p.highlight : false;
  const description_short = p.description_short || (p.description ? p.description.split(".")[0] + "." : "Curated vintage item.");
  const description = p.description || p.description_short || "No description provided.";
  
  const fallbackImage = getRealisticFallbackImage(brand, category, name, id);
  let image = p.image;
  // Force reset initial products (prod-001 to prod-030) to their correct unique handpicked images
  const isInitialProduct = id && id.startsWith("prod-") && !isNaN(id.split("-")[1]) && Number(id.split("-")[1]) <= 30;
  if (!image || image.trim() === "" || image.startsWith("data:image/svg+xml") || isInitialProduct) {
    image = fallbackImage;
  }

  const approved = p.approved !== false;

  return {
    id,
    name,
    price,
    category,
    size,
    condition,
    stock,
    label,
    brand,
    vibe,
    rarity,
    badge,
    highlight,
    description_short,
    description,
    image,
    approved
  };
}

const INITIAL_PRODUCTS = [
  // Jackets
  {
    id: "prod-001",
    name: "Vintage Denim Jacket",
    price: 150000,
    category: "jacket",
    size: "M",
    condition: "9/10",
    stock: 5,
    label: "Vintage",
    brand: "Levi's",
    vibe: "vintage",
    rarity: "rare",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "A classic 90s staple featuring authentic fading and double-pocket tailoring.",
    description: "Classic 90s vintage denim jacket. Features heavy-duty raw denim with authentic natural fading, metal buttons, and a double-pocket front. Ideal for a relaxed layering look."
  },
  {
    id: "prod-002",
    name: "Classic Leather Bomber",
    price: 250000,
    category: "jacket",
    size: "L",
    condition: "8.5/10",
    stock: 2,
    label: "Vintage",
    brand: "Vintage Leather",
    vibe: "vintage",
    rarity: "limited",
    badge: "HOT",
    highlight: true,
    image: "",
    description_short: "Timeless aviator styling in supple distressed leather.",
    description: "Premium brown leather bomber jacket with comfortable rib-knit collar, cuffs, and hem. Relive the timeless classic style of flight jackets."
  },
  {
    id: "prod-003",
    name: "Corduroy Worker Jacket",
    price: 135000,
    category: "jacket",
    size: "M",
    condition: "9.5/10",
    stock: 7,
    label: "Brand Lokal",
    brand: "Lokal Co.",
    vibe: "streetwear",
    rarity: "common",
    badge: "NEW",
    highlight: false,
    image: "",
    description_short: "Fine-wale corduroy utility layer with durable double-needle stitching.",
    description: "Deep tan corduroy jacket crafted by a local boutique brand. Offers a neat structure, warm cotton lining, and convenient internal pockets."
  },
  {
    id: "prod-004",
    name: "Vintage Windbreaker Sport",
    price: 110000,
    category: "jacket",
    size: "S",
    condition: "8/10",
    stock: 4,
    label: "Preloved",
    brand: "Nike Retro",
    vibe: "streetwear",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Bold retro colorblocking meet lightweight performance weather-proofing.",
    description: "Retro colorblock athletic windbreaker. High-collar silhouette with waterproof fabric. Light, comfy, and perfect for streetwear vibes."
  },
  
  // Hoodies
  {
    id: "prod-005",
    name: "Oversized Vintage Hoodie",
    price: 120000,
    category: "hoodie",
    size: "XL",
    condition: "9/10",
    stock: 12,
    label: "No Brand",
    brand: "Champion",
    vibe: "casual",
    rarity: "common",
    badge: "HOT",
    highlight: false,
    image: "",
    description_short: "Heavyweight cotton fleece with a relaxed collegiate drape.",
    description: "Super soft heavy cotton fleece hoodie. Slightly washed dark grey tone, vintage fit with kangaroo pocket. Perfect casual daywear."
  },
  {
    id: "prod-006",
    name: "Retro Graphic Hoodie",
    price: 130000,
    category: "hoodie",
    size: "L",
    condition: "9.5/10",
    stock: 6,
    label: "Preloved",
    brand: "Retro Outfitters",
    vibe: "streetwear",
    rarity: "common",
    badge: "NEW",
    highlight: false,
    image: "",
    description_short: "Bold college lettering in a soft-washed streetwear fit.",
    description: "Features a vintage collegiate typography design on the chest. Thick material with a soft interior lining."
  },
  {
    id: "prod-007",
    name: "Local Brand Patchwork Hoodie",
    price: 165000,
    category: "hoodie",
    size: "M",
    condition: "10/10",
    stock: 3,
    label: "Brand Lokal",
    brand: "Maternal Disaster",
    vibe: "streetwear",
    rarity: "rare",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "Reconstructed heavyweight panels for an edgy visual identity.",
    description: "Limited edition piece with artistic patchwork sleeve panels. Heavyweight cotton weave with custom metal eyelets."
  },
  
  // Shirts
  {
    id: "prod-008",
    name: "Retro Striped Shirt",
    price: 75000,
    category: "shirt",
    size: "M",
    condition: "9/10",
    stock: 8,
    label: "Vintage",
    brand: "Polo Ralph Lauren",
    vibe: "vintage",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Earth-toned vertical stripe structure in breathable cotton.",
    description: "Vertically striped button-down cotton shirt with earth-toned color palettes. Light, breathable, and fits both casual and semi-formal styles."
  },
  {
    id: "prod-009",
    name: "Vintage Plaid Flannel",
    price: 85000,
    category: "shirt",
    size: "L",
    condition: "8.5/10",
    stock: 4,
    label: "Preloved",
    brand: "Stussy",
    vibe: "streetwear",
    rarity: "common",
    badge: "HOT",
    highlight: false,
    image: "",
    description_short: "Soft-brushed burgundy check layer perfect for casual skater styles.",
    description: "Classic soft-brushed flannel shirt in rich burgundy and green checks. Warm enough for cool evenings and double-stitched for longevity."
  },
  {
    id: "prod-010",
    name: "Aesthetic Linen Shirt",
    price: 95000,
    category: "shirt",
    size: "S",
    condition: "9/10",
    stock: 10,
    label: "No Brand",
    brand: "Uniqlo",
    vibe: "minimal",
    rarity: "common",
    badge: "NEW",
    highlight: false,
    image: "",
    description_short: "Pure organic off-white linen featuring a clean relaxed band collar.",
    description: "Off-white pure linen shirt. Features a relaxed band collar and coconut shell buttons. Perfect for tropical or beach aesthetic moodboards."
  },
  {
    id: "prod-011",
    name: "Cuban Collar Retro Shirt",
    price: 80000,
    category: "shirt",
    size: "XL",
    condition: "9/10",
    stock: 3,
    label: "Vintage",
    brand: "Zara",
    vibe: "casual",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Silky rayon camp-collar styling with painted botanic details.",
    description: "Silky soft rayon shirt with a vintage camp/Cuban collar. Features hand-painted neutral botanic motifs."
  },

  // T-shirts
  {
    id: "prod-012",
    name: "90s Graphic Band Tee",
    price: 65000,
    category: "t-shirt",
    size: "L",
    condition: "8/10",
    stock: 6,
    label: "Vintage",
    brand: "Nirvana Official",
    vibe: "vintage",
    rarity: "rare",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "Single-stitch distressed band tee with original 90s grunge artwork.",
    description: "Washed out vintage t-shirt featuring classic rock graphics. Distressed collar edge and single-stitch hem detail for the real vintage look."
  },
  {
    id: "prod-013",
    name: "Minimalist Cream Tee",
    price: 35000,
    category: "t-shirt",
    size: "M",
    condition: "9.5/10",
    stock: 15,
    label: "No Brand",
    brand: "Muji",
    vibe: "minimal",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Ultra-clean heavyweight organic cotton drop-shoulder boxy tee.",
    description: "Heavyweight boxy-fit plain cotton tee in rich cream hue. Holds its shape well and matches with any denim."
  },
  {
    id: "prod-014",
    name: "Local Brand Oversized Tee",
    price: 55000,
    category: "t-shirt",
    size: "XL",
    condition: "10/10",
    stock: 9,
    label: "Brand Lokal",
    brand: "Kamengski",
    vibe: "streetwear",
    rarity: "common",
    badge: "NEW",
    highlight: false,
    image: "",
    description_short: "Quirky local design in a premium thick combed cotton weave.",
    description: "Drop shoulder silhouette tee with embroidered minimalist slogan. Made of premium 24s combed cotton."
  },

  // Jeans
  {
    id: "prod-015",
    name: "Vintage Levi's 501 Denim",
    price: 180000,
    category: "jeans",
    size: "30",
    condition: "8.5/10",
    stock: 1,
    label: "Vintage",
    brand: "Levi's",
    vibe: "vintage",
    rarity: "limited",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "Original red-tab straight fit jeans with authentic vintage washing.",
    description: "Authentic vintage Levi's straight fit jeans. Classic light wash denim with beautiful fading patterns and strong rivets."
  },
  {
    id: "prod-016",
    name: "Wide-Leg Carpenter Jeans",
    price: 145000,
    category: "jeans",
    size: "32",
    condition: "9/10",
    stock: 5,
    label: "Preloved",
    brand: "Carhartt WIP",
    vibe: "streetwear",
    rarity: "common",
    badge: "HOT",
    highlight: false,
    image: "",
    description_short: "Durable duck canvas utility pants with classic tool pocket accents.",
    description: "Comfortable wide-leg fit jeans with classic hammer loop and utility pockets. A perfect pick for vintage streetwear outfits."
  },
  {
    id: "prod-017",
    name: "Black Slim Vintage Denim",
    price: 120000,
    category: "jeans",
    size: "28",
    condition: "9.5/10",
    stock: 4,
    label: "Preloved",
    brand: "Lee",
    vibe: "casual",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Faded black slim-straight jeans with a rugged rockstar fit.",
    description: "Washed black slim-straight denim with mid rise waist. Slightly faded knees, giving a neat rockstar aesthetic."
  },

  // Sweaters
  {
    id: "prod-018",
    name: "Retro Knit Sweater",
    price: 125000,
    category: "sweater",
    size: "L",
    condition: "9/10",
    stock: 6,
    label: "Vintage",
    brand: "Gap Vintage",
    vibe: "vintage",
    rarity: "common",
    badge: "HOT",
    highlight: false,
    image: "",
    description_short: "Chunky textured earth-tone knit sweater offering warm nostalgic comfort.",
    description: "Beautifully patterned knit sweater with warm earthy hues. Thick wool-acrylic blend to keep you cozy and stylish."
  },
  {
    id: "prod-019",
    name: "Classic Cable Knit Sweater",
    price: 140000,
    category: "sweater",
    size: "M",
    condition: "9.5/10",
    stock: 3,
    label: "Vintage",
    brand: "Tommy Hilfiger",
    vibe: "luxury",
    rarity: "rare",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "Old Money aesthetic cable weave in premium cream white cotton.",
    description: "Cream white cable knit sweater. Perfect for the elegant 'Old Money' look. Hand-knitted feel."
  },
  {
    id: "prod-020",
    name: "Crewneck Vintage Sweater",
    price: 90000,
    category: "sweater",
    size: "S",
    condition: "8.5/10",
    stock: 8,
    label: "Preloved",
    brand: "Adidas",
    vibe: "casual",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Rich forest green crewneck fleece with classic embroidered logo.",
    description: "Vintage sports crewneck in washed forest green. Comfortable fleece cotton blend, ready for daily college wear."
  },

  // Dresses
  {
    id: "prod-021",
    name: "Cottagecore Vintage Dress",
    price: 160000,
    category: "dress",
    size: "S",
    condition: "9.5/10",
    stock: 2,
    label: "Vintage",
    brand: "Gunne Sax",
    vibe: "vintage",
    rarity: "limited",
    badge: "RARE",
    highlight: true,
    image: "",
    description_short: "Exquisite floral lace vintage dress with corset details.",
    description: "Fairy-like cottagecore floral dress. Offers puff sleeves, structured corset-like waist tie, and a flowy midi skirt."
  },
  {
    id: "prod-022",
    name: "Classic Slip Silk Dress",
    price: 130000,
    category: "dress",
    size: "M",
    condition: "9/10",
    stock: 5,
    label: "Preloved",
    brand: "Silk Society",
    vibe: "luxury",
    rarity: "common",
    badge: "HOT",
    highlight: false,
    image: "",
    description_short: "Sleek champagne-toned pure satin slip drape for elegant nights.",
    description: "Elegant champagne-toned silk-satin slip dress. Adjustable spaghetti straps and beautiful drape. Perfect for night looks."
  },
  {
    id: "prod-023",
    name: "Retro Polka Dot Dress",
    price: 110000,
    category: "dress",
    size: "L",
    condition: "8.5/10",
    stock: 4,
    label: "Vintage",
    brand: "Vintage Boutique",
    vibe: "vintage",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Flirty A-line sweetheart neck dress in retro monochrome prints.",
    description: "A-line silhouette retro black dress with white polka dots. Sweetheart neck outline and breathable light cotton construct."
  },

  // Accessories
  {
    id: "prod-024",
    name: "Canvas Shoulder Bag",
    price: 45000,
    category: "accessories",
    size: "All Size",
    condition: "10/10",
    stock: 18,
    label: "Brand Lokal",
    brand: "Lokal Goods",
    vibe: "minimal",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Heavy utility canvas shoulder tote with clean compartmental styling.",
    description: "Sturdy multi-pocket utility canvas tote bag in olive green. Heavy canvas material with a zipper closure. Fits up to a 15-inch laptop."
  },
  {
    id: "prod-025",
    name: "Vintage Leather Belt",
    price: 30000,
    category: "accessories",
    size: "100cm",
    condition: "9/10",
    stock: 20,
    label: "Vintage",
    brand: "Timberland",
    vibe: "vintage",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Cognac brown thick saddle leather strap with solid brass buckle.",
    description: "Thick genuine leather belt in dark cognac brown with an authentic solid brass buckle. A small detail that completes any vintage style."
  },
  {
    id: "prod-026",
    name: "90s Oval Sunglasses",
    price: 25000,
    category: "accessories",
    size: "One Size",
    condition: "10/10",
    stock: 25,
    label: "No Brand",
    brand: "Ray-Ban",
    vibe: "streetwear",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Retro tortoiseshell oval frames with UV400 dark protective lenses.",
    description: "Tortoiseshell frame retro sunglasses with UV400 protective dark lenses. Instantly adds a cool, vintage character to any outfit."
  },
  {
    id: "prod-027",
    name: "Corduroy Bucket Hat",
    price: 35000,
    category: "accessories",
    size: "M",
    condition: "9.5/10",
    stock: 12,
    label: "Brand Lokal",
    brand: "Lokal Hatco",
    vibe: "casual",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Comfortable soft corduroy profile hat with a cozy unstructured brim.",
    description: "Soft corduroy bucket hat in warm brown. Minimalist embroidery and comfortable inner sweatband."
  },
  {
    id: "prod-028",
    name: "Silver Vintage Ring Set",
    price: 20000,
    category: "accessories",
    size: "Adjustable",
    condition: "10/10",
    stock: 15,
    label: "No Brand",
    brand: "No Brand",
    vibe: "minimal",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Set of 4 antique silver alloy rings featuring textured gothic carvings.",
    description: "Set of 4 antique silver finish rings with engraved gothic and boho textures. Durable metal alloy structure."
  },
  {
    id: "prod-029",
    name: "Retro Leather Watch",
    price: 150000,
    category: "accessories",
    size: "Adjustable",
    condition: "9/10",
    stock: 3,
    label: "Vintage",
    brand: "Seiko",
    vibe: "luxury",
    rarity: "rare",
    badge: "NEW",
    highlight: true,
    image: "",
    description_short: "Square gold-cased dial with black roman numerals and leather strap.",
    description: "Vintage gold-toned square case watch with a textured black leather strap. Roman numeral dial for absolute vintage elegance."
  },
  {
    id: "prod-030",
    name: "Chunky Knit Beanie",
    price: 40000,
    category: "accessories",
    size: "Stretch",
    condition: "10/10",
    stock: 10,
    label: "No Brand",
    brand: "Uniqlo U",
    vibe: "minimal",
    rarity: "common",
    badge: "NONE",
    highlight: false,
    image: "",
    description_short: "Thick knit woolen beanie in warm soft cream with foldover cuff.",
    description: "Cream chunky knit warm beanie. Soft yarn construction with a thick foldover cuff."
  }
];

// Sanitize products and initialize images dynamically
INITIAL_PRODUCTS.forEach((prod, idx) => {
  const sanitized = sanitizeProduct(prod, idx + 1);
  Object.assign(prod, sanitized);
});

function getAlternativeThumb(category, index, mainImage) {
  const c = (category || "").toLowerCase();
  const thumbsMap = {
    jacket: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80"
    ],
    hoodie: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80"
    ],
    jeans: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80"
    ],
    shirt: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80"
    ],
    "t-shirt": [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
    ],
    sweater: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80"
    ],
    dress: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"
    ],
    accessories: [
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
    ]
  };
  
  const list = thumbsMap[c] || thumbsMap["accessories"];
  const filteredList = list.filter(url => url !== mainImage);
  const fallbackList = filteredList.length > 0 ? filteredList : list;
  return fallbackList[index % fallbackList.length];
}


const STYLE_INSPIRATIONS = [
  {
    id: "old-money",
    name: "Old Money Aesthetic",
    tag: "Old Money",
    desc: "Elegant, timeless luxury. Defined by clean tailoring, cable knits, linen shirts, and neutral beige/white tones. Emphasizes understatement and high-quality vintage fabrics.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=300&q=80"
    ],
    productIds: ["prod-019", "prod-010", "prod-029", "prod-025"]
  },
  {
    id: "vintage-streetwear",
    name: "Vintage Streetwear",
    tag: "Vintage Streetwear",
    desc: "A bold fusion of retro sportswear and utility style. Think graphic tees, denim jackets, cargo pants, bomber jackets, and casual bucket hats for that relaxed daily cool.",
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=80"
    ],
    productIds: ["prod-001", "prod-012", "prod-016", "prod-024"]
  },
  {
    id: "90s-fashion",
    name: "90s Grunge & Casual",
    tag: "90s Fashion",
    desc: "Unapologetic retro flannel layering, denim overalls, raw wash straight fit jeans, and dark circular shades. Comfortable, rebellious, and deeply stylish.",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=80"
    ],
    productIds: ["prod-009", "prod-015", "prod-026", "prod-018"]
  },
  {
    id: "y2k-aesthetic",
    name: "Y2K Aesthetic",
    tag: "Y2K Aesthetic",
    desc: "Bright accents, metallic hints, silk slip dresses, oval tortoiseshell shades, crop tops, and streetwear accessories. Bold, retro-futuristic, and youth-culture inspired.",
    images: [
      "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=300&q=80"
    ],
    productIds: ["prod-022", "prod-026", "prod-028", "prod-005"]
  },
  {
    id: "korean-casual",
    name: "Korean Casual Style",
    tag: "Korean Casual",
    desc: "Clean silhouettes, soft pastel or beige tones, oversized cozy hoodies, boxy solid tees, cargo pants, and simple canvas shoulder bags. Effortless student charm.",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=300&q=80",
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=300&q=80"
    ],
    productIds: ["prod-005", "prod-013", "prod-024", "prod-027"]
  }
];

const TESTIMONIALS = [
  {
    id: "test-001",
    name: "Dinda A.",
    role: "Mahasiswa UI",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    stars: 5,
    quote: "Barangnya bagus banget, sesuai foto! Packing rapi dan wangi. Pengiriman ke kosan cepet banget, harganya mahasiswa-friendly!"
  },
  {
    id: "test-002",
    name: "Rizky H.",
    role: "Pelajar SMA",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    stars: 5,
    quote: "Harga terjangkau tapi kualitas juara. SecondWear terbaik! Dapet hoodie vintage inceran dengan kondisi 9/10, keren parah."
  },
  {
    id: "test-003",
    name: "Salsa B.",
    role: "Mahasiswa ITB",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
    stars: 5,
    quote: "Udah langganan beli di sini, selalu puas setiap order. Kategori Vintage Jackets-nya lengkap dan semuanya bersih pas dateng."
  }
];

const CATEGORIES = [
  { id: "jacket", name: "Vintage Jackets", count: 4, cover: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80" },
  { id: "jeans", name: "Denim Collection", count: 3, cover: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=300&q=80" },
  { id: "shirt", name: "Retro Shirts", count: 4, cover: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80" },
  { id: "sweater", name: "Sweaters", count: 3, cover: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=300&q=80" },
  { id: "hoodie", name: "Hoodies", count: 3, cover: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=300&q=80" },
  { id: "t-shirt", name: "T-Shirts", count: 3, cover: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80" },
  { id: "dress", name: "Dresses", count: 3, cover: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80" },
  { id: "accessories", name: "Accessories", count: 7, cover: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=300&q=80" }
];
