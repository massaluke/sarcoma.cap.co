import { useCallback, useEffect, useState } from "react";

const KEY = "hat-shop-cart-v2";
const MAX = 20;
const MAX_DONATION = 99999;

export const DONATION_ID = "donation";

const same = (i, id, variant) => i.id === id && (i.variant ?? null) === (variant ?? null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function useCart() {
  const [items, setItems] = useState(load); // [{ id, variant, qty }] plus { id: "donation", amount }

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items]);

  const add = useCallback((id, variant = null) => {
    setItems((prev) => {
      const found = prev.find((i) => same(i, id, variant));
      return found
        ? prev.map((i) => (same(i, id, variant) ? { ...i, qty: Math.min(i.qty + 1, MAX) } : i))
        : [...prev, { id, variant, qty: 1 }];
    });
  }, []);

  // One donation line. Donating again adds to it.
  const addDonation = useCallback((amount) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === DONATION_ID);
      const total = Math.min((found?.amount ?? 0) + amount, MAX_DONATION);
      return found
        ? prev.map((i) => (i.id === DONATION_ID ? { ...i, amount: total } : i))
        : [...prev, { id: DONATION_ID, variant: null, qty: 1, amount: total }];
    });
  }, []);

  const setQty = useCallback((id, variant, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => !same(i, id, variant))
        : prev.map((i) => (same(i, id, variant) ? { ...i, qty: Math.min(qty, MAX) } : i)),
    );
  }, []);

  const remove = useCallback((id, variant) => {
    setItems((prev) => prev.filter((i) => !same(i, id, variant)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const getQty = useCallback((id, variant) => items.find((i) => same(i, id, variant))?.qty || 0, [items]);

  return { items, add, addDonation, setQty, remove, clear, getQty };
}
