import { img, vid } from "../utils/assets";
import type {
  NavLink,
  HeroSlide,
  Stat,
  SavingCard,
  CompareCard,
  Reel,
  Faq,
  Feature,
  FooterColumn,
} from "../types";

export const brand = { name: "LUMIÉR" };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
];

export const hero = {
  title: ["PURE", "GLOW"],
  subtitle:
    "Where purity meets performance, crafted to enhance your skin’s natural radiance and deliver a refined, luminous glow that feels effortlessly confident every day.",
  cta: "Explore Skincare",
  background: img("i7Vdpy6A06CxlWqFkQpALJZ87c.png"),
  jar: img("8Cx6f0x5or1C3ZIqzHmIRPm7OE.png"),
  slides: [
    { index: "01/03", title: "Advanced Brightening Renewal Cream", image: img("D83zTxp2Ekmw3C7e5FOVBztgffI.png") },
    { index: "02/03", title: "Pure Hydration Restoring Care Cream", image: img("A2oU8p250xQVRX3wZSFNxDAWcWA.png") },
    { index: "03/03", title: "Intensive Skin Renewal Therapy Cream", image: img("FdyUpMhZ0RAKQuX3TgGimSlonck.png") },
  ] as HeroSlide[],
};

export const stats: Stat[] = [
  { value: "100%", label: "Natural Ingredients", icon: "leaf" },
  { value: "12k+", label: "Happy Customers", icon: "smile" },
  { value: "100K", label: "Social Followers", icon: "instagram" },
  { value: "99%", label: "Customer Satisfaction", icon: "heart" },
];

export const savingCards: SavingCard[] = [
  {
    discount: "Flat 20% Discount",
    title: "Glow More, Spend Less",
    description: "Strengthen, smooth, and nourish your hair with botanical care.",
    cta: "Shop Now",
    image: img("IyYzkCSQ2NBxEaAs6YovgVUMjPM.png"),
    theme: "light",
  },
  {
    discount: "Flat 25% Discount",
    title: "Refresh. Repair. Glow.",
    description: "Discover skincare that brings out your best complexion.",
    cta: "Shop Now",
    image: img("Zux29VjawYur39ADTh1kC09yMx8.png"),
    theme: "dark",
  },
];

export const productsHeading = {
  title: "Skincare Products You’ll Love",
  description:
    "Explore our premium skincare collection designed to nourish, protect, and enhance your natural glow.",
  cta: "View More",
};

export const compare = {
  badge: "Skin Solutions",
  title: "Your Skin, Naturally Refined",
  description:
    "Dealing with redness, blemishes or irritation? Our gentle serum spray supports calmer, healthier looking skin every day.",
  before: img("WCUAf7VSoZ40YW8UTi1Xsnc2g.png"),
  after: img("jEmwHu9LC5EwrT4xi7qFeiF6jk.png"),
  cards: [
    { title: "Breakout Prone", description: "Excess oil or sweat buildup.", icon: "drop" },
    { title: "Redness Relief", description: "Inflamed and sensitive skin.", icon: "spark" },
    { title: "Hormonal Acne", description: "Deep, recurring pimples.", icon: "moon" },
    { title: "Cystic Spots", description: "Under-skin blemishes.", icon: "circle" },
  ] as CompareCard[],
};

export const reelsContent = {
  badge: "Beauty Moments",
  title: "Glow Reels – Featured Beauty Moments",
  description:
    "Watch and glow with LUMIÈR. From skincare rituals to behind-the-scenes moments - press play and discover real beauty in motion.",
  reels: [
    { id: "r1", video: vid("k2E9UP34QKG9LHDS8MLF4NsEI3E.mp4") },
    { id: "r2", video: vid("OEHZFE3PI9Yx8BylQhQzXMtCSA.mp4") },
    { id: "r3", video: vid("d2uBJBkNPdim6FZ0ticvWWsGnCg.mp4") },
    { id: "r4", video: vid("Gq51E9s73cEYTX2JkgRHtW6qRQ.mp4") },
    { id: "r5", video: vid("uQzQNJJkjriVff9s1gcgpswgjZ8.mp4") },
    { id: "r6", video: vid("MLWPbW1dUQawJLhhun3dBwpgJak.mp4") },
  ] as Reel[],
};

export const reviewsHeading = {
  title: "Customer Review",
  description: "Here’s what some of our customers say about their experience.",
};

export const faqContent = {
  title: "FAQs",
  description:
    "We believe in clarity and transparency. Here are answers to the most common questions about our skincare.",
  faqs: [
    {
      question: "Are LUMIER products suitable for sensitive skin?",
      answer: "Yes, all LUMIER products are formulated to be gentle and suitable for sensitive skin.",
    },
    {
      question: "Are your products cruelty-free and vegan?",
      answer: "Absolutely. Every LUMIER product is 100% cruelty-free and made with vegan-friendly ingredients.",
    },
    {
      question: "How soon will I see results from your acne products?",
      answer: "Most customers notice visible improvements within a few days, with best results after consistent use.",
    },
    {
      question: "Can I use your products during pregnancy?",
      answer: "Many of our products are pregnancy-safe, but we recommend consulting your doctor before use.",
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we offer reliable worldwide shipping on every order you place.",
    },
    {
      question: "Where are LUMIER products made?",
      answer: "Our products are thoughtfully crafted and made with carefully sourced, premium ingredients.",
    },
  ] as Faq[],
  contact: {
    title: "You have different questions?",
    description: "Our team will answer all your questions. We ensure a quick response.",
    cta: "Contact Us",
  },
};

export const cta = {
  title: "Subscribe for glowing skin tips, exclusive offers & updates.",
  placeholder: "name@email.com",
  button: "Subscribe",
  image: img("2VjhUiEmAwSIpOBScYdMHCzZy3w.png"),
  features: [
    { title: "Global Shipping", description: "Reliable worldwide delivery service for every order you place", icon: "globe" },
    { title: "Skincare Guidance", description: "Expert skincare advice and guidance whenever you need it", icon: "chat" },
    { title: "Safe Checkout", description: "Safe and protected payment process for every order placed", icon: "shield" },
    { title: "Member Benefits", description: "Earn exclusive perks and special benefits with every purchase", icon: "gift" },
  ] as Feature[],
};

export const footer = {
  wordmark: img("jBpSuOGKCiQusKiyxUXIIDTI0.png"),
  about:
    "At Lumier, we blend nature and advanced skincare science to craft products that nourish, restore, and reveal your skin’s natural glow.",
  columns: [
    { title: "Explore", links: [{ label: "Home", href: "#home" }, { label: "Location", href: "#" }, { label: "Benefits", href: "#" }] },
    { title: "Company Info", links: [{ label: "About Us", href: "#" }, { label: "Contact Us", href: "#" }, { label: "Get Template", href: "#" }] },
  ] as FooterColumn[],
  social: [
    { label: "X", href: "https://x.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ] as NavLink[],
  credit: { by: "Designed by", name: "TechUptodate", legal: "Privacy Policy" },
};
