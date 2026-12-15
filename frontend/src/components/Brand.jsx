export default function Brand({ onNavigate }) {
  return (
    <button className="brand" onClick={() => onNavigate("home")} aria-label="Together home">
      <span className="brand-mark">t</span>
      <span>together<span className="brand-period">.</span></span>
    </button>
  );
}
