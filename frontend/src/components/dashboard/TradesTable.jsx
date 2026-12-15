const trades = [
  { pair: "XAU / USD", name: "Gold spot", entry: "2,042.50", size: "0.50 LOT", current: "2,048.20", pnl: "+$285.00", positive: true },
  { pair: "BTC / USD", name: "Bitcoin", entry: "64,250.00", size: "0.25 LOT", current: "64,410.00", pnl: "+$160.00", positive: true },
  { pair: "EUR / USD", name: "Euro / US dollar", entry: "1.08520", size: "1.00 LOT", current: "1.08420", pnl: "-$32.35", positive: false },
  { pair: "ETH / USD", name: "Ethereum", entry: "3,420.00", size: "0.40 LOT", current: "3,425.50", pnl: "+$45.00", positive: true },
];

export default function TradesTable() {
  return (
    <section className="trades-panel">
      <div className="panel-titlebar">
        <div className="window-dots"><i /><i /><i /></div>
        <h2>Current copied trades</h2>
        <span className="panel-live"><i /> SAMPLE</span>
        <button className="panel-more" disabled aria-label="More trade actions">···</button>
      </div>
      <div className="trades-table-wrap">
        <table className="trades-table">
          <thead>
            <tr><th>PAIR / ASSET</th><th>MASTER TRADER</th><th>ENTRY PRICE</th><th>LOT SIZE</th><th>CURRENT</th><th>P&amp;L</th><th>STATUS</th></tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr key={trade.pair}>
                <td><strong>{trade.pair}</strong><small>{trade.name}</small></td>
                <td>Master Trader</td><td>{trade.entry}</td><td>{trade.size}</td><td>{trade.current}</td>
                <td className={trade.positive ? "trade-profit" : "trade-loss"}>{trade.pnl}</td>
                <td><span className="trade-status"><i /> COPIED</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footnote">Illustrative sample trades · Not connected to a live market</div>
    </section>
  );
}
