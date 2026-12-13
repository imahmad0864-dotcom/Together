import { useEffect, useState } from "react";

const pageFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/login" || path === "/register" ? path.slice(1) : "home";
};

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" />
        <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common}>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (name === "layers") {
    return (
      <svg {...common}>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    );
  }
  if (name === "eye") {
    return (
      <svg {...common}>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M7 10V7a5 5 0 0 1 10 0v3" />
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M12 14v3" />
    </svg>
  );
}

function Brand({ onNavigate }) {
  return (
    <button className="brand" onClick={() => onNavigate("home")} aria-label="Together home">
      <span className="brand-mark">t</span>
      <span>together<span className="brand-period">.</span></span>
    </button>
  );
}

function Header({ onNavigate, activePage }) {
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

function ChartArtwork() {
  const candles = [
    [35, 177, 24, 40, "down"], [64, 158, 36, 54, "up"], [93, 164, 24, 43, "down"],
    [122, 136, 40, 59, "up"], [151, 145, 22, 38, "down"], [180, 119, 36, 60, "up"],
    [209, 129, 25, 45, "down"], [238, 101, 42, 63, "up"], [267, 109, 20, 40, "down"],
    [296, 80, 46, 67, "up"], [325, 93, 26, 43, "down"], [354, 58, 42, 63, "up"],
    [383, 71, 22, 40, "down"], [412, 47, 39, 61, "up"], [441, 55, 24, 42, "down"],
    [470, 29, 42, 65, "up"],
  ];

  return (
    <div className="visual-wrap" aria-label="Illustration of a rising trading chart">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="chart-window">
        <div className="chart-titlebar">
          <div className="window-dots"><i /><i /><i /></div>
          <span>BTC / USD</span>
          <span className="chart-live"><i /> LIVE</span>
        </div>
        <div className="chart-content">
          <div className="chart-price">68,492.18 <span>+2.84%</span></div>
          <svg className="trading-chart" viewBox="0 0 510 230" role="img" aria-label="Upward candlestick chart">
            <defs>
              <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#b6ff58" stopOpacity=".22" />
                <stop offset="100%" stopColor="#b6ff58" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 70, 115, 160, 205].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="510" y2={y} className="chart-grid" />)}
            {[40, 110, 180, 250, 320, 390, 460].map((x) => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="230" className="chart-grid" />)}
            <path d="M0 193 C45 188 52 166 82 171 S128 151 158 155 S206 116 238 124 S282 99 312 103 S361 65 390 71 S434 39 468 45 S494 18 510 21 V230 H0Z" fill="url(#chartFill)" />
            {candles.map(([x, y, height, wick, direction]) => (
              <g key={x} className={`candle candle-${direction}`}>
                <line x1={x + 9} y1={y - 10} x2={x + 9} y2={y + wick} />
                <rect x={x} y={y} width="18" height={height} rx="2" />
              </g>
            ))}
            <path d="M8 194 C50 188 54 165 82 171 S128 151 158 155 S206 116 238 124 S282 99 312 103 S361 65 390 71 S434 39 468 45 S494 18 502 21" className="chart-line" />
          </svg>
          <div className="chart-axis"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div>
        </div>
      </div>
      <div className="floating-card sync-card">
        <span className="sync-icon"><Icon name="layers" size={17} /></span>
        <span><strong>One strategy</strong><small>In sync, every step</small></span>
        <span className="sync-check">✓</span>
      </div>
      <div className="floating-card trader-card">
        <div className="trader-avatar">M</div>
        <span><small>MASTER TRADER</small><strong>Alex Morgan</strong></span>
        <span className="trader-spark"><Icon name="spark" size={19} /></span>
      </div>
      <span className="decoration decoration-cross">✳</span>
      <span className="decoration decoration-star">✦</span>
      <div className="floor-grid" />
    </div>
  );
}

function HomePage({ onNavigate }) {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> A DIFFERENT WAY TO TRADE</div>
              <h1>Trade in sync.<br /><span>Grow together.</span></h1>
              <p className="hero-description">
                Follow one experienced trader and keep your strategy in step. A more considered way to take part in the markets.
              </p>
              <div className="hero-buttons">
                <button className="button button-lime button-large" onClick={() => onNavigate("register")}>
                  Start your journey <Icon name="arrow" />
                </button>
                <a className="text-link" href="#how-it-works">See how it works <span>↓</span></a>
              </div>
              <div className="hero-proof">
                <span className="proof-avatars"><i>A</i><i>J</i><i>M</i></span>
                <span>Built for thoughtful traders</span>
                <span className="proof-dot">·</span>
                <span className="proof-safe"><Icon name="shield" size={15} /> You stay in control</span>
              </div>
            </div>
            <ChartArtwork />
          </div>
          <div className="hero-footer">
            <span>ONE MASTER TRADER</span><i /><span>ONE SHARED STRATEGY</span><i /><span>YOUR PACE, YOUR CHOICE</span>
          </div>
        </section>

        <section className="intro-section" id="how-it-works">
          <div className="section-kicker">SIMPLE BY DESIGN <span>01 — 03</span></div>
          <div className="intro-heading">
            <h2>Less noise.<br /><span>More together.</span></h2>
            <p>Trading can feel like a lot to navigate alone. Together brings a single, clear strategy into focus—with the choice to follow along always in your hands.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon feature-icon-violet"><Icon name="eye" size={20} /></div>
              <span className="feature-number">01</span>
              <h3>One trader to follow</h3>
              <p>No endless lists or guesswork. Get to know the approach of one master trader and see the strategy clearly.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon feature-icon-lime"><Icon name="layers" size={20} /></div>
              <span className="feature-number">02</span>
              <h3>In step, not in the dark</h3>
              <p>When the master trader makes a move, your copy-trading controls are designed to keep you in the loop.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon feature-icon-pink"><Icon name="shield" size={20} /></div>
              <span className="feature-number">03</span>
              <h3>Your call, always</h3>
              <p>Choose when to turn copying on or off. You stay in control of your participation, every step of the way.</p>
            </article>
          </div>
        </section>

        <section className="strategy-section" id="strategy">
          <div className="strategy-glow" />
          <div className="strategy-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> ONE SHARED STRATEGY</div>
            <h2>Good decisions<br />start with <span>clarity.</span></h2>
            <p>Get a closer look at the trader behind the strategy. Follow the performance, understand the approach, and decide if it feels right for you.</p>
            <button className="button button-outline" onClick={() => onNavigate("register")}>
              Meet your trading journey <Icon name="arrow" />
            </button>
          </div>
          <div className="strategy-card" aria-label="Sample trader profile card">
            <div className="strategy-card-top"><span className="profile-label"><i /> MASTER TRADER</span><span className="profile-more">···</span></div>
            <div className="profile-main">
              <div className="profile-avatar">AM</div>
              <div><h3>Alex Morgan</h3><span>Macro &amp; digital assets</span></div>
              <span className="verified">✓</span>
            </div>
            <div className="profile-line" />
            <div className="profile-stats">
              <div><small>STYLE</small><strong>Steady &amp; focused</strong></div>
              <div><small>APPROACH</small><strong>Risk-aware</strong></div>
            </div>
            <div className="profile-note"><Icon name="spark" size={17} /><span>Performance history will be available in your account.</span></div>
          </div>
        </section>

        <section className="trust-section" id="trust">
          <div className="trust-badge"><Icon name="shield" size={19} /></div>
          <div>
            <span className="section-kicker">A NOTE ON RISK</span>
            <h2>Markets move.<br /><span>So should your decisions.</span></h2>
          </div>
          <p>Copy trading involves risk, and past performance does not guarantee future results. Together is being built around transparency and user choice. Never invest more than you can afford to lose.</p>
        </section>
      </main>
      <footer className="site-footer">
        <Brand onNavigate={onNavigate} />
        <span>Trade thoughtfully. Stay in control.</span>
        <button onClick={() => onNavigate("register")}>Get started <Icon name="arrow" size={15} /></button>
      </footer>
    </>
  );
}

function AuthPage({ mode, onNavigate }) {
  const isRegister = mode === "register";
  const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus({ type: "", message: "" });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (isRegister && values.password !== values.confirmPassword) {
      setStatus({ type: "error", message: "Those passwords do not match. Give it another try." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch(`/user/${isRegister ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isRegister ? { name: values.name.trim() } : {}),
          email: values.email.trim(),
          password: values.password,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.error) {
        throw new Error(result.error || "We couldn't complete your request. Please try again.");
      }
      setStatus({
        type: "success",
        message: isRegister
          ? "Your account is ready. You can now sign in."
          : "You're signed in. Your trading dashboard is coming soon.",
      });
      if (isRegister) setValues((current) => ({ ...current, password: "", confirmPassword: "" }));
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof TypeError
          ? "Couldn't reach the server. Please try again in a moment."
          : error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-backdrop auth-backdrop-one" />
      <div className="auth-backdrop auth-backdrop-two" />
      <div className="auth-layout">
        <section className="auth-story">
          <div className="eyebrow"><span className="eyebrow-dot" /> TRADE IN SYNC</div>
          <h1>{isRegister ? <>Your next move<br />starts <span>together.</span></> : <>Good to have<br />you <span>back.</span></>}</h1>
          <p>{isRegister
            ? "Create your account and take the first step toward a more considered way to follow the markets."
            : "Pick up where you left off. Your trading journey is right where you left it."}</p>
          <div className="auth-story-note"><Icon name="shield" size={18} /><span>Thoughtful trading. Your choice, always.</span></div>
          <div className="auth-decoration">t<span>.</span></div>
        </section>
        <section className="auth-form-wrap">
          <div className="auth-form-heading">
            <span className="section-kicker">{isRegister ? "GET STARTED" : "WELCOME BACK"}</span>
            <h2>{isRegister ? "Create your account" : "Sign in to Together"}</h2>
            <p>{isRegister ? "A few details and you're on your way." : "Enter your details to sign in."}</p>
          </div>
          <form className="auth-form" onSubmit={submit}>
            {isRegister && (
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" onChange={update} placeholder="e.g. Jamie Parker" required value={values.name} />
              </label>
            )}
            <label className="form-field">
              <span>Email address</span>
              <input autoComplete="email" name="email" onChange={update} placeholder="you@example.com" required type="email" value={values.email} />
            </label>
            <label className="form-field">
              <span>Password</span>
              <div className="password-input">
                <input
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  minLength={6}
                  name="password"
                  onChange={update}
                  placeholder="At least 6 characters"
                  required
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                />
                <button aria-label={showPassword ? "Hide password" : "Show password"} className="password-toggle" onClick={() => setShowPassword((shown) => !shown)} type="button">
                  <Icon name="eye" size={18} />
                </button>
              </div>
            </label>
            {isRegister && (
              <label className="form-field">
                <span>Confirm password</span>
                <input autoComplete="new-password" minLength={6} name="confirmPassword" onChange={update} placeholder="Enter your password again" required type="password" value={values.confirmPassword} />
              </label>
            )}
            {status.message && <div aria-live="polite" className={`form-status ${status.type}`}>{status.message}</div>}
            <button className="button button-lime auth-submit" disabled={loading} type="submit">
              {loading ? "One moment..." : isRegister ? "Create account" : "Sign in"}
              {!loading && <Icon name="arrow" />}
            </button>
          </form>
          <div className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Together?"}
            <button onClick={() => onNavigate(isRegister ? "login" : "register")}>
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </div>
          <div className="auth-disclaimer"><Icon name="lock" size={15} /> Your account details are sent securely to the Together server.</div>
        </section>
      </div>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState(pageFromPath);

  useEffect(() => {
    const handlePopState = () => setPage(pageFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextPage) => {
    const path = nextPage === "home" ? "/" : `/${nextPage}`;
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <Header onNavigate={navigate} activePage={page} />
      {page === "home" ? <HomePage onNavigate={navigate} /> : <AuthPage key={page} mode={page} onNavigate={navigate} />}
    </div>
  );
}
