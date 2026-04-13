export const BRAND_NAME = "KRYPT";

export const HERO_CONTENT = {
  headline: "EL FUTURO ES AHORA.",
  subheadline: "Estética industrial, diseño disruptivo y exclusividad radical. Krypt no es solo ropa, es una declaración de guerra contra lo convencional.",
  cta: "EXPLORAR DROP 01",
};

export const SOCIAL_PROOF = [
  { name: "VOGUE", logo: "VOGUE" },
  { name: "HYPEBEAST", logo: "HYPEBEAST" },
  { name: "COMPLEX", logo: "COMPLEX" },
  { name: "DAZED", logo: "DAZED" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "CYBER-SHELL V1",
    price: "189.00",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800",
    tag: "BESTSELLER",
    category: "JACKETS",
  },
  {
    id: 2,
    name: "INDUSTRIAL CARGO",
    price: "145.00",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
    tag: "NEW DROP",
    category: "PANTS",
  },
  {
    id: 3,
    name: "NEON MASK HOODIE",
    price: "120.00",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
    tag: "LIMITED",
    category: "HOODIES",
  },
  {
    id: 4,
    name: "KRYPT TECH-TEE",
    price: "65.00",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800",
    tag: "ESSENTIAL",
    category: "T-SHIRTS",
  },
];

export const CATEGORIES = ["JACKETS", "PANTS", "HOODIES", "T-SHIRTS"];

export const LIMITED_DROP = {
  title: "LIMITED DROP: 002",
  description: "Solo 50 unidades disponibles. Una vez que el contador llegue a cero, este diseño desaparecerá para siempre.",
  endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days from now
};

export const NEWSLETTER = {
  title: "ÚNETE A LA RESISTENCIA",
  description: "Suscríbete para acceso anticipado a drops exclusivos y un 15% de descuento en tu primera orden.",
  placeholder: "TU_EMAIL@KRYPT.COM",
  cta: "SUSCRIBIRSE",
};

export const FOOTER = {
  links: [
    { label: "SHOP", href: "#" },
    { label: "LOOKBOOK", href: "#" },
    { label: "ARCHIVE", href: "#" },
    { label: "CONTACT", href: "#" },
  ],
  legal: [
    { label: "PRIVACY POLICY", href: "#" },
    { label: "TERMS OF SERVICE", href: "#" },
    { label: "SHIPPING", href: "#" },
  ],
  social: ["INSTAGRAM", "TWITTER", "DISCORD"],
};
