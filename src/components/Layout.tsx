import { NavLink, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <a href="/" className="brand">
            <span className="brand-dot" />
            楽Tech!           
          </a>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              ホーム
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span>&copy; 2026 楽Tech!. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
