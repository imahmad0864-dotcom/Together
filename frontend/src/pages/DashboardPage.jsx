import { useState } from "react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import Icon from "../components/Icon";
import StatCard from "../components/dashboard/StatCard";
import TradesTable from "../components/dashboard/TradesTable";
import LinkAccountPage from "./LinkAccountPage";
import WorkInProgressPage from "./WorkInProgressPage";

function AccountPrompt({ onLink }) {
  return (
    <section className="account-prompt">
      <div className="account-prompt-art"><Icon name="wallet" size={25} /><span className="prompt-spark">✦</span></div>
      <div className="account-prompt-copy">
        <span className="section-kicker">ACCOUNT SETUP</span>
        <h2>Add your existing broker account</h2>
        <p>Save an account you already hold with a broker. This records the details in Together but does not connect to or verify the account.</p>
      </div>
      <button className="button button-lime account-action-button" onClick={onLink}>
        Add account details <Icon name="arrow" size={17} />
      </button>
    </section>
  );
}

function CopyControl() {
  return (
    <section className="copy-control-card">
      <div className="copy-control-info">
        <span className="copy-control-icon"><Icon name="copy" size={18} /></span>
        <span><strong>Copy trading</strong><small>Follow the master trader automatically</small></span>
      </div>
      <button className="copy-toggle" disabled aria-label="Copy trading is coming soon"><i /></button>
      <span className="copy-coming-soon">COMING SOON</span>
    </section>
  );
}

function DashboardOverview({ session, onLinkAccount }) {
  const hasAccount = Boolean(session.user.trader_account);

  return (
    <>
      {!hasAccount && <AccountPrompt onLink={onLinkAccount} />}
      {hasAccount && (
        <div className="account-connected-banner">
          <span className="connected-check">✓</span>
          <span><strong>Account details saved in Together</strong><small>The account has not been verified or connected to your broker.</small></span>
          <span className="connected-label"><i /> ON FILE</span>
        </div>
      )}
      <div className="dashboard-section-heading">
        <div><span className="section-kicker">THE BIG PICTURE</span><h2>Account overview</h2></div>
        <span className="sample-data-pill"><i /> SAMPLE DATA</span>
      </div>
      <div className="stats-grid">
        <StatCard label="SAMPLE BALANCE" value="$10,000.00" note="Illustrative only" icon="wallet" tone="lime" />
        <StatCard label="LIVE P&L (DEMO)" value="+$412.65" note="+2.85% simulated return" icon="trend" tone="green" graph />
        <StatCard label="TOTAL TRADES" value="142" note="78% sample win rate" icon="trades" tone="pink" />
      </div>
      <CopyControl />
      <TradesTable />
      <div className="dashboard-footnote"><Icon name="shield" size={14} /> Performance and open positions shown are illustrative only. No live trades are being copied.</div>
    </>
  );
}

export default function DashboardPage({ session, setSession, onNavigate, onSignOut, activePage }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const hasAccount = Boolean(session.user.trader_account);
  const accountLinked = (accountId) => {
    setSession((current) => ({
      ...current,
      user: { ...current.user, trader_account: accountId },
    }));
    onNavigate("dashboard");
  };

  return (
    <div className="dashboard-shell">
      <DashboardSidebar
        activePage={activePage}
        onClose={() => setSidebarOpen(false)}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
        open={sidebarOpen}
      />
      <main className="dashboard-main">
        <DashboardHeader user={session.user} onMenuClick={() => setSidebarOpen(true)} />
        <div className="dashboard-content">
          {activePage === "dashboard" && <DashboardOverview onLinkAccount={() => onNavigate("connect-account")} session={session} />}
          {activePage === "connect-account" && (
            <LinkAccountPage
              accountExists={hasAccount}
              onAccountLinked={accountLinked}
              onNavigate={onNavigate}
              token={session.token}
            />
          )}
          {!["dashboard", "connect-account"].includes(activePage) && <WorkInProgressPage page={activePage} />}
        </div>
      </main>
    </div>
  );
}
