import { useEffect, useRef } from 'react';

export default function MapView({ donors, center = [17.385, 78.4867], zoom = 12, height = '450px' }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    // Dynamically import leaflet to avoid SSR issues
    import('leaflet').then(L => {
      import('leaflet/dist/leaflet.css');

      if (!mapInstanceRef.current) {
        mapInstanceRef.current = L.map(mapRef.current).setView(center, zoom);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
          maxZoom: 18,
        }).addTo(mapInstanceRef.current);
      }

      // Clear old markers
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      if (!donors || donors.length === 0) return;

      // Sort by distance to find closest
      const sorted = [...donors].sort((a, b) => a.distance - b.distance);

      sorted.forEach((donor, idx) => {
        const isClosest = idx === 0;
        const color = donor.available ? (isClosest ? '#dc2626' : '#e11d48') : '#9ca3af';
        const size = isClosest ? 44 : 36;

        const icon = L.divIcon({
          html: `
            <div style="
              width:${size}px;height:${size}px;border-radius:50%;
              background:${color};color:white;
              display:flex;align-items:center;justify-content:center;
              font-size:${isClosest ? '0.75' : '0.65'}rem;font-weight:800;
              border:3px solid white;
              box-shadow:0 3px 10px rgba(0,0,0,0.3);
              ${isClosest ? 'animation: pulse 1.5s infinite;' : ''}
            ">
              ${donor.bloodGroup}
            </div>
          `,
          className: '',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });

        const popup = `
          <div style="font-family:Inter,sans-serif;padding:0.25rem;">
            <strong style="font-size:0.9rem;">${donor.name}</strong><br/>
            <span style="color:#e11d48;font-weight:700;">${donor.bloodGroup}</span> &bull;
            <span style="color:#6b7280;font-size:0.8rem;">${donor.distance} km away</span><br/>
            <span style="font-size:0.8rem;color:${donor.available ? '#16a34a' : '#dc2626'};">
              ${donor.available ? '✅ Available' : '❌ Unavailable'}
            </span>
            ${isClosest ? '<br/><strong style="color:#dc2626;font-size:0.75rem;">⭐ Closest Donor</strong>' : ''}
          </div>
        `;

        const marker = L.marker([donor.location.lat, donor.location.lng], { icon })
          .addTo(mapInstanceRef.current)
          .bindPopup(popup);

        markersRef.current.push(marker);

        if (isClosest) {
          setTimeout(() => marker.openPopup(), 500);
        }
      });
    });

    return () => {};
  }, [donors, center, zoom]);

  return (
    <div className="map-container" style={{ height }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 3px 10px rgba(0,0,0,0.3), 0 0 0 0 rgba(220,38,38,0.4); }
          50% { box-shadow: 0 3px 10px rgba(0,0,0,0.3), 0 0 0 12px rgba(220,38,38,0); }
        }
      `}</style>
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
    </div>
  );
}
