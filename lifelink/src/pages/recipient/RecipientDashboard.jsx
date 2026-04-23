import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Droplets, MapPin, User, LogOut, Clock, CheckCircle, AlertTriangle, Send, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_DONORS, BLOOD_GROUPS } from '../../data/dummyData';
import DonorCard from '../../components/DonorCard';
import MapView from '../../components/MapView';

const URGENCY_LEVELS = ['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY'];
const HOSPITALS = ['Apollo Hospitals, Jubilee Hills', 'KIMS Hospital, Secunderabad', 'Yashoda Hospital, Somajiguda', 'Care Hospitals, Banjara Hills', 'Osmania General Hospital', 'Gandhi Hospital'];

const SIDEBAR_LINKS = [
  { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
  { icon: <Droplets size={18} />, label: 'Find Donors', id: 'find' },
  { icon: <Send size={18} />, label: 'My Requests', id: 'requests' },
  { icon: <User size={18} />, label: 'Profile', id: 'profile' },
];

export default function RecipientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState('overview');
  const [myRequests, setMyRequests] = useState([]);
  const [toasts, setToasts] = useState([]);

  const addToast = (msg) => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  const handleNewRequest = (req) => {
    setMyRequests(r => [req, ...r]);
    addToast('🩸 Blood request submitted! Donors are being notified.');
    setActive('requests');
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div style={{ position: 'fixed', top: 80, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {toasts.map(t => (
          <div key={t.id} className="animate-slideInLeft" style={{ background: 'var(--blue-600)', color: 'white', padding: '0.75rem 1.25rem', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', boxShadow: '0 4px 16px rgba(0,0,0,0.25)' }}>{t.msg}</div>
        ))}
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,var(--blue-700),var(--blue-500))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1rem' }}>
              {user?.name?.[0] || 'R'}
            </div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{user?.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Recipient</div>
            </div>
          </div>

          <div style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 10, padding: '0.875rem 1rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Active Requests</div>
            <div style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--blue-600)' }}>{myRequests.length}</div>
          </div>

          <nav className="sidebar-nav">
            {SIDEBAR_LINKS.map(l => (
              <button key={l.id} className={`sidebar-link blue ${active === l.id ? 'active' : ''}`} onClick={() => setActive(l.id)}>
                {l.icon} {l.label}
              </button>
            ))}
          </nav>

          <button className="sidebar-link" style={{ marginTop: 'auto', color: 'var(--red-600)' }} onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </aside>

        <main className="dashboard-main">
          {active === 'overview' && <RecipientOverview user={user} requests={myRequests} onFindDonors={() => setActive('find')} onNewRequest={() => setActive('find')} />}
          {active === 'find' && <FindDonorsTab onRequest={handleNewRequest} />}
          {active === 'requests' && <MyRequests requests={myRequests} />}
          {active === 'profile' && <RecipientProfile user={user} />}
        </main>
      </div>
    </div>
  );
}

function RecipientOverview({ user, requests, onNewRequest, onFindDonors }) {
  return (
    <div>
      <h1 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.25rem' }}>
        Hello, {user?.name?.split(' ')[0]}! 👋
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Find compatible blood donors near you instantly.</p>

      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {[
          { icon: <Send size={22} />, value: requests.length, label: 'Active Requests', color: 'blue' },
          { icon: <Heart size={22} />, value: '12', label: 'Donors Nearby', color: 'red' },
          { icon: <Clock size={22} />, value: '18 min', label: 'Avg Response Time', color: 'green' },
          { icon: <CheckCircle size={22} />, value: '98%', label: 'Match Rate', color: 'purple' },
        ].map((c, i) => (
          <div key={i} className="overview-card">
            <div className={`overview-icon ${c.color}`}>{c.icon}</div>
            <div>
              <div className="overview-value">{c.value}</div>
              <div className="overview-label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <button className="btn btn-blue btn-lg w-full" onClick={onFindDonors}>
          <Droplets size={20} /> Find Blood Donors
        </button>
        <button className="btn btn-outline-blue btn-lg w-full" onClick={onNewRequest}>
          <Send size={20} /> Submit Blood Request
        </button>
      </div>

      <div className="card p-6">
        <h3 style={{ fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertTriangle size={18} color="var(--blue-600)" /> Nearest Available Donors
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {DUMMY_DONORS.filter(d => d.available).slice(0, 3).map(d => (
            <DonorCard key={d.id} donor={d} compact />
          ))}
        </div>
      </div>
    </div>
  );
}

function FindDonorsTab({ onRequest }) {
  const [bloodGroup, setBloodGroup] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [form, setForm] = useState({ bloodGroup: '', units: 1, hospital: '', urgency: 'MEDIUM', notes: '' });
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filtered = bloodGroup
    ? DUMMY_DONORS.filter(d => d.bloodGroup === bloodGroup)
    : DUMMY_DONORS;

  const sorted = [...filtered].sort((a, b) => {
    if (a.available !== b.available) return b.available - a.available;
    return a.distance - b.distance;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.bloodGroup || !form.hospital) return;
    onRequest({ ...form, id: Date.now(), status: 'pending', timestamp: new Date().toISOString(), recipientName: 'You' });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.75rem' }}>Request Submitted!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>We've notified compatible donors near you. You'll receive responses shortly.</p>
        <button className="btn btn-blue btn-lg" onClick={() => setSubmitted(false)}>Submit Another Request</button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>Find Blood Donors</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Filter by blood group and browse nearby donors</p>

      {/* Filter & Controls */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <select className="form-input blue" style={{ width: 'auto' }} value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
          <option value="">All Blood Groups</option>
          {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
        </select>
        <button className={`btn btn-sm ${showMap ? 'btn-blue' : 'btn-outline-blue'}`} onClick={() => setShowMap(s => !s)}>
          <MapPin size={14} /> {showMap ? 'Hide Map' : 'Show Map'}
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(s => !s)}>
          <Send size={14} /> {showForm ? 'Hide Form' : 'Submit Request'}
        </button>
      </div>

      {/* Request Form */}
      {showForm && (
        <div className="alert-card blue" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>📋 Blood Request Form</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Blood Group *</label>
                <select className="form-input blue" value={form.bloodGroup} onChange={e => setForm(f => ({ ...f, bloodGroup: e.target.value }))}>
                  <option value="">-- Select --</option>
                  {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Units Needed</label>
                <input type="number" min={1} max={10} className="form-input blue" value={form.units} onChange={e => setForm(f => ({ ...f, units: e.target.value }))} />
              </div>
            </div>
            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Hospital *</label>
                <select className="form-input blue" value={form.hospital} onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))}>
                  <option value="">-- Select Hospital --</option>
                  {HOSPITALS.map(h => <option key={h}>{h}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Urgency Level</label>
                <select className="form-input blue" value={form.urgency} onChange={e => setForm(f => ({ ...f, urgency: e.target.value }))}>
                  {URGENCY_LEVELS.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>
            <button className="btn btn-blue w-full" type="submit">🩸 Submit Blood Request</button>
          </form>
        </div>
      )}

      {/* Map */}
      {showMap && (
        <div style={{ marginBottom: '1.5rem' }}>
          <MapView donors={sorted} height="350px" />
        </div>
      )}

      {/* Donor List */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          {sorted.length} donors found
        </span>
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Sorted by availability & distance</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {sorted.map(d => (
          <DonorCard key={d.id} donor={d} onContact={donor => alert(`Calling ${donor.name} at ${donor.phone}`)} />
        ))}
      </div>
    </div>
  );
}

function MyRequests({ requests }) {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>My Blood Requests</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Track the status of your requests</p>

      {requests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <p>No requests yet. Submit a blood request to get started.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          {requests.map((r, i) => (
            <div key={i} className="card p-5">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div className="blood-badge">{r.bloodGroup}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{r.hospital}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{r.units} unit(s) · {new Date(r.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className={`badge urgency-${r.urgency}`}>{r.urgency}</span>
                  <span className="badge" style={{ background: 'var(--blue-100)', color: 'var(--blue-700)' }}>🔄 {r.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RecipientProfile({ user }) {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem' }}>My Profile</h2>
      <div className="card p-6" style={{ maxWidth: 500 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,var(--blue-700),var(--blue-500))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1.5rem' }}>
            {user?.name?.[0]}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>{user?.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Recipient Account</div>
          </div>
        </div>
        {[
          ['📧 Email', user?.email || 'Not set'],
          ['📱 Phone', user?.phone || 'Not set'],
          ['📍 Location', user?.location || 'Hyderabad'],
          ['🩸 Blood Group', user?.bloodGroup || 'Not set'],
          ['👤 Relation', user?.relation || 'Self'],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.875rem 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{label}</span>
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
