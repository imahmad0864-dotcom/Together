import { useCallback, useEffect, useState } from "react";
import Icon from "../components/Icon";
import AssetPriceCard from "../components/master/AssetPriceCard";
import MasterMetrics from "../components/master/MasterMetrics";
import MasterPositions from "../components/master/MasterPositions";
import MasterSidebar from "../components/master/MasterSidebar";
import MasterTradePanel from "../components/master/MasterTradePanel";
import MasterWorkInProgress from "../components/master/MasterWorkInProgress";

const EMPTY_PRICES = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
];

function formatUpdatedAt(timestamp) {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function MasterHeader({ master, onMenuClick }) {
  return (
    <header className="master-dashboard-header">
      <div className="dashboard-header-title">
        <button className="dashboard-menu-button" onClick={onMenuClick} aria-label="Open navigation">
          <Icon name="menu" size={20} />
        </button>
        <div className="master-user-mark">M</div>
        <div><span className="dashboard-greeting">MASTER TRADER</span><h1>{master?.name || "Master terminal"}</h1></div>
      </div>
      <div className="master-header-stats">
        <span className="master-header-pill"><Icon name="users" size={14} /> COPIERS: <strong>—</strong></span>
        <span className="master-header-pill"><Icon name="wallet" size={14} /> AUM: <strong>—</strong></span>
        <button className="master-edit-button" disabled title="Strategy settings are not connected">
          EDIT STRATEGY
        </button>
      </div>
    </header>
  );
}

function LivePrices({ prices, updatedAt, loading, error, onRefresh }) {
  return (
    <section className="master-prices-section">
      <div className="master-section-topline">
        <div><span className="section-kicker">SELECTABLE CRYPTO ASSETS</span><h2>Live market prices</h2></div>
        <div className="price-refresh-area">
          {updatedAt && <span className="price-updated">UPDATED {formatUpdatedAt(updatedAt)}</span>}
          <button className="price-refresh-button" disabled={loading} onClick={onRefresh}>
            <Icon name="refresh" size={14} className={loading ? "refresh-spinning" : ""} />
            {loading ? "LOADING" : "REFRESH"}
          </button>
        </div>
      </div>
      {error && <div className="master-price-error" role="status">{error}</div>}
      <div className="master-assets-grid">
        {prices.map((coin, index) => <AssetPriceCard key={coin.id} coin={coin} index={index} />)}
      </div>
      <p className="prices-disclaimer">CoinGecko spot prices in USD. Prices are fetched on demand; refresh manually for updates.</p>
    </section>
  );
}

export default function MasterDashboardPage({ onNavigate, onMasterInvalid }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [master, setMaster] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [prices, setPrices] = useState(EMPTY_PRICES);
  const [updatedAt, setUpdatedAt] = useState("");
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceError, setPriceError] = useState("");

  const fetchPrices = useCallback(async () => {
    setPriceLoading(true);
    setPriceError("");
    try {
      const response = await fetch("/api/crypto/prices");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to load crypto prices.");
      if (!Array.isArray(result.prices)) throw new Error("The price service returned an unexpected response.");
      setPrices(result.prices);
      setUpdatedAt(result.updatedAt || "");
    } catch (error) {
      setPriceError(error instanceof TypeError
        ? "Could not reach the price service. Check the backend connection."
        : error.message);
    } finally {
      setPriceLoading(false);
    }
  }, []);

  const verifySession = useCallback(async () => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const response = await fetch("/api/master/session", { credentials: "include" });
      if (response.status === 401) {
        onMasterInvalid();
        return;
      }
      const result = await response.json();
      if (!response.ok || !result.master) {
        throw new Error(result.error || "Unable to verify the master session.");
      }
      setMaster(result.master);
      await fetchPrices();
    } catch (error) {
      setAuthError(error instanceof TypeError
        ? "Could not reach the server to verify your master session."
        : error.message);
    } finally {
      setAuthLoading(false);
    }
  }, [fetchPrices, onMasterInvalid]);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const signOut = async () => {
    try {
      const response = await fetch("/api/master/logout", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Unable to end the master session.");
      onNavigate("master-login");
    } catch (error) {
      setPriceError(error instanceof TypeError
        ? "Could not reach the server to sign out."
        : error.message);
    }
  };

  if (authLoading) {
    return (
      <main className="master-session-loading">
        <span className="master-loading-spinner" />
        <p>Verifying master session...</p>
      </main>
    );
  }

  if (authError) {
    return (
      <main className="master-session-loading">
        <Icon name="shield" size={25} />
        <p>{authError}</p>
        <button className="price-refresh-button" onClick={verifySession}>Retry session check</button>
      </main>
    );
  }

  return (
    <div className="dashboard-shell master-dashboard-shell">
      <MasterSidebar
        activePage={activePage}
        onClose={() => setSidebarOpen(false)}
        onNavigate={setActivePage}
        onSignOut={signOut}
        open={sidebarOpen}
      />
      <main className="dashboard-main">
        <MasterHeader master={master} onMenuClick={() => setSidebarOpen(true)} />
        <div className="master-dashboard-content">
          {activePage === "dashboard" ? (
            <>
              <LivePrices
                error={priceError}
                loading={priceLoading}
                onRefresh={fetchPrices}
                prices={prices}
                updatedAt={updatedAt}
              />
              <div className="master-panels-grid">
                <MasterTradePanel coins={prices} />
                <MasterMetrics />
              </div>
              <MasterPositions />
              <p className="master-dashboard-disclaimer"><Icon name="shield" size={14} /> Order execution, trade metrics, copier counts, and position synchronization are not connected yet.</p>
            </>
          ) : (
            <MasterWorkInProgress page={activePage} />
          )}
        </div>
      </main>
    </div>
  );
}
