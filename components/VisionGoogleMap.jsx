import { useEffect, useRef, useState } from 'react';

const TIJUANA_CENTER = { lat: 32.5149, lng: -117.0382 };

function loadGoogleMapsScript(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google?.maps) {
      resolve(window.google.maps);
      return;
    }

    const existing = document.querySelector('script[data-google-maps="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google.maps));
      existing.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.dataset.googleMaps = 'true';
    script.onload = () => resolve(window.google.maps);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default function VisionGoogleMap({
  properties = [],
  selectedId = null,
  onSelectProperty,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [mapTypeId, setMapTypeId] = useState('roadmap'); // 'roadmap' | 'hybrid' | 'terrain'
  const [error, setError] = useState('');

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!apiKey) {
      setError('Falta configurar VITE_GOOGLE_MAPS_API_KEY en tu hosting (Vercel/Netlify).');
      return;
    }

    let cancelled = false;

    loadGoogleMapsScript(apiKey)
      .then((maps) => {
        if (cancelled || !mapContainerRef.current) return;

        const params = new URLSearchParams(window.location.search);
        const initialLat = parseFloat(params.get('lat')) || TIJUANA_CENTER.lat;
        const initialLng = parseFloat(params.get('lng')) || TIJUANA_CENTER.lng;
        const initialZoom = parseInt(params.get('zoom'), 10) || 12;

        const map = new maps.Map(mapContainerRef.current, {
          center: { lat: initialLat, lng: initialLng },
          zoom: initialZoom,
          mapTypeId,
          mapTypeControl: false,
          streetViewControl: true,
          fullscreenControl: true,
          zoomControl: true,
          gestureHandling: 'greedy',
        });

        map.addListener('idle', () => {
          const c = map.getCenter();
          if (!c) return;
          const next = new URLSearchParams(window.location.search);
          next.set('lat', c.lat().toFixed(5));
          next.set('lng', c.lng().toFixed(5));
          next.set('zoom', String(map.getZoom()));
          next.set('viewMode', 'map');
          window.history.replaceState({}, '', `${window.location.pathname}?${next.toString()}`);
        });

        mapInstanceRef.current = map;
      })
      .catch(() => {
        if (!cancelled) {
          setError('No se pudo cargar Google Maps. Revisa tu API Key y restricciones de dominio.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey]);

  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setMapTypeId(mapTypeId);
    }
  }, [mapTypeId]);

  useEffect(() => {
    const maps = window.google?.maps;
    const map = mapInstanceRef.current;
    if (!maps || !map) return;

    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    properties.forEach((prop) => {
      if (typeof prop.lat !== 'number' || typeof prop.lng !== 'number') return;

      const isSelected = prop.id === selectedId;
      const shortPrice = prop.shortPrice || prop.price || '';

      const marker = new maps.Marker({
        position: { lat: prop.lat, lng: prop.lng },
        map,
        zIndex: isSelected ? 999 : 1,
        title: prop.title || prop.address || 'Propiedad',
        label: shortPrice
          ? {
              text: shortPrice,
              color: isSelected ? '#16324F' : '#FFFFFF',
              fontSize: '11px',
              fontWeight: '700',
            }
          : undefined,
        icon: {
          path: maps.SymbolPath.CIRCLE,
          scale: isSelected ? 22 : shortPrice ? 19 : 8,
          fillColor: isSelected ? '#C89D3C' : '#16324F',
          fillOpacity: 1,
          strokeColor: isSelected ? '#16324F' : '#C89D3C',
          strokeWeight: 2,
        },
      });

      marker.addListener('click', () => {
        map.panTo({ lat: prop.lat, lng: prop.lng });
        onSelectProperty?.(prop);
      });

      markersRef.current.push(marker);
    });
  }, [properties, selectedId, onSelectProperty]);

  if (error) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        {error}
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[480px] w-full overflow-hidden rounded-2xl border border-[#C89D3C]/40 shadow-md">
      <div className="absolute left-3 top-3 z-10 flex gap-1.5 rounded-xl bg-white/95 p-1.5 shadow">
        {[
          { id: 'roadmap', label: 'Mapa' },
          { id: 'hybrid', label: 'Satélite' },
          { id: 'terrain', label: 'Relieve' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setMapTypeId(btn.id)}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
              mapTypeId === btn.id
                ? 'bg-[#16324F] text-white'
                : 'text-[#16324F] hover:bg-slate-100'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div ref={mapContainerRef} className="h-full w-full" />
    </div>
  );
}
