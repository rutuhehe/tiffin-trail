import Icon from './Icon';
import SpotArt, { hasSpotArt } from '../illustrations/SpotArt';

// Shows a drawing that matches `icon` when there is one, otherwise the plain icon.
export default function EmptyState({ icon = 'info', title, message, children }) {
  return (
    <div className="empty-state">
      {hasSpotArt(icon) ? (
        <SpotArt name={icon} />
      ) : (
        <div className="empty-state__icon">
          <Icon name={icon} size={26} />
        </div>
      )}
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}
