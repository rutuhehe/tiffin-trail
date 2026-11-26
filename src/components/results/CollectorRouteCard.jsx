import StatusBadge from '../common/StatusBadge';
import Avatar from '../common/Avatar';
import RouteTimeline from './RouteTimeline';
import { collectorColor } from '../../utils/collectors';
import { formatMinutes } from '../../utils/format';

// One card per collector. Click to show this route on the map and expand its stops.
export default function CollectorRouteCard({ route, edges = [], selected, onSelect, locationName, warnings }) {
  const missed = warnings.length;
  const stops = route.stops ?? [];

  return (
    <article
      className={`route-card ${selected ? 'is-selected' : ''}`}
      style={{ '--collector-color': collectorColor(route.collector_id) }}
    >
      <button type="button" className="route-card__head" onClick={onSelect} aria-expanded={selected}>
        <Avatar id={route.collector_id} name={route.collector_name} size={40} />
        <div className="route-card__title">
          <h3>{route.collector_name}</h3>
          <span className="route-card__start">Starts at {locationName(route.start_location_id)}</span>
        </div>
        <StatusBadge status={missed ? 'LATE' : 'ON_TIME'} label={missed ? `${missed} late` : 'All on time'} />
      </button>

      <dl className="route-card__stats">
        <div>
          <dt>Tiffins</dt>
          <dd>{route.tiffin_count}</dd>
        </div>
        <div>
          <dt>Route time</dt>
          <dd>{formatMinutes(route.total_time)}</dd>
        </div>
        {route.naive_time !== undefined && (
          <div>
            <dt>Naive time</dt>
            <dd>{formatMinutes(route.naive_time)}</dd>
          </div>
        )}
      </dl>

      {selected && <RouteTimeline stops={stops} edges={edges} locationName={locationName} />}
    </article>
  );
}
