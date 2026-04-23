import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Droplets } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DonorLogin() {
  const { loginDonor } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    loginDonor({ name: 'Arjun Sharma', email: form.email, bloodGroup: 'O+', phone: '9876543210' });
    navigate('/donor/dashboard');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg,var(--red-600),var(--red-400))', borderRadius: 12, padding: '0.5rem 1rem', color: 'white', fontFamily: 'Outfit,sans-serif', fontWeight: 800 }}>
            <Droplets size={20} /> Donor Login
          </div>
        </div>
        <h1 className="auth-heading">Welcome Back, Donor!</h1>
        <p className="auth-sub">Login to your donor account</p>

        {error && (
          <div style={{ background: 'var(--red-100)', border: '1px solid var(--red-200)', borderRadius: 8, padding: '0.75rem 1rem', color: 'var(--red-700)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Phone / Email</label>
            <input className="form-input" placeholder="Phone number or email" value={form.email} onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setError(''); }} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input className="form-input" type={show ? 'text' : 'password'} placeholder="Your password" value={form.password} onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setError(''); }} style={{ paddingRight: '2.75rem' }} />
              <button type="button" onClick={() => setShow(s => !s)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)' }}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <a href="#" style={{ fontSize: '0.85rem', color: 'var(--red-600)' }}>Forgot password?</a>
          </div>

          <button className="btn btn-primary w-full" type="submit" disabled={loading}>
            {loading ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Logging in...</> : '🔐 Login as Donor'}
          </button>
        </form>

        <div className="auth-divider">or</div>
        <div style={{ background: 'var(--red-50)', border: '1px solid var(--red-200)', borderRadius: 8, padding: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          <strong>Demo:</strong> Use any email + password to login instantly.
        </div>

        <div className="auth-switch">
          New donor? <Link to="/donor/register">Create account</Link>
        </div>
        <div className="auth-switch" style={{ marginTop: '0.5rem' }}>
          Looking for blood? <Link to="/recipient/login" className="blue" style={{ color: 'var(--blue-600)' }}>Recipient Login</Link>
        </div>
      </div>
    </div>
  );
}
