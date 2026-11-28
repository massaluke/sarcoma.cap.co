import config from "../config";
import products from "../data/products";

// Pick which product and colour to feature in each spot.
const FEATURED = [
  { id: "let-me-sleep", variant: "Pink", className: "hero-hat-a" },
  { id: "sail-away-sarcoma", variant: "Blue", className: "hero-hat-b" },
  { id: "bad-hair-day", variant: "Orange", className: "hero-hat-c" },
];

const featured = FEATURED.map(({ id, variant, className }) => {
  const product = products.find((p) => p.id === id);
  if (!product) return null;
  const v = product.variants?.find((x) => x.name === variant) ?? product.variants?.[0];
  const image = v?.image ?? product.image;
  return image ? { key: id, className, image } : null;
}).filter(Boolean);

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>{config.heroTitle}</h1>
        <p>{config.heroText}</p>
        <a className="btn btn-primary" href="#shop">
          Shop hats and merch
        </a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-sun" />
        {featured.map((h) => (
          <div key={h.key} className={`hero-hat ${h.className}`}>
            <img src={h.image} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}
