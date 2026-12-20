import Icon from "../Icon";

export default function MasterMetrics() {
  return (
    <section className="master-window master-metrics-window">
      <div className="master-window-title">
        <div className="window-dots"><i /><i /><i /></div>
        <h2>Master performance // metrics.exe</h2>
        <Icon name="chart" size={15} className="master-title-icon" />
      </div>
      <div className="master-metrics-content">
        <div className="metric-item"><span>MASTER WIN RATE</span><strong>—</strong><small>Waiting for trade history</small></div>
        <div className="metric-item metric-pnl"><span>TODAY'S P&amp;L</span><strong>—</strong><small>Live performance unavailable</small></div>
        <div className="metric-item metric-risk"><span>ACTIVE RISK</span><strong>—</strong><small>Risk analytics coming soon</small></div>
        <div className="metric-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
        <span className="metrics-sample-label">AWAITING LIVE ACCOUNT DATA</span>
      </div>
    </section>
  );
}
