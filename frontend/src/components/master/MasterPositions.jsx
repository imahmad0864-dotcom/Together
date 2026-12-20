import Icon from "../Icon";

const positions = [
  { asset: "BTC/USD", side: "—", entry: "—", lots: "—", current: "—", pnl: "—", copiers: "—" },
  { asset: "ETH/USD", side: "—", entry: "—", lots: "—", current: "—", pnl: "—", copiers: "—" },
  { asset: "SOL/USD", side: "—", entry: "—", lots: "—", current: "—", pnl: "—", copiers: "—" },
];

export default function MasterPositions() {
  return (
    <section className="master-window master-positions-window">
      <div className="master-window-title">
        <div className="window-dots"><i /><i /><i /></div>
        <h2>Current master positions // live_copied_trades.exe</h2>
        <span className="panel-live"><i /> NOT CONNECTED</span>
        <Icon name="close" size={15} className="master-title-icon" />
      </div>
      <div className="trades-table-wrap">
        <table className="trades-table master-positions-table">
          <thead><tr><th>ASSET / TYPE</th><th>ENTRY PRICE</th><th>LOT SIZE</th><th>CURRENT</th><th>LIVE P&amp;L</th><th>SYNCED COPIERS</th><th>STATUS</th></tr></thead>
          <tbody>
            {positions.map((position) => (
              <tr key={position.asset}>
                <td><strong>{position.asset}</strong><small>Awaiting master trade</small></td>
                <td>{position.entry}</td><td>{position.lots}</td><td>{position.current}</td><td>{position.pnl}</td><td>{position.copiers}</td>
                <td><span className="position-not-active"><i /> NO POSITION</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="master-positions-footer"><Icon name="shield" size={14} /> Trade broadcasts will be available when master trade APIs are connected.</div>
    </section>
  );
}
