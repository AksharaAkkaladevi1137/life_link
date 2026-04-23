import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, Moon, Sun, Menu, X, Droplets } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const dashboardPath = user?.role === 'donor' ? '/donor/dashboard'
    : user?.role === 'recipient' ? '/recipient/dashboard'
    : user?.role === 'admin' ? '/admin' : null;

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="nav-logo">
            <div className="logo-icon">
              <Droplets size={18} />
            </div>
            <span>Life<span style={{ color: 'var(--red-500)' }}>Link</span></span>
          </Link>

          <div className="nav-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/find-blood" className={isActive('/find-blood')}>Find Blood</Link>
            {!user && <Link to="/donor/login" className={isActive('/donor/login')}>Donate</Link>}
            {dashboardPath && <Link to={dashboardPath} className={isActive(dashboardPath)}>Dashboard</Link>}
            {user?.role === 'admin' && <Link to="/admin" className={isActive('/admin')}>Admin</Link>}
          </div>

          <div className="nav-actions">
            <button
              className="btn btn-ghost btn-sm"
              onClick={toggle}
              title="Toggle theme"
              style={{ padding: '0.4rem 0.6rem', borderRadius: '50%' }}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button className="btn btn-outline-red btn-sm" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <>
                <Link to="/donor/login" className="btn btn-outline-red btn-sm">Donate</Link>
                <Link to="/recipient/login" className="btn btn-primary btn-sm">Find Blood</Link>
              </>
            )}

            <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>🏠 Home</Link>
        <Link to="/find-blood" className="nav-link" onClick={() => setMenuOpen(false)}>🩸 Find Blood</Link>
        {dashboardPath && <Link to={dashboardPath} className="nav-link" onClick={() => setMenuOpen(false)}>📊 Dashboard</Link>}
        {user ? (
          <button className="btn btn-outline-red btn-sm w-full" onClick={handleLogout}>Logout</button>
        ) : (
          <>
            <Link to="/donor/login" className="btn btn-outline-red btn-sm" onClick={() => setMenuOpen(false)}>Donate Blood</Link>
            <Link to="/recipient/login" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>Find Blood</Link>
          </>
        )}
        <button className="btn btn-ghost btn-sm" onClick={toggle}>
          {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
    </>
  );
}
