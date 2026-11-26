const NODE_ITEMS = [
  { type: 'home', label: 'Home' },
  { type: 'station', label: 'Railway station' },
  { type: 'office', label: 'Office' },
];

const EDGE_ITEMS = [
  { cls: 'map-edge--walk', label: 'Walk' },
  { cls: 'map-edge--cycle', label: 'Cycle' },
  { cls: 'map-edge--train', label: 'Train' },
  { cls: 'map-edge--blocked', label: 'Blocked' },
];

export default function MapLegend({ showRoute = false }) {
  return (
    <div className="map-legend" aria-label="Map legend">
      <div className="map-legend__group">
        {NODE_ITEMS.map((item) => (
          <span key={item.type} className="map-legend__item">
            <svg width="22" height="22" viewBox="-14 -14 28 28" aria-hidden="true">
              <g className={`map-node map-node--${item.type}`}>
                {item.type === 'station' ? (
                  <rect x="-9" y="-9" width="18" height="18" rx="3" />
                ) : item.type === 'office' ? (
                  <polygon points="0,-12 12,0 0,12 -12,0" />
                ) : (
                  <circle r="9" />
                )}
              </g>
            </svg>
            {item.label}
          </span>
        ))}
      </div>
      <div className="map-legend__group">
        {EDGE_ITEMS.map((item) => (
          <span key={item.cls} className="map-legend__item">
            <svg width="38" height="12" viewBox="0 0 38 12" aria-hidden="true">
              <g className={`map-edge ${item.cls}`}>
                <line x1="2" y1="6" x2="36" y2="6" />
              </g>
            </svg>
            {item.label}
          </span>
        ))}
        {showRoute && (
          <span className="map-legend__item">
            <svg width="38" height="12" viewBox="0 0 38 12" aria-hidden="true">
              <line className="map-route" x1="2" y1="6" x2="36" y2="6" />
            </svg>
            Selected route
          </span>
        )}
      </div>
      {showRoute && (
        <p className="map-legend__note">
          <strong>S</strong> = start. Numbers show pickup and drop-off stops in order. Illustrative diagram, not a real map.
        </p>
      )}
    </div>
  );
}
