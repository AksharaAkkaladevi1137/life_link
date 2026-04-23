import { MapPin, Phone, Clock, Star, CheckCircle, XCircle } from 'lucide-react';

function timeAgo(dateStr) {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
}

export default function DonorCard({ donor, onContact, compact = false }) {
  return (
    <div className="donor-card">
      <div className="blood-badge">{donor.bloodGroup}</div>

      <div className="donor-info">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="donor-name">{donor.name}</span>
          <span className={`avail-dot ${donor.available ? 'available' : 'unavailable'}`} />
        </div>

        <div className="donor-meta">
          <span><MapPin size={12} /> {donor.distance} km away</span>
          <span><Clock size={12} /> Last donated {timeAgo(donor.lastDonation)}</span>
          {!compact && (
            <span><Star size={12} style={{ color: '#f59e0b' }} /> {donor.rating}</span>
          )}
        </div>

        {!compact && (
          <div style={{ marginTop: '0.4rem' }}>
            <span className={`badge ${donor.available ? 'badge-green' : 'badge-red'}`}>
              {donor.available ? <><CheckCircle size={11} /> Available</> : <><XCircle size={11} /> Unavailable</>}
            </span>
          </div>
        )}
      </div>

      <button
        className={`btn btn-sm ${donor.available ? 'btn-primary' : 'btn-ghost'}`}
        onClick={() => onContact && onContact(donor)}
        disabled={!donor.available}
        style={{ flexShrink: 0 }}
      >
        <Phone size={13} />
        {compact ? '' : 'Contact'}
      </button>
    </div>
  );
}
