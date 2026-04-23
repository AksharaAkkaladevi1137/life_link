import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, MapPin, Droplets, User, Phone, Mail, Calendar, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BLOOD_GROUPS } from '../../data/dummyData';

export default function DonorRegister() {
  const { loginDonor } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', bloodGroup: '', phone: '', email: '', password: '', confirm: '',
    location: '', lastDonation: '', available: true, health: false,
  });
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.bloodGroup) e.bloodGroup = 'Select your blood group';
    if (!form.phone || form.phone.length < 10) e.phone = 'Valid 10-digit phone required';
    if (!form.password || form.password.length < 6) e.password = 'Password must be 6+ characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.health) e.health = 'Please confirm health declaration';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    loginDonor(form);
    navigate('/donor/dashboard');
  };

  const autoDetect = () => set('location', 'Hyderabad, Telangana');

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: 560 }}>
        <div className="auth-logo">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg,var(--red-600),var(--red-400))', borderRadius: 12, padding: '0.5rem 1rem', color: 'white', fontFamily: 'Outfit,sans-serif', fontWeight: 800 }}>
            <Droplets size={20} /> LifeLink Donor
          </div>
        </div>
        <h1 className="auth-heading">Create Donor Account</h1>
        <p className="auth-sub">Join as a blood donor and save lives near you</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" placeholder="Arjun Sharma" value={form.name} onChange={e => set('name', e.target.value)} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Blood Group *</label>
              <select className="form-input" value={form.bloodGroup} onChange={e => set('bloodGroup', e.target.value)}>
                <option value="">-- Select --</option>
                {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
              </select>
              {errors.bloodGroup && <span className="form-error">{errors.bloodGroup}</span>}
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input className="form-input" placeholder="9876543210" type="tel" maxLength={10} value={form.phone} onChange={e => set('phone', e.target.value)} />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Email (optional)</label>
              <input className="form-input" placeholder="you@email.com" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location *</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input className="form-input" placeholder="City, State" value={form.location} onChange={e => set('location', e.target.value)} />
              <button type="button" className="btn btn-outline-red btn-sm" onClick={autoDetect} style={{ flexShrink: 0 }}>
                <MapPin size={14} /> Auto
              </button>
            </div>
            {errors.location && <span className="form-error">{errors.location}</span>}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Last Donation Date</label>
              <input className="form-input" type="date" value={form.lastDonation} onChange={e => set('lastDonation', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Availability</label>
              <div className="toggle-wrap" style={{ paddingTop: '0.6rem' }}>
                <button type="button" className={`toggle ${form.available ? 'on' : ''}`} onClick={() => set('available', !form.available)} />
                <span style={{ fontSize: '0.9rem', color: form.available ? 'var(--red-600)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {form.available ? '✅ Available' : '❌ Not Available'}
                </span>
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Password *</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" type={show ? 'text' : 'password'} placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} style={{ paddingRight: '2.75rem' }} />
                <button type="button" onClick={() => setShow(s => !s)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)' }}>
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input className="form-input" type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} />
              {errors.confirm && <span className="form-error">{errors.confirm}</span>}
            </div>
          </div>

          <div className="checkbox-group">
            <input type="checkbox" id="health" checked={form.health} onChange={e => { set('health', e.target.checked); }} />
            <label htmlFor="health" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.5 }}>
              I declare that I am in good health, above 18 years, weigh more than 50 kg, and haven't donated blood in the last 3 months.
            </label>
          </div>
          {errors.health && <span className="form-error">{errors.health}</span>}

          <button className="btn btn-primary w-full" type="submit" disabled={loading}>
            {loading ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Creating Account...</> : '🩸 Register as Donor'}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/donor/login">Login here</Link>
        </div>
        <div className="auth-switch" style={{ marginTop: '0.5rem' }}>
          Need blood instead? <Link to="/recipient/register" className="blue" style={{ color: 'var(--blue-600)' }}>Register as Recipient</Link>
        </div>
      </div>
    </div>
  );
}
