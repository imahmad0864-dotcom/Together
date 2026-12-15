import Brand from "./Brand";
import Icon from "./Icon";

export default function SiteHeader({ onNavigate, activePage }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onNavigate={onNavigate} />
        {activePage === "home" && (
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#strategy">The strategy</a>
            <a href="#trust">Our approach</a>
          </nav>
        )}
        <div className="header-actions">
          {activePage === "home" ? (
            <>
              <button className="nav-login" onClick={() => onNavigate("login")}>Log in</button>
              <button className="button button-small button-lime" onClick={() => onNavigate("register")}>
                Get started <Icon name="arrow" size={15} />
              </button>
            </>
          ) : (
            <button className="nav-login back-home" onClick={() => onNavigate("home")}>
              <span className="back-arrow">←</span> Back to home
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
