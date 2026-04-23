import { useState } from 'react';
import { LayoutDashboard, Users, Activity, Settings, LogOut, Droplets, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { DUMMY_USERS, DUMMY_REQUESTS, ADMIN_ANALYTICS, STATS } from '../../data/dummyData';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';

const SIDEBAR_LINKS = [
  { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
  { icon: <Users size={18} />, label: 'Users', id: 'users' },
  { icon: <Activity size={18} />, label: 'Requests', id: 'requests' },
  { icon: <TrendingUp size={18} />, label: 'Analytics', id: 'analytics' },
];

const PIE_COLORS = ['#e11d48', '#f43f5e', '#fb7185', '#fda4af', '#be123c', '#9f1239', '#dc2626', '#b91c1c'];

export default function AdminPanel() {
  const { loginAdmin, logout, user } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState('overview');
  const [loggedIn, setLoggedIn] = useState(user?.role === 'admin');
  const [adminPw, setAdminPw] = useState('');

  const handleAdminLogin = (e) => {
    e.preventDefault();
    loginAdmin();
    setLoggedIn(true);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (!loggedIn) {
    return (
      <div className="auth-wrapper">
        <div className="auth-card" style={{ maxWidth: 420 }}>
          <div className="auth-logo">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg,#374151,#1f2937)', borderRadius: 12, padding: '0.5rem 1rem', color: 'white', fontFamily: 'Outfit,sans-serif', fontWeight: 800 }}>
              🛡️ Admin Panel
            </div>
          </div>
          <h1 className="auth-heading">Admin Login</h1>
          <p className="auth-sub">LifeLink Administration Portal</p>
          <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Admin Password</label>
              <input className="form-input" type="password" placeholder="Enter admin password" value={adminPw} onChange={e => setAdminPw(e.target.value)} />
            </div>
            <div style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Demo: Use any password to enter the admin panel
            </div>
            <button className="btn btn-primary w-full" type="submit">🔐 Enter Admin Panel</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,#374151,#1f2937)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.25rem' }}>🛡️</div>
            <div>
              <div style={{ fontWeight: 700 }}>Admin Panel</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>admin@lifelink.in</div>
            </div>
          </div>
          <nav className="sidebar-nav">
            {SIDEBAR_LINKS.map(l => (
              <button key={l.id} className={`sidebar-link ${active === l.id ? 'active' : ''}`} onClick={() => setActive(l.id)}>
                {l.icon} {l.label}
              </button>
            ))}
          </nav>
          <button className="sidebar-link" style={{ marginTop: 'auto', color: 'var(--red-600)' }} onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </aside>

        <main className="dashboard-main">
          {active === 'overview' && <AdminOverview />}
          {active === 'users' && <AdminUsers />}
          {active === 'requests' && <AdminRequests />}
          {active === 'analytics' && <AdminAnalytics />}
        </main>
      </div>
    </div>
  );
}

function AdminOverview() {
  return (
    <div>
      <h1 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.25rem' }}>Admin Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Platform overview and key metrics</p>

      <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
        {[
          { icon: <Users size={22} />, value: '12,480', label: 'Total Donors', color: 'red' },
          { icon: <Droplets size={22} />, value: '3,892', label: 'Recipients', color: 'blue' },
          { icon: <Activity size={22} />, value: '235', label: 'Requests Today', color: 'green' },
          { icon: <CheckCircle size={22} />, value: '4,921', label: 'Lives Saved', color: 'purple' },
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

      <div className="card p-6" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Weekly Activity</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={ADMIN_ANALYTICS.daily}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)' }} />
            <Bar dataKey="requests" fill="var(--red-500)" radius={[4, 4, 0, 0]} name="Requests" />
            <Bar dataKey="matches" fill="#22c55e" radius={[4, 4, 0, 0]} name="Matches" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AdminUsers() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? DUMMY_USERS : DUMMY_USERS.filter(u => u.role.toLowerCase() === filter);

  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>User Management</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>All registered donors and recipients</p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['all', 'donor', 'recipient'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Blood Group</th>
              <th>City</th>
              <th>Status</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</td>
                <td><span className={`badge ${u.role === 'Donor' ? 'badge-red' : 'badge-blue'}`}>{u.role}</span></td>
                <td><span className="badge badge-red">{u.bloodGroup}</span></td>
                <td>{u.city}</td>
                <td><span className={`badge ${u.status === 'active' ? 'badge-green' : 'badge-red'}`}>{u.status}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{u.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminRequests() {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>Blood Requests</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>All active and resolved blood requests</p>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Recipient</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Hospital</th>
              <th>Urgency</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_REQUESTS.map(r => (
              <tr key={r.id}>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.recipientName}</td>
                <td><span className="badge badge-red">{r.bloodGroup}</span></td>
                <td>{r.units}</td>
                <td style={{ fontSize: '0.85rem' }}>{r.hospital}</td>
                <td><span className={`badge urgency-${r.urgency}`}>{r.urgency}</span></td>
                <td>
                  <span className={`badge ${r.status === 'pending' ? 'badge-yellow' : r.status === 'accepted' ? 'badge-green' : 'badge-blue'}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminAnalytics() {
  return (
    <div>
      <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>Analytics</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>In-depth platform performance metrics</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card p-6">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Daily Requests vs Matches</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={ADMIN_ANALYTICS.daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <Line type="monotone" dataKey="requests" stroke="#e11d48" strokeWidth={2.5} dot={{ fill: '#e11d48', r: 4 }} name="Requests" />
              <Line type="monotone" dataKey="matches" stroke="#22c55e" strokeWidth={2.5} dot={{ fill: '#22c55e', r: 4 }} name="Matches" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Donor Distribution by Blood Group</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={ADMIN_ANALYTICS.bloodGroupDist} dataKey="count" nameKey="group" cx="50%" cy="50%" outerRadius={80} label={({ group, percent }) => `${group} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                {ADMIN_ANALYTICS.bloodGroupDist.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key metrics table */}
      <div className="card p-6" style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Key Performance Indicators</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2rem', fontWeight: 900, color: 'var(--red-600)' }}>{s.value}{s.suffix}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
