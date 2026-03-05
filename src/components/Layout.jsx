import { NavLink, Outlet } from "react-router-dom";
import { useDirectory } from "../context/DirectoryContext";

const navItems = [
  { to: "/", label: "Home", icon: "⌂", end: true },
  { to: "/families", label: "Families", icon: "👨‍👩‍👧" },
  { to: "/groups", label: "Groups", icon: "◎" },
  { to: "/staff", label: "Staff", icon: "✦" },
  { to: "/birthdays", label: "Birthdays", icon: "♡" },
];

export default function Layout() {
  const { logout } = useDirectory();

  return (
    <div className="app-shell">
      <header className="topbar">
        <span className="topbar-brand">&#9962; Directory</span>
        <button className="topbar-logout" onClick={logout}>Sign out</button>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {navItems.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `bottom-nav-item${isActive ? " active" : ""}`}
          >
            <span className="bottom-nav-icon">{icon}</span>
            <span className="bottom-nav-label">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
