import { useState } from "react";
import { createPortal } from "react-dom";
import Emu from "./Emu";

const MAX_EMUS = 20;

let nextKey = 1;

export default function EmuFlock() {
  // Start with one emu; ids keep React keys stable.
  const [emus, setEmus] = useState([{ id: 0, firstDelayMs: [1000, 3000] }]);
  const count = emus.length;

  const addEmu = () =>
    setEmus((prev) => (prev.length >= MAX_EMUS ? prev : [...prev, { id: nextKey++, firstDelayMs: [200, 800] }]));

  const removeEmu = () => setEmus((prev) => prev.slice(0, -1));

  return (
    <>
      {/* Emus live on <body> so no parent transform can break position: fixed. */}
      {typeof document !== "undefined" &&
        createPortal(
          emus.map((e) => <Emu key={e.id} firstDelayMs={e.firstDelayMs} />),
          document.body,
        )}

      <div className="emu-stepper" role="group" aria-label="Number of emus">
        <button type="button" className="emu-step" onClick={removeEmu} disabled={count <= 0} aria-label="Remove an emu">
          −
        </button>
        <span className="emu-count" aria-live="polite">
          {count} {count === 1 ? "emu" : "emus"}
        </span>
        <button
          type="button"
          className="emu-step"
          onClick={addEmu}
          disabled={count >= MAX_EMUS}
          aria-label="Add an emu"
        >
          +
        </button>
      </div>
    </>
  );
}
