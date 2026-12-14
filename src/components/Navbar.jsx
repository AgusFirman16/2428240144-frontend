import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const appName = import.meta.env.VITE_APP_NAME || 'Sistem Pemira Kampus';
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">PR</span>
          <div className="brand-text">
            <strong>{appName}</strong>
            <small>Portal Pemilihan Raya Kampus</small>
          </div>
        </Link>

        <div className="nav-right">
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Beranda
            </NavLink>
            <NavLink to="/kandidat" className={({ isActive }) => (isActive ? 'active' : '')}>
              Daftar Kandidat
            </NavLink>
          </nav>

          <span className="npm-badge">
            <span className="npm-dot" />
            NPM: {npm}
          </span>
        </div>
      </div>
    </header>
  );
}