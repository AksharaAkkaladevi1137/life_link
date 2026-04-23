import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Heart, Bell, User, LogOut, Clock, CheckCircle, XCircle, Phone, Droplets } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_REQUESTS, DONOR_HISTORY } from '../../data/dummyData';

const SIDEBAR_LINKS = [
  { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
  { icon: <Bell size={18} />, label: 'Requests', id: 'requests' },
  { icon: <Heart size={18} />, label: 'Donation History', id: 'history' },
  { icon: <User size={18} />, label: 'Profile', id: 'profile' },
];

export default function DonorDashboard() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState('overview');
  const [available, setAvailable] = useState(user?.available ?? true);
  const [requests, setRequests] = useState(DUMMY_REQUESTS.filter(r => r.status === 'pending'));
  const [toasts, setToasts] = useState([]);

  const toggleAvailability = () => {
    const next = !available;
    setAvailable(next);
    updateUser({ available: next });
    addToast(next ? '✅ You are now Available!' : '❌ Status set to Unavailable', next ? 'green' : 'red');
  };

  const addToast = (msg, color = 'red') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, color }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };

  const handleRequest = (reqId, action) => {
    setRequests(r => r.filter(x => x.id !== reqId));
    addToast(action === 'accept' ? '🩸 Request Accepted! Please proceed to the hospital.' : '❌ Request Declined.', action === 'accept' ? 'green' : 'red');
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      {/* Toast notifications */}
      <div style={{ position: 'fixed', top: 80, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {toasts.map(t => (
          <div key={t.id} className="animate-slideInLeft" style={{
            background: t.color === 'green' ? '#16a34a' : 'var(--red-600)',
            color: 'white', padding: '0.75rem 1.25rem', borderRadius: 10,
            fontWeight: 600, fontSize: '0.875rem', boxShadow: '0 4px 16px rgba(0,0,0,0.25)'
          }}>{t.msg}</div>
        ))}
      </div>

      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div className="blood-badge" style={{ width: 46, height: 46, fontSize: '1rem' }}>{user?.bloodGroup}</div>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{user?.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Donor · {user?.donations || 8} donations</div>
            </div>
          </div>

          {/* Availability Toggle */}
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.875rem 1rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Availability Status</div>
            <div className="toggle-wrap">
              <button className={`toggle ${available ? 'on' : ''}`} onClick={toggleAvailability} />
              <span style={{ fontWeight: 700, color: available ? '#16a34a' : 'var(--text-muted)', fontSize: '0.9rem' }}>
                {available ? '🟢 Available' : '🔴 Unavailable'}
              </span>
            </div>
          </div>

          <nav className="sidebar-nav">
            {SIDEBAR_LINKS.map(l => (
              <button key={l.id} className={`sidebar-link ${active === l.id ? 'active' : ''}`} onClick={() => setActive(l.id)}>
                {l.icon} {l.label}
              </button>
            ))}
          </nav>

          <button className="sidebar-link" style={{ marginTop: 'auto', color: 'var(--red-600)', cursor: 'pointer' }} onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="dashboard-main">
          {active === 'overview' && <Overview user={user} available={available} requests={requests} />}
          {active === 'requests' && <Requests requests={DUMMY_REQUESTS} onHandle={handleRequest} />}
          {active === 'history' && <History />}
          {active === 'profile' && <Profile user={user} />}
        </main>
      </div>
    </div>
  );
}

function Overview({ user, available, requests }) {
  return (
    <div>
      <h1 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.25rem' }}>
        Welcome back, {user?.name?.split(' ')[0]}! 👋
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Here's your donation activity at a glance.</p>

      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {[
          { icon: <Heart size={22} />, value: user?.donations || 8, label: 'Total Donations', color: 'red' },
          { icon: <Droplets size={22} />, value: '3', label: 'Lives Saved', color: 'green' },
          { icon: <Bell size={22} />, value: requests.length, label: 'Pending Requests', color: 'blue' },
          { icon: <Clock size={22} />, value: '2024-10-15', label: 'Last Donation', color: 'purple' },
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

      {requests.length > 0 && (
        <div className="card p-6">
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} color="var(--red-600)" /> Incoming Blood Requests
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {requests.map(r => (
              <RequestCard key={r.id} req={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RequestCard({ req, onHandle }) {
  return (
    <div className="alert-card">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
          <div className="blood-badge">{req.bloodGroup}</div>
          <div>
            <div style={{ fontWeight: 700 }}>{req.recipientName}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{req.hospital}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{req.units} unit(s) needed</div>
          </div>
        </div>
        <span className={`badge urgency-${req.urgency}`}>{req.urgency}</span>
      </div>
      {onHandle && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.875rem' }}>
          <button className="btn btn-primary btn-sm" onClick={() => onHandle(req.id, 'accept')}>✅ Accept</button>
          <button className="btn btn-ghost btn-sm" onClick={() => onHandle(req.id, 'reject')}>❌ Decline</button>
          <button className="btn btn-ghost btn-sm"><Phone size={13} /> Call</button>
        </div>
      )}
    </div>
  );
}

function Requests({ requests, onHandle }) {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);

  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>Blood Requests</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Requests matching your blood group</p>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'pending', 'accepted', 'fulfilled'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
        {filtered.map(r => <RequestCard key={r.id} req={r} onHandle={onHandle} />)}
      </div>
    </div>
  );
}

function History() {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>Donation History</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Your past blood donations</p>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Hospital</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Certificate</th>
            </tr>
          </thead>
          <tbody>
            {DONOR_HISTORY.map(h => (
              <tr key={h.id}>
                <td>{h.date}</td>
                <td>{h.hospital}</td>
                <td><span className="badge badge-red">{h.bloodGroup}</span></td>
                <td>{h.units}</td>
                <td>{h.certificate ? <span className="badge badge-green">✅ Available</span> : <span className="badge" style={{ background: 'var(--gray-100)', color: 'var(--text-muted)' }}>Pending</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Profile({ user }) {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem' }}>My Profile</h2>
      <div className="card p-6" style={{ maxWidth: 500 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div className="blood-badge" style={{ width: 64, height: 64, fontSize: '1.25rem' }}>{user?.bloodGroup}</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>{user?.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Donor Account</div>
          </div>
        </div>
        {[
          ['📧 Email', user?.email || 'Not set'],
          ['📱 Phone', user?.phone || 'Not set'],
          ['📍 Location', user?.location || 'Hyderabad'],
          ['🩸 Blood Group', user?.bloodGroup],
          ['💉 Total Donations', user?.donations || 8],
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
