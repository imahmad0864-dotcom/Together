import Icon from "../Icon";

export default function StatCard({ label, value, note, icon, tone, graph }) {
  return (
    <article className={`stat-card stat-card-${tone}`}>
      <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon name={icon} size={17} /></span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-bottom"><span className="stat-note">{note}</span>{graph && <span className="stat-mini-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>}</div>
    </article>
  );
}
