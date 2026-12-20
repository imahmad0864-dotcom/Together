import Icon from "../Icon";

const content = {
  copiers: { title: "Copiers list", icon: "users", copy: "Your follower list and copier account status will appear here." },
  signals: { title: "Signal history", icon: "history", copy: "Broadcast signals and order history will be available here." },
  strategy: { title: "Strategy settings", icon: "sliders", copy: "Manage strategy details when the master settings API is ready." },
  analytics: { title: "Analytics", icon: "chart", copy: "Performance and risk analytics are being prepared." },
};

export default function MasterWorkInProgress({ page }) {
  const current = content[page] || content.copiers;
  return (
    <section className="wip-panel master-wip-panel">
      <div className="wip-icon"><Icon name={current.icon} size={24} /></div>
      <span className="section-kicker">MASTER PORTAL</span>
      <h2>{current.title}</h2>
      <p>{current.copy}</p>
      <span className="wip-tag"><i /> WORK IN PROGRESS</span>
    </section>
  );
}
