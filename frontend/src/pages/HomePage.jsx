import Brand from "../components/Brand";
import Icon from "../components/Icon";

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

export default function HomePage({ onNavigate }) {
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
