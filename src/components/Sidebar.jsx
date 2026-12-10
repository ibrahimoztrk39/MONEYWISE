
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>MONEYWISE</h2>
        <span>Personal Finance</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/transactions">
          Transactions
        </NavLink>

        <NavLink to="/budgets">
          Budgets
        </NavLink>

        <NavLink to="/settings">
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>Manage your money wisely.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
