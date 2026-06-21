import { img } from "../utils/assets";
import type { Product } from "../types";

export const products: Product[] = [
  { id: "p1", name: "Acne Control Spot Gel", category: "Acne Patches", price: "55", image: img("ERqeXhVz5e0zqM3zI4ZsmrT9I.png") },
  { id: "p2", name: "Clarifying Face Wash", category: "Skin Care", price: "30", image: img("XJbKtkthXKLafWQoK85EA6NM.png") },
  { id: "p3", name: "Eye Gel", category: "Skin Care", price: "15", image: img("2JFqDu8FOO8ap2fOOfhUkKcgV0.png") },
  { id: "p4", name: "Purifying Clay Mask", category: "Skin Care", price: "50", image: img("9hMNTal0HL4wjU1TUjNF2avqkIE.png") },
  { id: "p5", name: "Glow Elixir Facial Oil", category: "Skin Care", price: "45", image: img("4MIRG4BDWIWmh4Q7nkau3HbslTc.png") },
  { id: "p6", name: "Hydration Boost Mist", category: "Fragrance Oil", price: "30", image: img("cde09WvpEkjTikKANZA440TyDQA.png") },
];
