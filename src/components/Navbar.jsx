import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const appName = import.meta.env.VITE_APP_NAME || 'Sistem Pemira Kampus';
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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
            {isAuthenticated ? (
              <NavLink
                to="/kandidat/tambah"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                + Tambah
              </NavLink>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Login
                </NavLink>
                <NavLink to="/register" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Register
                </NavLink>
              </>
            )}
          </nav>

          {isAuthenticated && (
            <div className="user-controls">
              <span className="user-pill">{user?.nama || user?.email || 'Admin'}</span>
              <button type="button" onClick={handleLogout} className="btn-outline btn-sm">
                Logout
              </button>
            </div>
          )}

          <span className="npm-badge">
            <span className="npm-dot" />
            NPM: {npm}
          </span>
        </div>
      </div>
    </header>
  );
}