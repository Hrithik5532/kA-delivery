/**
 * Live fleet map: every delivery partner on one Google map, tagged with the
 * orders they carry. Select a partner to see their pickup and every drop-off
 * (multi-drop) with Google road routes, plus contact details for each stop.
 */
import { GoogleMap, MarkerF, OverlayViewF, OverlayView, PolylineF } from '@react-google-maps/api';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '@/api/client';
import type { Fleet, FleetOrder, FleetPartner } from '@/api/types';
import { config, hasGoogleMaps } from '@/config';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
import { fetchMultiStopRoute, type MultiStopRoute } from '@/lib/directions';

type Filter = 'all' | 'on_delivery' | 'idle' | 'offline';
/** Route for the selected partner; `stopEta[i]` = cumulative time/distance to stop i+1. */
type RouteState = {
  path: { lat: number; lng: number }[];
  google: boolean;
  loading: boolean;
  stopEta: { seconds: number | null; meters: number | null }[];
};
const NO_ROUTE: RouteState = { path: [], google: false, loading: false, stopEta: [] };
type LatLng = { lat: number; lng: number };

const STATE_META: Record<FleetPartner['state'], { label: string; color: string }> = {
  on_delivery: { label: 'On delivery', color: '#5B3DF5' },
  idle: { label: 'Online · idle', color: '#16A34A' },
  offline: { label: 'Offline', color: '#9CA3AF' },
};

const DELIVERY_LABEL: Record<string, string> = {
  offered: 'Offer sent',
  accepted: 'Going to pickup',
  en_route_to_mess: 'Going to pickup',
  picked_up: 'Picked up',
  delivering: 'Delivering',
};

function ago(seconds: number) {
  if (seconds < 60) return `${Math.round(seconds)}s ago`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} min ago`;
  return `${Math.round(seconds / 3600)} h ago`;
}

function has(p: { lat: number | null; lng: number | null }): p is { lat: number; lng: number } {
  return p.lat != null && p.lng != null;
}

/** Stops in driving order: pickup (if not collected) then each drop by sequence. */
function stopsFor(partner: FleetPartner) {
  const orders = [...partner.orders].filter((o) => o.delivery_status !== 'offered').sort((a, b) => a.sequence - b.sequence);
  const active = orders.length ? orders : partner.orders;
  const pickups: { order: FleetOrder; point: LatLng }[] = [];
  const seen = new Set<string>();
  for (const o of active) {
    if (o.picked_up || !has(o.pickup)) continue;
    const key = `${o.pickup.lat},${o.pickup.lng}`;
    if (!seen.has(key)) { seen.add(key); pickups.push({ order: o, point: { lat: o.pickup.lat, lng: o.pickup.lng } }); }
  }
  const drops = active.filter((o) => has(o.dropoff)).map((o) => ({ order: o, point: { lat: o.dropoff.lat as number, lng: o.dropoff.lng as number } }));
  return { pickups, drops };
}

export function LiveFleet() {
  const [fleet, setFleet] = useState<Fleet | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [includeOffline, setIncludeOffline] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setFleet(await api.fleet(includeOffline));
      setError(null);
      setUpdatedAt(Date.now());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load live fleet');
    }
  }, [includeOffline]);

  useEffect(() => {
    void load();
    const t = setInterval(load, config.liveTrackingPollMs);
    return () => clearInterval(t);
  }, [load]);

  const partners = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (fleet?.partners ?? []).filter((p) => {
      if (filter !== 'all' && p.state !== filter) return false;
      if (!q) return true;
      return [p.full_name, p.phone ?? '', p.partner_code ?? '', p.vehicle_number, ...p.orders.map((o) => o.order_ref)]
        .some((v) => v.toLowerCase().includes(q));
    });
  }, [fleet, filter, query]);

  const selected = (fleet?.partners ?? []).find((p) => p.rider_id === selectedId) ?? null;
  const counts = fleet?.counts;
  const route = useSelectedRoute(selected);

  return (
    <div className="content fleet-page">
      <div className="pageheader">
        <div>
          <h1 className="page-title">Live fleet</h1>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            {updatedAt ? `Updated ${new Date(updatedAt).toLocaleTimeString()} · refreshes every ${Math.round(config.liveTrackingPollMs / 1000)}s` : 'Loading…'}
            {error ? <span style={{ color: '#dc2626' }}> · {error}</span> : null}
          </p>
        </div>
        <label className="fleet-toggle">
          <input type="checkbox" checked={includeOffline} onChange={(e) => setIncludeOffline(e.target.checked)} />
          Show offline partners (last known position)
        </label>
      </div>

      <div className="fleet-layout">
        <aside className="fleet-list card">
          <input className="fleet-search" placeholder="Search partner, phone, vehicle or order id" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="fleet-chips">
            {([
              ['all', `All (${(counts?.on_delivery ?? 0) + (counts?.idle ?? 0) + (includeOffline ? counts?.offline ?? 0 : 0)})`],
              ['on_delivery', `On delivery (${counts?.on_delivery ?? 0})`],
              ['idle', `Idle (${counts?.idle ?? 0})`],
              ...(includeOffline ? [['offline', `Offline (${counts?.offline ?? 0})`]] : []),
            ] as [Filter, string][]).map(([key, label]) => (
              <button key={key} type="button" className={`chip ${filter === key ? 'active' : ''}`} onClick={() => setFilter(key)}>{label}</button>
            ))}
          </div>
          <div className="fleet-rows">
            {!fleet && !error && <p className="muted">Loading partners…</p>}
            {fleet && partners.length === 0 && (
              <p className="muted" style={{ padding: 8 }}>
                {fleet.partners.length === 0 ? 'No partners online right now.' : 'No partners match this filter.'}
              </p>
            )}
            {partners.map((p) => (
              <button key={p.rider_id} type="button" className={`fleet-row ${selectedId === p.rider_id ? 'selected' : ''}`} onClick={() => setSelectedId(p.rider_id === selectedId ? null : p.rider_id)}>
                <span className="fleet-dot" style={{ background: p.location?.is_stale ? '#9CA3AF' : STATE_META[p.state].color }} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <strong>{p.full_name}</strong>
                  <span className="muted fleet-sub">
                    {STATE_META[p.state].label}
                    {p.location ? ` · ${p.location.is_stale ? 'GPS stale ' : ''}${ago(p.location.age_seconds)}` : ' · no GPS yet'}
                  </span>
                  {p.orders.length > 0 && (
                    <span className="fleet-tags">
                      {p.orders.map((o) => <span key={o.order_id} className="fleet-tag">{o.order_ref}{o.delivery_status === 'offered' ? ' (offer)' : ''}</span>)}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="fleet-map card">
          {hasGoogleMaps ? (
            <FleetMap partners={partners} selected={selected} onSelect={setSelectedId} route={route} />
          ) : (
            <div className="dm-map dm-map-fallback" style={{ height: '100%' }}>
              <p>Google Maps is not configured.</p>
              <p className="dm-map-error-detail">Set <code>VITE_GOOGLE_MAPS_KEY</code> when building the admin panel.</p>
            </div>
          )}
          {selected && <PartnerPanel partner={selected} route={route} onClose={() => setSelectedId(null)} />}
        </section>
      </div>
    </div>
  );
}

/**
 * One Google Directions request for the selected partner: their position ->
 * pickup(s) -> every drop in order. Re-requested only when the partner moves
 * ~100 m or their stops change (results are also cached for a minute).
 */
function useSelectedRoute(selected: FleetPartner | null): RouteState {
  const [state, setState] = useState<RouteState>(NO_ROUTE);
  const stops = selected ? stopsFor(selected) : { pickups: [], drops: [] };
  const start = selected?.location ? { lat: selected.location.lat, lng: selected.location.lng } : null;
  const chain: LatLng[] = [...(start ? [start] : []), ...stops.pickups.map((s) => s.point), ...stops.drops.map((s) => s.point)];
  const key = JSON.stringify([selected?.rider_id, start ? [start.lat.toFixed(3), start.lng.toFixed(3)] : null, chain.slice(start ? 1 : 0)]);

  useEffect(() => {
    if (chain.length < 2) { setState(NO_ROUTE); return; }
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));
    void fetchMultiStopRoute(chain).then((res: MultiStopRoute | null) => {
      if (cancelled) return;
      if (!res) { setState({ path: chain, google: false, loading: false, stopEta: [] }); return; }
      // Cumulative ETA to each stop after the start point.
      let secs = 0; let meters = 0; let unknown = false;
      const stopEta: RouteState['stopEta'] = [];
      if (!start) stopEta.push({ seconds: 0, meters: 0 });
      res.legs.forEach((leg) => {
        if (leg.durationSeconds == null || leg.distanceMeters == null) unknown = true;
        secs += leg.durationSeconds ?? 0; meters += leg.distanceMeters ?? 0;
        stopEta.push(unknown ? { seconds: null, meters: null } : { seconds: secs, meters });
      });
      setState({ path: res.path, google: true, loading: false, stopEta });
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return selected ? state : NO_ROUTE;
}

function fmtEta(e: { seconds: number | null; meters: number | null } | undefined) {
  if (!e || e.seconds == null) return null;
  const mins = Math.max(1, Math.round(e.seconds / 60));
  const km = e.meters != null ? ` · ${(e.meters / 1000).toFixed(1)} km` : '';
  return `${mins} min${km}`;
}

function FleetMap({ partners, selected, onSelect, route }: { partners: FleetPartner[]; selected: FleetPartner | null; onSelect: (id: number | null) => void; route: RouteState }) {
  const { isLoaded, loadError } = useGoogleMaps();
  const mapRef = useRef<google.maps.Map | null>(null);
  const stops = useMemo(() => (selected ? stopsFor(selected) : { pickups: [], drops: [] }), [selected]);

  // Fit the view: whole fleet, or the selected partner with their stops.
  const fitKey = selected ? `sel-${selected.rider_id}-${selected.orders.map((o) => o.order_id).join(',')}` : `all-${partners.length}`;
  const lastFit = useRef<string>('');
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isLoaded || lastFit.current === fitKey) return;
    const pts: LatLng[] = selected
      ? [
          ...(selected.location ? [{ lat: selected.location.lat, lng: selected.location.lng }] : []),
          ...stops.pickups.map((s) => s.point),
          ...stops.drops.map((s) => s.point),
        ]
      : partners.filter((p) => p.location).map((p) => ({ lat: p.location!.lat, lng: p.location!.lng }));
    if (!pts.length) return;
    lastFit.current = fitKey;
    if (pts.length === 1) { map.panTo(pts[0]); map.setZoom(15); return; }
    const b = new google.maps.LatLngBounds();
    pts.forEach((p) => b.extend(p));
    map.fitBounds(b, 64);
  }, [fitKey, isLoaded, partners, selected, stops]);

  if (loadError) {
    return <div className="dm-map dm-map-fallback" style={{ height: '100%' }}><p>Google Maps failed to load.</p><p className="dm-map-error-detail">{loadError.message}</p></div>;
  }
  if (!isLoaded) return <div className="dm-map dm-map-loading" style={{ height: '100%' }}>Loading map…</div>;

  const dot = (color: string, scale: number, stroke = '#fff') => ({
    path: google.maps.SymbolPath.CIRCLE, fillColor: color, fillOpacity: 1, strokeColor: stroke, strokeWeight: 3, scale,
  });

  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height: '100%' }}
      center={{ lat: config.mapCenter[0], lng: config.mapCenter[1] }}
      zoom={config.mapZoom}
      onLoad={(m) => { mapRef.current = m; }}
      onClick={() => onSelect(null)}
      options={{ streetViewControl: false, mapTypeControl: false, fullscreenControl: true, clickableIcons: false }}
    >
      {route.path.length > 1 && (
        <PolylineF
          path={route.path}
          options={route.google
            ? { strokeColor: '#5B3DF5', strokeOpacity: 0.9, strokeWeight: 5 }
            : { strokeOpacity: 0, icons: [{ icon: { path: 'M 0,-1 0,1', strokeOpacity: 0.8, strokeColor: '#5B3DF5', scale: 3 }, offset: '0', repeat: '14px' }] }}
        />
      )}

      {stops.pickups.map((s, i) => (
        <MarkerF key={`p-${i}`} position={s.point} icon={dot('#F59E0B', 13)} label={{ text: 'P', color: '#fff', fontWeight: '700' }} title={`Pickup: ${s.order.pickup.name}`} zIndex={50} />
      ))}
      {stops.drops.map((s, i) => (
        <MarkerF key={`d-${i}`} position={s.point} icon={dot('#10B981', 13)} label={{ text: String(i + 1), color: '#fff', fontWeight: '700' }} title={`Drop ${i + 1}: ${s.order.order_ref} · ${s.order.dropoff.address}`} zIndex={50} />
      ))}

      {partners.filter((p) => p.location).map((p) => {
        const pos = { lat: p.location!.lat, lng: p.location!.lng };
        const isSel = selected?.rider_id === p.rider_id;
        const color = p.location!.is_stale ? '#9CA3AF' : STATE_META[p.state].color;
        const tag = p.orders.length ? p.orders.map((o) => o.order_ref).join(', ') : STATE_META[p.state].label;
        return (
          <div key={p.rider_id}>
            <MarkerF
              position={pos}
              icon={dot(color, isSel ? 12 : 9, isSel ? '#111827' : '#fff')}
              title={`${p.full_name} — ${tag}`}
              zIndex={isSel ? 100 : 10}
              onClick={() => onSelect(p.rider_id)}
            />
            <OverlayViewF position={pos} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET} getPixelPositionOffset={() => ({ x: 14, y: -34 })}>
              <button type="button" className={`fleet-map-tag ${isSel ? 'selected' : ''}`} style={{ borderColor: color }} onClick={(e) => { e.stopPropagation(); onSelect(p.rider_id); }}>
                <strong>{p.full_name.split(' ')[0]}</strong>
                {p.orders.length > 0 && <span>{tag}</span>}
              </button>
            </OverlayViewF>
          </div>
        );
      })}
    </GoogleMap>
  );
}

function PartnerPanel({ partner, route, onClose }: { partner: FleetPartner; route: RouteState; onClose: () => void }) {
  const { pickups, drops } = stopsFor(partner);
  const dropIndex = new Map(drops.map((d, i) => [d.order.order_id, i + 1]));
  // stopEta is ordered like the chain: pickups first, then drops.
  const pickupEta = new Map(pickups.map((p, i) => [`${p.point.lat},${p.point.lng}`, route.stopEta[i]]));
  const dropEta = new Map(drops.map((d, i) => [d.order.order_id, route.stopEta[pickups.length + i]]));
  return (
    <div className="fleet-panel">
      <div className="fleet-panel-head">
        <div>
          <strong style={{ fontSize: 16 }}>{partner.full_name}</strong>
          <div className="muted" style={{ fontSize: 12 }}>
            {partner.partner_code ?? ''} · {partner.vehicle_type} {partner.vehicle_number}
          </div>
        </div>
        <button type="button" className="btn ghost sm" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="fleet-panel-meta">
        <span className="badge" style={{ background: STATE_META[partner.state].color, color: '#fff' }}>{STATE_META[partner.state].label}</span>
        {partner.phone && <a href={`tel:${partner.phone}`}>☎ {partner.phone}</a>}
      </div>
      <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>
        {partner.location
          ? <>GPS {partner.location.is_stale ? <b style={{ color: '#dc2626' }}>stale</b> : 'live'} · {ago(partner.location.age_seconds)}{partner.location.accuracy != null ? ` · ±${Math.round(partner.location.accuracy)} m` : ''}{partner.location.speed != null ? ` · ${Math.round(partner.location.speed * 3.6)} km/h` : ''}</>
          : 'No GPS position received yet'}
        {partner.shift_label && <> · Shift {partner.shift_label}</>}
      </div>
      {partner.orders.length > 0 && (
        <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>
          {route.loading ? 'Getting Google directions…' : route.google ? 'Route & ETAs: Google Directions (live traffic)' : route.path.length ? 'Google route unavailable — showing straight line' : ''}
        </div>
      )}

      {partner.orders.length === 0 ? (
        <p className="muted" style={{ fontSize: 13 }}>No active orders.</p>
      ) : partner.orders.map((o) => (
        <div key={o.order_id} className="fleet-order">
          <div className="fleet-order-head">
            <Link to={`/orders/${o.order_id}`}><strong>{o.order_ref}</strong></Link>
            <span className="badge">{DELIVERY_LABEL[o.delivery_status] ?? o.delivery_status}</span>
          </div>
          <div className="fleet-stop">
            <span className="fleet-stop-pin" style={{ background: '#F59E0B' }}>P</span>
            <div>
              <div>
                <strong>{o.pickup.name || 'Pickup'}</strong>
                {o.picked_up ? <span className="muted"> · collected</span> : (() => {
                  const eta = fmtEta(pickupEta.get(`${o.pickup.lat},${o.pickup.lng}`));
                  return eta ? <span className="fleet-eta"> · ETA {eta}</span> : null;
                })()}
              </div>
              <div className="muted">{o.pickup.address || '—'}</div>
              {o.pickup.phone && <a href={`tel:${o.pickup.phone}`}>☎ {o.pickup.phone}</a>}
            </div>
          </div>
          <div className="fleet-stop">
            <span className="fleet-stop-pin" style={{ background: '#10B981' }}>{dropIndex.get(o.order_id) ?? '–'}</span>
            <div>
              <div>
                <strong>{o.dropoff.customer_name || 'Customer'}</strong>
                {(() => { const eta = fmtEta(dropEta.get(o.order_id)); return eta ? <span className="fleet-eta"> · ETA {eta}</span> : null; })()}
              </div>
              <div className="muted">{o.dropoff.address || 'No address'}{o.dropoff.lat == null ? ' (no map location)' : ''}</div>
              {o.dropoff.phone && <a href={`tel:${o.dropoff.phone}`}>☎ {o.dropoff.phone}</a>}
              {o.dropoff.note && <div style={{ fontSize: 12 }}>Note: {o.dropoff.note}</div>}
            </div>
          </div>
        </div>
      ))}
      <Link className="btn secondary sm" style={{ display: 'block', textAlign: 'center', marginTop: 8 }} to={`/partners/${partner.rider_id}`}>Open partner profile</Link>
    </div>
  );
}
