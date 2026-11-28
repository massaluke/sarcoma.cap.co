export default function DonateButton({ className = "", children = "Donate" }) {
  return (
    <button
      type="button"
      className={`btn btn-donate ${className}`}
      onClick={() => window.dispatchEvent(new Event("open-donate"))}
    >
      <span aria-hidden="true">♥</span>
      {children}
    </button>
  );
}
