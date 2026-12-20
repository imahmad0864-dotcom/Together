import Brand from "../Brand";
import Icon from "../Icon";

const items = [
  { label: "Master terminal", page: "dashboard", icon: "dashboard" },
  { label: "Copiers list", page: "copiers", icon: "users" },
  { label: "Signal history", page: "signals", icon: "history" },
  { label: "Strategy settings", page: "strategy", icon: "sliders" },
  { label: "Analytics", page: "analytics", icon: "chart" },
];

export default function MasterSidebar({ activePage, onNavigate, onSignOut, open, onClose }) {
  const navigate = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`dashboard-sidebar master-sidebar${open ? " sidebar-open" : ""}`}>
        <div className="dashboard-brand"><Brand onNavigate={() => navigate("dashboard")} /></div>
        <div className="master-sidebar-caption">MASTER TERMINAL</div>
        <nav className="dashboard-nav" aria-label="Master dashboard navigation">
          {items.map((item) => (
            <button
              aria-current={activePage === item.page ? "page" : undefined}
              className={`sidebar-link${activePage === item.page ? " sidebar-link-active" : ""}`}
              key={item.page}
              onClick={() => navigate(item.page)}
            >
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
              {item.page !== "dashboard" && <span className="sidebar-soon">SOON</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="master-broadcast-status"><i /> SIGNALS DISABLED</div>
          <button className="sidebar-signout" onClick={onSignOut}><Icon name="logout" size={16} /> Sign out</button>
        </div>
      </aside>
    </>
  );
}
