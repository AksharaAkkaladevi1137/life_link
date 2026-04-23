import { Link } from 'react-router-dom';
import { Droplets, Heart, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div className="logo-icon" style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#e11d48,#f43f5e)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <Droplets size={16} />
              </div>
              <span style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.25rem', color: 'white' }}>
                Life<span style={{ color: '#f43f5e' }}>Link</span>
              </span>
            </Link>
            <p>Connecting blood donors with recipients in real-time. Every drop counts. Save a life today.</p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              {['📘', '🐦', '📸', '🔗'].map((icon, i) => (
                <button key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.875rem' }}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="footer-heading">Quick Links</p>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/find-blood">Find Blood</Link>
              <Link to="/donor/register">Become a Donor</Link>
              <Link to="/recipient/register">Request Blood</Link>
              <Link to="/admin">Admin Panel</Link>
            </div>
          </div>

          <div>
            <p className="footer-heading">Blood Groups</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => (
                <span key={g} className="badge badge-red" style={{ fontSize: '0.75rem' }}>{g}</span>
              ))}
            </div>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '1rem', lineHeight: 1.6 }}>
              All blood types are needed. Regular donation can save up to 3 lives.
            </p>
          </div>

          <div>
            <p className="footer-heading">Contact</p>
            <div className="footer-links">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={13} /> 1800-LIFELINK
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={13} /> help@lifelink.in
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={13} /> Hyderabad, India
              </span>
            </div>
            <div style={{ marginTop: '1rem', background: 'rgba(225,29,72,0.15)', border: '1px solid rgba(225,29,72,0.3)', borderRadius: 8, padding: '0.75rem', fontSize: '0.8125rem', color: '#fda4af' }}>
              🚨 Emergency Helpline: <strong>108</strong>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 LifeLink. Made with <Heart size={12} style={{ display: 'inline', color: '#f43f5e', verticalAlign: 'middle' }} /> for humanity.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: '#64748b', fontSize: '0.85rem' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#64748b', fontSize: '0.85rem' }}>Terms</a>
            <a href="#" style={{ color: '#64748b', fontSize: '0.85rem' }}>Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
