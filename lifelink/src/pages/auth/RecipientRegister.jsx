import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, MapPin, Droplets } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BLOOD_GROUPS } from '../../data/dummyData';

const RELATIONS = ['Self', 'Spouse', 'Parent', 'Child', 'Sibling', 'Friend', 'Other'];

export default function RecipientRegister() {
  const { loginRecipient } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', bloodGroup: '', password: '', confirm: '',
    location: '', relation: '',
  });
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.phone || form.phone.length < 10) e.phone = 'Valid 10-digit phone required';
    if (!form.password || form.password.length < 6) e.password = 'Password must be 6+ characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.relation) e.relation = 'Please select your relation to patient';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    loginRecipient(form);
    navigate('/recipient/dashboard');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: 560 }}>
        <div className="auth-logo">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg,var(--blue-700),var(--blue-500))', borderRadius: 12, padding: '0.5rem 1rem', color: 'white', fontFamily: 'Outfit,sans-serif', fontWeight: 800 }}>
            <Droplets size={20} /> Find Blood
          </div>
        </div>
        <h1 className="auth-heading" style={{ backgroundImage: 'linear-gradient(135deg,var(--blue-700),var(--blue-500))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Create Recipient Account
        </h1>
        <p className="auth-sub">Register to find blood donors near you in minutes</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input blue" placeholder="Kavya Menon" value={form.name} onChange={e => set('name', e.target.value)} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input className="form-input blue" placeholder="9876543210" type="tel" maxLength={10} value={form.phone} onChange={e => set('phone', e.target.value)} />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Email (Optional)</label>
              <input className="form-input blue" placeholder="you@email.com" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Blood Group Needed</label>
              <select className="form-input blue" value={form.bloodGroup} onChange={e => set('bloodGroup', e.target.value)}>
                <option value="">-- Select --</option>
                {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location *</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input className="form-input blue" placeholder="City, State" value={form.location} onChange={e => set('location', e.target.value)} />
              <button type="button" className="btn btn-outline-blue btn-sm" onClick={() => set('location', 'Hyderabad, Telangana')} style={{ flexShrink: 0 }}>
                <MapPin size={14} /> Auto
              </button>
            </div>
            {errors.location && <span className="form-error">{errors.location}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Relation to Patient *</label>
            <select className="form-input blue" value={form.relation} onChange={e => set('relation', e.target.value)}>
              <option value="">-- Select --</option>
              {RELATIONS.map(r => <option key={r}>{r}</option>)}
            </select>
            {errors.relation && <span className="form-error">{errors.relation}</span>}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Password *</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input blue" type={show ? 'text' : 'password'} placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} style={{ paddingRight: '2.75rem' }} />
                <button type="button" onClick={() => setShow(s => !s)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)' }}>
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input className="form-input blue" type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} />
              {errors.confirm && <span className="form-error">{errors.confirm}</span>}
            </div>
          </div>

          <button className="btn btn-blue w-full" type="submit" disabled={loading}>
            {loading ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2, borderTopColor: 'white' }} /> Creating Account...</> : '🔍 Register & Find Blood'}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/recipient/login" className="blue" style={{ color: 'var(--blue-600)' }}>Login here</Link>
        </div>
        <div className="auth-switch" style={{ marginTop: '0.5rem' }}>
          Want to donate? <Link to="/donor/register">Register as Donor</Link>
        </div>
      </div>
    </div>
  );
}
