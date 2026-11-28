import config from "../config";
import DonateButton from "./DonateButton";
import logo from "../assets/logo.png";

export default function Header({ count, onOpenCart }) {
  return (
    <>
      <div className="announce">{config.announcement}</div>
      <header className="header">
        <a className="brand" href="#top" aria-label={`${config.shopName} home`}>
          <img className="brand-mark" src={logo} alt="" aria-hidden="true" />
          <span className="brand-name">{config.shopName}</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#shop">Shop</a>
          <a href="#about">Our Cause</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <DonateButton />

        <button
          className="cart-btn"
          onClick={onOpenCart}
          aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span>Cart</span>
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </header>
    </>
  );
}
