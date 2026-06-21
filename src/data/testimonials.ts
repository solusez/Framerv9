import { img } from "../utils/assets";
import type { Testimonial } from "../types";

const avatars = [
  "yshFUbZelzU4yg2kH2ORcI70.png",
  "lCHmfLZEltPgil5fZJbctl8Etw.png",
  "HPPs180yT62aLLZ7I0ZH2SCmA40.png",
  "gBWi96OmWRUVmH1kaOVRNZtibE.png",
  "cFlJnHM8xRc0S7Yh3kLll0pMkw.png",
  "OFmKbNtH7CFehmlNUnKeHRHwC4Q.png",
  "aaVNba8bEX5nyFyT8XKyWmYtRrM.png",
  "SMI8ZUFgOA5dGMHVkymiP7mIkE4.png",
];

const raw: Array<[string, string, number]> = [
  ["My skin feels smoother and brighter after just a few days.", "Alex Turner", 5],
  ["Visible improvement in texture, my skin looks clearer and healthier now.", "Mia Collins", 4],
  ["Lightweight formula that leaves my skin glowing without feeling oily.", "Jordan Lee", 4],
  ["Love how soft and hydrated my skin feels every morning.", "Sofia Bennett", 3],
  ["Dark spots reduced noticeably and my skin tone looks more even.", "Ryan Mitchell", 5],
  ["My skin feels refreshed, radiant, and much more balanced now.", "Emma Hayes", 4],
  ["My skin feels incredibly soft and looks naturally glowing every day.", "Jamie Lee", 4],
  ["Finally found a cream that keeps my skin hydrated all day.", "Taylor Reed", 5],
  ["My face feels fresh, smooth, and visibly more radiant than before.", "Chris Walker", 3],
  ["This product made my skin look healthier and more youthful.", "Sam Carter", 4],
  ["After using it regularly, my skin appears clearer and more vibrant.", "Casey Nguyen", 5],
  ["A noticeable glow and smoother texture after just a few applications.", "Riley Brooks", 4],
];

export const testimonials: Testimonial[] = raw.map(([quote, name, rating], i) => ({
  quote,
  name,
  rating,
  avatar: img(avatars[i % avatars.length]),
}));
