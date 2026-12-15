import Icon from "../Icon";

export default function DashboardHeader({ user, onMenuClick }) {
  const firstName = user.name?.trim().split(/\s+/)[0] || "Trader";

  return (
    <header className="dashboard-header">
      <div className="dashboard-header-title">
        <button className="dashboard-menu-button" onClick={onMenuClick} aria-label="Open navigation">
          <Icon name="menu" size={20} />
        </button>
        <div><span className="dashboard-greeting">YOUR OVERVIEW</span><h1>Welcome back, {firstName}</h1></div>
      </div>
      <div className="dashboard-header-actions">
        <span className="account-status"><i /> SAMPLE DATA</span>
        <button className="dash-action dash-action-primary" disabled title="Deposits are not available yet">
          <Icon name="plus" size={15} /> Deposit
        </button>
        <button className="dash-action" disabled title="Withdrawals are not available yet">Withdraw</button>
        <div className="user-avatar" aria-label={`Signed in as ${user.name || user.email}`}>
          {(user.name || user.email || "T").slice(0, 1).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
