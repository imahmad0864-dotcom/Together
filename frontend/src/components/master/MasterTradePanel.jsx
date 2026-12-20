import { useState } from "react";
import Icon from "../Icon";

export default function MasterTradePanel({ coins }) {
  const [assetId, setAssetId] = useState(coins[0]?.id || "bitcoin");
  const selected = coins.find((coin) => coin.id === assetId);

  return (
    <section className="master-window master-trade-window">
      <div className="master-window-title">
        <div className="window-dots"><i /><i /><i /></div>
        <h2>Open master trade // order_exec.exe</h2>
        <span className="window-action-mark">⌕</span>
      </div>
      <div className="master-trade-content">
        <label className="master-asset-select">
          <span>ASSET</span>
          <select value={assetId} onChange={(event) => setAssetId(event.target.value)}>
            {coins.map((coin) => <option key={coin.id} value={coin.id}>{coin.symbol}/USD</option>)}
          </select>
        </label>
        <div className="master-order-side">
          <button type="button" className="order-buy" disabled>[ BUY ]</button>
          <button type="button" className="order-sell" disabled>[ SELL ]</button>
        </div>
        <div className="master-order-fields">
          <label><span>LOT SIZE</span><input aria-label="Lot size" defaultValue="0.10 LOT" disabled /></label>
          <label><span>STOP LOSS</span><input aria-label="Stop loss" placeholder="Set stop loss" disabled /></label>
          <label><span>TAKE PROFIT</span><input aria-label="Take profit" placeholder="Set take profit" disabled /></label>
        </div>
        <div className="master-order-summary">
          <span>SELECTED ASSET <strong>{selected?.symbol || "BTC"}/USD</strong></span>
          <span>LAST PRICE <strong>{typeof selected?.priceUsd === "number" ? `$${selected.priceUsd.toLocaleString("en-US", { maximumFractionDigits: 2 })}` : "—"}</strong></span>
        </div>
        <button type="button" className="master-execute-button" disabled>
          EXECUTE &amp; BROADCAST <Icon name="activity" size={15} />
        </button>
        <span className="master-action-note">ORDER EXECUTION IS NOT AVAILABLE YET</span>
      </div>
    </section>
  );
}
