import { useState } from 'react';
import { Droplets, MapPin, Star, Filter, SlidersHorizontal } from 'lucide-react';
import { DUMMY_DONORS, BLOOD_GROUPS, COMPATIBLE_GROUPS } from '../data/dummyData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DonorCard from '../components/DonorCard';
import MapView from '../components/MapView';

export default function FindBlood() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('distance');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [searched, setSearched] = useState(false);

  const getResults = () => {
    let donors = DUMMY_DONORS;
    if (bloodGroup) {
      const compatible = COMPATIBLE_GROUPS[bloodGroup] || [bloodGroup];
      donors = donors.filter(d => compatible.includes(d.bloodGroup));
    }
    if (onlyAvailable) donors = donors.filter(d => d.available);
    donors = [...donors].sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance;
      if (sortBy === 'availability') return b.available - a.available;
      if (sortBy === 'recent') return new Date(b.lastDonation) - new Date(a.lastDonation);
      return 0;
    });
    return donors;
  };

  const results = searched ? getResults() : [];

  const handleSearch = (e) => { e.preventDefault(); setSearched(true); };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-content">
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg,#0f0f14,#1a0a0e)', padding: '3rem 0 2rem', color: 'white' }}>
          <div className="container">
            <div className="hero-eyebrow" style={{ marginBottom: '1rem' }}>Smart Matching</div>
            <h1 className="section-title" style={{ color: 'white', marginBottom: '0.5rem' }}>
              Find Blood <span style={{ color: 'var(--red-400)' }}>Near You</span>
            </h1>
            <p style={{ color: '#94a3b8' }}>AI-powered matching finds the most compatible donors sorted by distance and availability</p>
          </div>
        </div>

        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
          {/* Search Form */}
          <div className="card p-6" style={{ marginBottom: '2rem' }}>
            <form onSubmit={handleSearch}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end', flexWrap: 'wrap' }}>
                <div className="form-group">
                  <label className="form-label">Blood Group Required</label>
                  <select className="form-input" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                    <option value="">All Groups</option>
                    {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Location</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input className="form-input" placeholder="City or area" value={location} onChange={e => setLocation(e.target.value)} />
                    <button type="button" className="btn btn-outline-red btn-sm" onClick={() => setLocation('Hyderabad, TG')} style={{ flexShrink: 0 }}>
                      <MapPin size={14} />
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  <Droplets size={18} /> Search Donors
                </button>
              </div>
            </form>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem', flexWrap: 'wrap', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
              <SlidersHorizontal size={16} color="var(--text-muted)" />
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', flex: 1 }}>
                {['distance', 'availability', 'recent'].map(s => (
                  <button key={s} className={`btn btn-sm ${sortBy === s ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setSortBy(s)}>
                    {s === 'distance' ? '📍 Distance' : s === 'availability' ? '✅ Available First' : '🕒 Recent Donation'}
                  </button>
                ))}
              </div>
              <div className="toggle-wrap">
                <button className={`toggle ${onlyAvailable ? 'on' : ''}`} onClick={() => setOnlyAvailable(s => !s)} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Available only</span>
              </div>
              <button className={`btn btn-sm ${showMap ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setShowMap(s => !s)}>
                <MapPin size={14} /> {showMap ? 'Hide Map' : 'Show Map'}
              </button>
            </div>
          </div>

          {!searched ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Ready to Find Blood Donors</h3>
              <p>Select a blood group and click Search to find compatible donors near you</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: showMap ? '1fr 1fr' : '1fr', gap: '2rem' }}>
              {/* Donor List */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontWeight: 700 }}>
                    {results.length} Donors Found
                    {bloodGroup && <span className="badge badge-red" style={{ marginLeft: '0.5rem' }}>{bloodGroup}</span>}
                  </h3>
                  {bloodGroup && (
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                      Compatible groups shown
                    </span>
                  )}
                </div>

                {results.length === 0 ? (
                  <div className="card p-6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>😔</div>
                    <p>No donors found for this blood group right now. Try nearby compatible groups.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '70vh', overflowY: 'auto', paddingRight: '0.25rem' }}>
                    {results.map((d, i) => (
                      <div key={d.id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.06}s` }}>
                        <DonorCard donor={d} onContact={donor => alert(`📞 Connecting you with ${donor.name}...\nPhone: ${donor.phone}`)} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Map */}
              {showMap && (
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Live Donor Map</h3>
                  <MapView donors={results} height="500px" />
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
                    ⭐ Red pulsing marker = closest donor
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
