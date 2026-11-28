import { useEffect, useState } from "react";
import ProductArt from "./ProductArt";
import { money } from "../lib/money";

export default function ProductCard({ product, getQty, onAdd }) {
  const variants = product.variants ?? [];
  const [selected, setSelected] = useState(variants[0] ?? null);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(t);
  }, [justAdded]);

  // Reset the "Added" flash when switching colour
  const handleSelect = (variant) => {
    setSelected(variant);
    setJustAdded(false);
  };

  const handleAdd = () => {
    onAdd(product.id, selected?.name ?? null);
    setJustAdded(true);
  };

  const image = selected?.image ?? product.image;
  const inCart = getQty(product.id, selected?.name ?? null);

  return (
    <article className="card">
      <div className="card-art" style={{ background: product.tint }}>
        {image ? (
          <img
            key={image}
            src={image}
            alt={selected ? `${product.name} in ${selected.name}` : product.name}
            loading="lazy"
          />
        ) : (
          <ProductArt type={product.type} color={product.color} accent={product.accent} label={product.name} />
        )}
        <span className="sticker">
          <strong>{money(product.donation)}</strong>
          <small>to charity</small>
        </span>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="card-blurb">{product.blurb}</p>

        {variants.length > 1 && (
          <div className="swatches" role="radiogroup" aria-label={`${product.name} colour`}>
            {variants.map((v) => (
              <button
                key={v.name}
                type="button"
                role="radio"
                aria-checked={selected?.name === v.name}
                aria-label={v.name}
                title={v.name}
                className={`swatch${selected?.name === v.name ? " is-selected" : ""}`}
                style={{ background: v.hex }}
                onClick={() => handleSelect(v)}
              />
            ))}
            <span className="swatch-name">{selected?.name}</span>
          </div>
        )}

        <div className="card-foot">
          <span className="price">{money(product.price)}</span>
          <button className="btn btn-small" onClick={handleAdd} aria-live="polite">
            {justAdded ? "Added" : inCart ? `Add another (${inCart})` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
