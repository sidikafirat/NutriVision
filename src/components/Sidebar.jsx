import { NavLink } from "react-router-dom";

const navItems = [
  { path: "/", icon: "⊞", label: "Dashboard" },
  { path: "/analyze", icon: "🔍", label: "Besin Analizi" },
  { path: "/reports", icon: "📊", label: "Raporlar" },
  { path: "/iot", icon: "⚡", label: "IoT Tartı" },
  { path: "/profile", icon: "👤", label: "Profil"  }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>◈</span> Nutri<span>AI</span>
      </div>


      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              "nav-item" + (isActive ? " active" : "")
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
          
        ))}

      </nav>

      <div className="sidebar-bottom">
        <div className="user-card">
          <div className="user-avatar">SF</div>
          <div className="user-info">
            <div className="user-name">Sıdıka Firat</div>
            <div className="user-sub">BTU · BM</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;