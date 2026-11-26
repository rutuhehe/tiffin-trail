import { useAppData } from '../../context/AppDataContext';
import LoadingState from '../common/LoadingState';
import Banner from '../common/Banner';
import Button from '../common/Button';

// Standard page frame: title, description, header actions, then the page content.
// Also handles the initial "loading data" and "could not load" states for every page.
export default function PageLayout({ title, description, actions, children }) {
  const { status, loadError, retryLoad } = useAppData();

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="page__actions">{actions}</div>}
      </div>

      {status === 'loading' && <LoadingState message="Loading your delivery network…" />}
      {status === 'error' && (
        <Banner
          tone="error"
          title="Could not load data"
          action={
            <Button size="sm" variant="secondary" onClick={retryLoad}>
              Retry
            </Button>
          }
        >
          {loadError}
        </Banner>
      )}
      {status === 'ready' && children}
    </div>
  );
}
