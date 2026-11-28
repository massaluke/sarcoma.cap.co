import config from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>{config.shopName}</strong> raises money for Sarcoma awareness.
      </p>
      <p className="footer-small">
        © {new Date().getFullYear()} {config.shopName}
      </p>
    </footer>
  );
}
