import { NavLink } from 'react-router-dom';
import Icon from '../common/Icon';
import Logo from './Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/map-setup', label: 'Map Setup', icon: 'map' },
  { to: '/tiffin-orders', label: 'Tiffin Orders', icon: 'tiffin' },
  { to: '/collectors', label: 'Collectors', icon: 'user' },
  { to: '/route-results', label: 'Route Results', icon: 'route' },
  { to: '/run-history', label: 'Run History', icon: 'history' },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`sidebar-overlay ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <div className="sidebar__brand">
          <Logo />
          <div>
            <strong>Tiffin Trail</strong>
            <span>Dabbawala Route Optimizer</span>
          </div>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={onClose}
            >
              <Icon name={item.icon} size={19} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <p className="sidebar__tagline">Smarter Routes. Faster Deliveries.</p>
          <p className="sidebar__note">The network map is an illustrative diagram, not a real geographical map.</p>
        </div>
      </aside>
    </>
  );
}
