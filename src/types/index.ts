export interface NavLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  index: string; // "01/03"
  title: string;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: "leaf" | "smile" | "instagram" | "heart";
}

export interface SavingCard {
  discount: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  theme: "light" | "dark";
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
}

export interface CompareCard {
  title: string;
  description: string;
  icon: "drop" | "spark" | "moon" | "circle";
}

export interface Reel {
  id: string;
  video: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  avatar: string;
  rating: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: "globe" | "chat" | "shield" | "gift";
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
