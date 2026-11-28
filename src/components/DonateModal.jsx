import { useEffect, useRef, useState } from "react";
import config from "../config";
import { money } from "../lib/money";

const PRESETS = [10, 25, 50, 100];
const DEFAULT_PRESET = 25;

const symbol =
  new Intl.NumberFormat(config.locale, { style: "currency", currency: config.currency })
    .formatToParts(0)
    .find((p) => p.type === "currency")?.value ?? "$";

export default function DonateModal({ open, onClose, onDonate }) {
  const [preset, setPreset] = useState(DEFAULT_PRESET);
  const [custom, setCustom] = useState("");
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setPreset(DEFAULT_PRESET);
    setCustom("");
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

  const amount = custom !== "" ? Number(custom) : preset;
  const valid = Number.isInteger(amount) && amount >= 1;

  const pickPreset = (p) => {
    setPreset(p);
    setCustom("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (valid) onDonate(amount);
  };

  return (
    <div className={`modal-wrap ${open ? "is-open" : ""}`}>
      <div className="modal-overlay" onClick={onClose} />
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="donate-title" onSubmit={handleSubmit}>
        <div className="modal-head">
          <h2 id="donate-title">Make a donation</h2>
          <button type="button" ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <p className="modal-text">Your donation goes to {config.charityName}. Pick an amount or enter your own.</p>

        <div className="amounts" role="group" aria-label="Donation amount">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className={`amount ${custom === "" && preset === p ? "is-active" : ""}`}
              aria-pressed={custom === "" && preset === p}
              onClick={() => pickPreset(p)}
            >
              {money(p)}
            </button>
          ))}
        </div>

        <label className="custom">
          <span aria-hidden="true">{symbol}</span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Other amount"
            aria-label="Custom donation amount"
            value={custom}
            onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").slice(0, 5))}
          />
        </label>

        <button type="submit" className="btn btn-primary btn-block" disabled={!valid}>
          {valid ? `Add ${money(amount)} to cart` : "Enter an amount"}
        </button>
      </form>
    </div>
  );
}
