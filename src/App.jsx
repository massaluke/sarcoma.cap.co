import { useMemo, useState, useCallback, useEffect } from "react";
import config from "./config";
import products from "./data/products";
import useCart, { DONATION_ID } from "./hooks/useCart";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import EmuFlock from "./components/EmuFlock";
import DonateModal from "./components/DonateModal";
import DonateButton from "./components/DonateButton";
import Contact from "./components/Contact";

const CATEGORIES = ["All", ...new Set(products.map((p) => p.category))];
const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  low: { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  give: { label: "Biggest donation", fn: (a, b) => b.donation - a.donation },
};

export default function App() {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [donateOpen, setDonateOpen] = useState(false);

  const closeDonate = useCallback(() => setDonateOpen(false), []);
  const closeCart = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const openDonate = () => setDonateOpen(true);
    window.addEventListener("open-donate", openDonate);
    return () => window.removeEventListener("open-donate", openDonate);
  }, []);

  const visible = useMemo(
    () => products.filter((p) => category === "All" || p.category === category).sort(SORTS[sort].fn),
    [category, sort],
  );

  const handleDonate = (amount) => {
    cart.addDonation(amount);
    setDonateOpen(false);
    setOpen(true);
  };

  const lines = useMemo(
    () =>
      cart.items
        .map((i) =>
          i.id === DONATION_ID
            ? { isDonation: true, amount: i.amount, qty: 1 }
            : { product: products.find((p) => p.id === i.id), variant: i.variant, qty: i.qty },
        )
        .filter((l) => l.isDonation || l.product),
    [cart.items],
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + (l.isDonation ? l.amount : l.product.price * l.qty), 0);
  const donation = lines.reduce((n, l) => n + (l.isDonation ? l.amount : l.product.donation * l.qty), 0);

  return (
    <>
      <Header count={count} onOpenCart={() => setOpen(true)} />
      <main>
        <Hero />

        <section className="shop" id="shop">
          <div className="shop-head">
            <h2>Shop</h2>
            <div className="controls">
              <div className="pills" role="group" aria-label="Filter by category">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    className={`pill ${category === c ? "is-active" : ""}`}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label className="sort">
                <span>Sort by</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  {Object.entries(SORTS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} getQty={cart.getQty} onAdd={cart.add} />
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-inner">
            <h2>Elliot's Story</h2>
            <p>Once upon a time there was a pigeon named Steve.</p>
            <p>Steve was pretty curious and always getting into trouble.</p>
            <p>
              He would be found at the top of mountains, underbridges (doing cocaine) and in the backseat of his best
              friends car. Paulie (his best friend) would always get upset when Steve entered the vehicle. This is why
              Steve would hang out in the backseat.
            </p>
            <p>On one frosty August morning, Steve's curiousity got the best of him.</p>
            <p>
              Steve heard a noise. It was unlike none he had heard before. The most stereotypical bird call you could
              find in his town. But there was something perculiar about it? Steve couldn't put his wing on it until he
              looked behind himself and was met with
            </p>
            <h4>THE UGLIEST PIGEON TO EVER EXIST!</h4>
            <p>
              Steve (being Steve) tried to complement this pigeon, but unfortunately the pigeon thought Steve was being
              sarcastic, so Steve started to question him:
            </p>
            <p>- Where are you from pal?</p>
            <p>- Why is your call so normal but your face so messed up?</p>
            <p>- Why are you right behind-</p>
            <p>Suddenly Steve started seeing stars </p>
            <p>--- 30 minutes later ---</p>
            <p>
              Steve began to regain consciousness. He got up and walked into Paulie's house to look into the mirror. His
              face was as messed up as the pigeon's.
            </p>

            <ul className="impact">
              {config.impact.map((i) => (
                <li key={i.amount}>
                  <strong>{i.amount}</strong>
                  <span>{i.text}</span>
                </li>
              ))}
            </ul>
            <DonateButton />
            <EmuFlock />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />

      <DonateModal open={donateOpen} onClose={closeDonate} onDonate={handleDonate} />
      <CartDrawer
        open={open}
        onClose={closeCart}
        lines={lines}
        subtotal={subtotal}
        donation={donation}
        onQty={cart.setQty}
        onRemove={cart.remove}
        onClear={cart.clear}
      />
    </>
  );
}
