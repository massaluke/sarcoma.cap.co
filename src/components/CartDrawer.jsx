import { useEffect, useRef, useState } from "react";
import config from "../config";
import ProductArt from "./ProductArt";
import { DONATION_ID } from "../hooks/useCart";
import { money } from "../lib/money";

export default function CartDrawer({ open, onClose, lines, subtotal, donation, onQty, onRemove, onClear }) {
  const closeRef = useRef(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) {
      setNote("");
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleCheckout = () => {
    if (config.checkoutUrl) {
      window.location.href = config.checkoutUrl;
    } else {
      setNote("Checkout is not connected yet. Add a payment link as checkoutUrl in src/config.js.");
    }
  };

  return (
    <div className={`drawer-wrap ${open ? "is-open" : ""}`}>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-head">
          <h2 id="cart-title">Your cart</h2>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty.</p>
            <a className="btn btn-primary" href="#shop" onClick={onClose}>
              Browse the shop
            </a>
          </div>
        ) : (
          <>
            <ul className="lines">
              {lines.map((l) => {
                if (l.isDonation) {
                  return (
                    <li key="donation" className="line">
                      <div className="line-art line-art-heart" aria-hidden="true">
                        ♥
                      </div>
                      <div className="line-info">
                        <strong>Donation</strong>
                        <span className="line-sub">Goes to {config.charityName}</span>
                        <div className="qty">
                          <button className="link-btn" onClick={() => onRemove(DONATION_ID, null)}>
                            Remove
                          </button>
                        </div>
                      </div>
                      <span className="line-total">{money(l.amount)}</span>
                    </li>
                  );
                }

                const { product: p, variant, qty } = l;
                const image = p.variants?.find((v) => v.name === variant)?.image ?? p.image;
                const label = variant ? `${p.name} (${variant})` : p.name;
                return (
                  <li key={`${p.id}::${variant ?? ""}`} className="line">
                    <div className="line-art" style={{ background: p.tint }}>
                      {image ? (
                        <img src={image} alt={label} />
                      ) : (
                        <ProductArt type={p.type} color={p.color} accent={p.accent} />
                      )}
                    </div>
                    <div className="line-info">
                      <strong>{p.name}</strong>
                      {variant && <span className="line-variant">{variant}</span>}
                      <span className="line-sub">{money(p.price)} each</span>
                      <div className="qty">
                        <button onClick={() => onQty(p.id, variant, qty - 1)} aria-label={`Fewer ${label}`}>
                          −
                        </button>
                        <span aria-live="polite">{qty}</span>
                        <button onClick={() => onQty(p.id, variant, qty + 1)} aria-label={`More ${label}`}>
                          +
                        </button>
                        <button className="link-btn" onClick={() => onRemove(p.id, variant)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <span className="line-total">{money(p.price * qty)}</span>
                  </li>
                );
              })}
            </ul>

            <div className="drawer-foot">
              <div className="give">
                <span aria-hidden="true">♥</span>
                <p>
                  Your order sends <strong>{money(donation)}</strong> to {config.charityName}.
                </p>
              </div>
              <div className="total-row">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <button className="btn btn-primary btn-block" onClick={handleCheckout}>
                Checkout
              </button>
              {note && (
                <p className="note" role="status">
                  {note}
                </p>
              )}
              <button className="link-btn center" onClick={onClear}>
                Empty cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
