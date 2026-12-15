import Icon from "../components/Icon";

const pageDetails = {
  trades: { title: "Current trades", icon: "trades", copy: "Your copied positions and live trade updates will appear here." },
  history: { title: "Trade history", icon: "history", copy: "Reviewing past orders and performance will be available here." },
  calculator: { title: "Lot calculator", icon: "calculator", copy: "Plan position sizes with the lot calculator when it is ready." },
  traders: { title: "Top traders", icon: "users", copy: "More trader insights are on the way. For now, Together follows one master trader." },
  settings: { title: "Settings", icon: "settings", copy: "Account preferences and security controls are coming soon." },
};

export default function WorkInProgressPage({ page }) {
  const details = pageDetails[page] || pageDetails.trades;
  return (
    <section className="wip-panel">
      <div className="wip-icon"><Icon name={details.icon} size={24} /></div>
      <span className="section-kicker">UNDER CONSTRUCTION</span>
      <h2>{details.title}</h2>
      <p>{details.copy}</p>
      <span className="wip-tag"><i /> WORK IN PROGRESS</span>
    </section>
  );
}
