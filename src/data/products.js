// Images live in src/assets/hats/ (e.g. src/assets/hats/let-me-sleep_pink.png).
// Each product has `variants` to choose between. Each variant has its own `image`.
// `image` on the product itself is the default shown before a colour is picked.
// `donation` is the amount per item given to charity.

// Load every hat image up front; Vite turns each into a correct hashed URL.
const hatFiles = import.meta.glob("/src/assets/hats/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

// hat("let-me-sleep_pink.png") -> resolved image URL
const hat = (file) => {
  const url = hatFiles[`/src/assets/hats/${file}`];
  if (!url) console.warn(`Missing hat image: ${file}`);
  return url;
};

const products = [
  {
    id: "sarcoma-cap-co",
    name: "Sarcoma Cap Co",
    category: "Hats",
    type: "cap",
    price: 28,
    donation: 12,
    color: "#1A1A1A",
    accent: "#FFC83D",
    tint: "#FFF1C7",
    blurb: "Our signature cap. Adjustable strap, curved peak.",
    image: hat("sarcoma-cap-co_black.png"),
    variants: [
      { name: "Black", hex: "#1A1A1A", image: hat("sarcoma-cap-co_black.png") },
      { name: "Blue", hex: "#2F6FB5", image: hat("sarcoma-cap-co_blue.png") },
      { name: "Green", hex: "#4C9A6A", image: hat("sarcoma-cap-co_green.png") },
    ],
  },
  {
    id: "no-hat-no-play",
    name: "No Hat No Play",
    category: "Hats",
    type: "cap",
    price: 32,
    donation: 14,
    color: "#1A1A1A",
    accent: "#F7A8B8",
    tint: "#D6EDE4",
    blurb: "Sun-smart and game-ready. Adjustable strap.",
    image: hat("no-hat-no-play_black.png"),
    variants: [
      { name: "Black", hex: "#1A1A1A", image: hat("no-hat-no-play_black.png") },
      { name: "Purple", hex: "#7B4FA3", image: hat("no-hat-no-play_purple.png") },
    ],
  },
  {
    id: "catch-sarcoma",
    name: "Catch Sarcoma",
    category: "Hats",
    type: "cap",
    price: 30,
    donation: 12,
    color: "#1F8A8A",
    accent: "#FFC83D",
    tint: "#FDE3DA",
    blurb: "Cotton twill cap with an embroidered design.",
    image: hat("catch-sarcoma-3_teal.png"),
    variants: [
      { name: "Teal", hex: "#1F8A8A", image: hat("catch-sarcoma-3_teal.png") },
      { name: "Red", hex: "#D9392B", image: hat("catch-sarcoma-3_red.png") },
    ],
  },
  {
    id: "bad-hair-day",
    name: "Bad Hair Day",
    category: "Hats",
    type: "cap",
    price: 34,
    donation: 15,
    color: "#F28C28",
    accent: "#1A1A1A",
    tint: "#FFF1C7",
    blurb: "For the days when the hair just won't cooperate.",
    image: hat("bad-hair-day_orange.png"),
    variants: [
      { name: "Orange", hex: "#F28C28", image: hat("bad-hair-day_orange.png") },
      { name: "Yellow", hex: "#FFC83D", image: hat("bad-hair-day_yellow.png") },
      { name: "Black", hex: "#1A1A1A", image: hat("bad-hair-day_black.png") },
      { name: "Blue", hex: "#2F6FB5", image: hat("bad-hair-day_blue.png") },
    ],
  },
  {
    id: "let-me-sleep",
    name: "Let Me Sleep",
    category: "Hats",
    type: "cap",
    price: 26,
    donation: 10,
    color: "#F7A8B8",
    accent: "#FFC83D",
    tint: "#DDEBF7",
    blurb: "Adjustable strap, curved peak, comfy all day.",
    image: hat("let-me-sleep_pink.png"),
    variants: [
      { name: "Pink", hex: "#F7A8B8", image: hat("let-me-sleep_pink.png") },
      { name: "Green", hex: "#4C9A6A", image: hat("let-me-sleep_green.png") },
      { name: "White", hex: "#FFFFFF", image: hat("let-me-sleep_white.png") },
      { name: "Yellow", hex: "#FFC83D", image: hat("let-me-sleep_yellow.png") },
    ],
  },
  {
    id: "mountain-climber",
    name: "Mountain Climber",
    category: "Hats",
    type: "cap",
    price: 28,
    donation: 12,
    color: "#1A1A1A",
    accent: "#E4572E",
    tint: "#D6EDE4",
    blurb: "Made for the climb. Lightweight and adjustable.",
    image: hat("mountain_black.png"),
    variants: [
      { name: "Black", hex: "#1A1A1A", image: hat("mountain_black.png") },
      { name: "Blue", hex: "#2F6FB5", image: hat("mountain_blue.png") },
    ],
  },
  {
    id: "sarcoma-cats-fc",
    name: "Sarcoma Cats FC",
    category: "Hats",
    type: "cap",
    price: 28,
    donation: 12,
    color: "#F7A8B8",
    accent: "#0E4D4A",
    tint: "#FDE3DA",
    blurb: "Rep the team. Adjustable strap, curved peak.",
    image: hat("cat-scfc_pink.png"),
    variants: [
      { name: "Pink", hex: "#F7A8B8", image: hat("cat-scfc_pink.png") },
      { name: "Purple", hex: "#7B4FA3", image: hat("cat-scfc_purple.png") },
    ],
  },
  {
    id: "sail-away-sarcoma",
    name: "Sail Away Sarcoma",
    category: "Hats",
    type: "cap",
    price: 35,
    donation: 15,
    color: "#4C9A6A",
    accent: "#FFC83D",
    tint: "#FFF1C7",
    blurb: "Relaxed fit cap for sunny days on the water.",
    image: hat("sail-away-sarcoma_green.png"),
    variants: [
      { name: "Green", hex: "#4C9A6A", image: hat("sail-away-sarcoma_green.png") },
      { name: "Yellow", hex: "#FFC83D", image: hat("sail-away-sarcoma_yellow.png") },
      { name: "Black", hex: "#1A1A1A", image: hat("sail-away-sarcoma_black.png") },
      { name: "Blue", hex: "#2F6FB5", image: hat("sail-away-sarcoma_blue.png") },
    ],
  },
];

export default products;
