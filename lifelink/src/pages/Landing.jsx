import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Droplets, Heart, Users, Clock, ArrowRight, Phone, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { STATS, TESTIMONIALS, DUMMY_DONORS } from '../data/dummyData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const URGENCY_ALERTS = [
  { bloodGroup: 'O-', hospital: 'Apollo Hospitals', urgency: 'EMERGENCY', time: '2 min ago' },
  { bloodGroup: 'AB+', hospital: 'KIMS Hospital', urgency: 'HIGH', time: '8 min ago' },
  { bloodGroup: 'B+', hospital: 'Yashoda Hospital', urgency: 'MEDIUM', time: '15 min ago' },
];

const HOW_IT_WORKS = [
  { icon: '📝', title: 'Register', desc: 'Sign up as a donor or recipient in under 2 minutes with your blood group and location.' },
  { icon: '🔍', title: 'Find Match', desc: 'Our AI engine instantly finds compatible donors nearby based on blood group and urgency.' },
  { icon: '🔔', title: 'Get Notified', desc: 'Donors receive real-time alerts. Respond with a single tap.' },
  { icon: '💉', title: 'Save a Life', desc: 'Meet at the hospital and complete donation. Get your certificate instantly.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState(null);

  const availableDonors = DUMMY_DONORS.filter(d => d.available).length;

  return (
    <div className="page-wrapper">
      <Navbar />

      {/* Emergency Banner */}
      <div className="emergency-banner" style={{ paddingTop: '1rem' }}>
        🚨 URGENT: O- Blood needed at Apollo Hospitals, Hyderabad — <Link to="/find-blood" style={{ color: '#fda4af', textDecoration: 'underline', marginLeft: '0.5rem' }}>Respond Now →</Link>
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div className="hero-content animate-fadeInUp">
            <div className="hero-eyebrow">
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse-dot 2s infinite' }} />
              {availableDonors} Donors Available Near You
            </div>
            <h1 className="hero-title">
              Save Lives Faster with{' '}
              <span style={{ color: 'var(--red-400)' }}>Smart Blood</span>{' '}
              Matching
            </h1>
            <p className="hero-sub">
              LifeLink connects blood donors with recipients in real-time using AI-powered matching and live geolocation. Every second counts.
            </p>
            <div className="hero-cta">
              <Link to="/recipient/login" className="btn btn-primary btn-lg">
                <Droplets size={18} /> Find Blood Now
              </Link>
              <Link to="/donor/register" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)', color: 'white', border: '2px solid rgba(255,255,255,0.2)' }}>
                <Heart size={18} /> Donate Blood
              </Link>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              {[{ icon: <CheckCircle size={14} />, text: 'Instant Matching' }, { icon: <MapPin size={14} />, text: 'Location-Based' }, { icon: <Clock size={14} />, text: 'Avg 18min Response' }].map((f, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.875rem' }}>
                  <span style={{ color: '#f43f5e' }}>{f.icon}</span> {f.text}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="hero-blob">
              <div className="hero-ring" />
              <div className="hero-ring" />
              <div className="hero-ring" />
              <div className="hero-blood-drop">🩸</div>
            </div>
            {/* Live donor bubbles */}
            {DUMMY_DONORS.slice(0, 3).map((d, i) => (
              <div key={d.id} style={{
                position: 'absolute',
                background: 'rgba(30,30,46,0.85)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(225,29,72,0.3)',
                borderRadius: 10,
                padding: '0.5rem 0.75rem',
                fontSize: '0.75rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                top: i === 0 ? '10%' : i === 1 ? '50%' : '75%',
                right: i === 1 ? '-5%' : 'auto',
                left: i === 0 ? '5%' : i === 2 ? '0%' : 'auto',
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
                zIndex: 2,
                boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
              }}>
                <span className="blood-badge" style={{ width: 28, height: 28, fontSize: '0.6rem' }}>{d.bloodGroup}</span>
                <span>{d.name.split(' ')[0]} · {d.distance}km</span>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: d.available ? '#22c55e' : '#9ca3af' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-sm" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid-4">
            {STATS.map((s, i) => (
              <div key={i} className="stat-card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-number">{s.value}<span style={{ fontSize: '1.25rem' }}>{s.suffix}</span></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selector CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="hero-eyebrow" style={{ margin: '0 auto 1rem', justifyContent: 'center' }}>Get Started</div>
          <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>What do you want to do?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 2.5rem' }}>
            Choose your role to get started with LifeLink
          </p>
          <div className="role-selector" style={{ margin: '0 auto 2rem', width: 'fit-content' }}>
            <button
              className={`role-btn ${activeRole === 'donor' ? 'active-red' : ''}`}
              onClick={() => setActiveRole('donor')}
            >
              ❤️ I want to Donate
            </button>
            <button
              className={`role-btn ${activeRole === 'recipient' ? 'active-blue' : ''}`}
              onClick={() => setActiveRole('recipient')}
            >
              🩸 I need Blood
            </button>
          </div>
          {activeRole && (
            <div className="animate-fadeInUp" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {activeRole === 'donor' ? (
                <>
                  <Link to="/donor/register" className="btn btn-primary btn-lg">Create Donor Account <ArrowRight size={18} /></Link>
                  <Link to="/donor/login" className="btn btn-outline-red btn-lg">Already a Donor? Login</Link>
                </>
              ) : (
                <>
                  <Link to="/recipient/register" className="btn btn-blue btn-lg">Create Account <ArrowRight size={18} /></Link>
                  <Link to="/recipient/login" className="btn btn-outline-blue btn-lg">Already Have Account?</Link>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">How <span className="text-gradient">LifeLink</span> Works</h2>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0' }}>Simple steps, life-changing impact</p>
          </div>
          <div className="grid-4">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="card p-6 card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.12}s`, textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{step.icon}</div>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,var(--red-600),var(--red-400))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', margin: '0 auto 0.75rem' }}>{i + 1}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: '0.5rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Alerts Preview */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="hero-eyebrow" style={{ marginBottom: '1rem' }}>Live</div>
              <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>Real-Time Emergency Alerts</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                When a new blood request is created, compatible donors within range receive instant notifications. Every alert includes urgency level, hospital details, and one-tap response.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {URGENCY_ALERTS.map((a, i) => (
                  <div key={i} className="alert-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="blood-badge">{a.bloodGroup}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Blood Needed at {a.hospital}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{a.time}</div>
                        </div>
                      </div>
                      <span className={`badge urgency-${a.urgency}`}>{a.urgency}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.875rem' }}>
                      <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>✅ Accept</button>
                      <button className="btn btn-ghost btn-sm" style={{ flex: 1 }}>❌ Decline</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: 'linear-gradient(135deg,var(--red-50),var(--bg-card))', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: 'var(--shadow-xl)' }}>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '3rem' }}>🤖</div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.125rem', marginTop: '0.5rem' }}>AI Matching Engine</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>Smart prioritization based on:</p>
                </div>
                {[
                  { icon: '📍', label: 'Proximity Score', value: '95%' },
                  { icon: '🩸', label: 'Blood Compatibility', value: '100%' },
                  { icon: '⏱️', label: 'Response History', value: '88%' },
                  { icon: '💪', label: 'Donation Eligibility', value: '92%' },
                ].map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {f.icon} {f.label}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: 80, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: f.value, background: 'linear-gradient(90deg,var(--red-600),var(--red-400))', borderRadius: 3 }} />
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--red-600)', width: 36 }}>{f.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Lives Changed by <span className="text-gradient">LifeLink</span></h2>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0' }}>Real stories from our community</p>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className="testimonial-card animate-fadeInUp" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className={`avatar ${t.avatarClass}`}>{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #0f0f14, #1a0a0e)',
            border: '1px solid rgba(225,29,72,0.2)',
            borderRadius: 'var(--radius-xl)',
            padding: '4rem 2rem',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(225,29,72,0.15), transparent)', pointerEvents: 'none' }} />
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🩸</div>
            <h2 className="section-title" style={{ color: 'white', marginBottom: '1rem' }}>
              Ready to Save a Life Today?
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', maxWidth: 480, margin: '0 auto 2rem', lineHeight: 1.7 }}>
              Join 12,000+ donors and recipients who trust LifeLink for emergency blood matching.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/donor/register" className="btn btn-primary btn-lg">
                <Heart size={18} /> Start Donating
              </Link>
              <Link to="/find-blood" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', color: 'white' }}>
                <Droplets size={18} /> Find Blood Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
