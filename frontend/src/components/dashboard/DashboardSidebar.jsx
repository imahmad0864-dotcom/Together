import Brand from "../Brand";
import Icon from "../Icon";

const navigation = [
  { label: "Dashboard", icon: "dashboard", page: "dashboard" },
  { label: "Current trades", icon: "trades", page: "trades" },
  { label: "Trade history", icon: "history", page: "history" },
  { label: "Lot calculator", icon: "calculator", page: "calculator" },
  { label: "Top traders", icon: "users", page: "traders" },
  { label: "Settings", icon: "settings", page: "settings" },
];

export default function DashboardSidebar({ activePage, onNavigate, onSignOut, open, onClose }) {
  const navigate = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`dashboard-sidebar${open ? " sidebar-open" : ""}`}>
        <div className="dashboard-brand"><Brand onNavigate={() => navigate("dashboard")} /></div>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navigation.map((item) => (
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
          <div className="sidebar-sync"><i /> DEMO MODE</div>
          <button className="sidebar-signout" onClick={onSignOut}><Icon name="logout" size={16} /> Sign out</button>
        </div>
      </aside>
    </>
  );
}
