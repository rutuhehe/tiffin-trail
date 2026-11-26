import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import useLocationLookup from '../hooks/useLocationLookup';
import PageLayout from '../components/layout/PageLayout';
import Button from '../components/common/Button';
import Banner from '../components/common/Banner';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';
import StatCard from '../components/common/StatCard';
import ComparisonCard from '../components/results/ComparisonCard';
import CollectorRouteCard from '../components/results/CollectorRouteCard';
import DeadlineWarnings from '../components/results/DeadlineWarnings';
import RouteMap from '../components/map/RouteMap';
import { optimizeRoutes } from '../services/optimizationService';
import { formatDateTime, formatMinutes, formatPercent } from '../utils/format';
import { collectorColor } from '../utils/collectors';

export default function RouteResults() {
  const { locations, edges, tiffins, collectors, latestResult, setLatestResult, refresh } = useAppData();
  const { showToast } = useToast();
  const { locationName } = useLocationLookup();

  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [selectedCollectorId, setSelectedCollectorId] = useState(null);

  // Which required data is still missing? Shown before the optimiser is called.
  const missing = [];
  if (!locations.length) missing.push('locations');
  if (!tiffins.length) missing.push('tiffin orders');
  if (!collectors.length) missing.push('collectors');

  const handleOptimize = async () => {
    setError('');
    if (missing.length) {
      setError(`Add ${missing.join(', ')} before optimising.`);
      return;
    }
    setRunning(true);
    try {
      const result = await optimizeRoutes();
      setLatestResult(result);
      setSelectedCollectorId(result.routes[0]?.collector_id ?? null);
      await refresh('tiffins');
      showToast(`Optimisation complete (run #${result.run_id}).`);
    } catch (err) {
      setError(err.message);
    } finally {
      setRunning(false);
    }
  };

  const optimizeButton = (
    <Button icon="play" onClick={handleOptimize} loading={running}>
      {running ? 'Optimising…' : 'Optimise Routes'}
    </Button>
  );

  const result = latestResult;
  const routes = result?.routes ?? [];
  const selectedRoute = routes.find((r) => r.collector_id === selectedCollectorId) ?? routes[0] ?? null;

  return (
    <PageLayout
      title="Route Results"
      description="Routes per collector, naive vs optimised time, and deadline warnings."
      actions={optimizeButton}
    >
      {error && (
        <Banner tone="error" title="Could not optimise">
          {error}
        </Banner>
      )}

      {running && <LoadingState message="Planning routes…" variant="results" />}

      {!running && !result && (
        <section className="card">
          <EmptyState icon="route" title="No optimisation results yet" message="Set up your locations, tiffin orders and collectors, then click Optimise Routes.">
            <ul className="checklist">
              <li className={locations.length ? 'is-done' : ''}>
                <Link to="/map-setup">Locations</Link> — {locations.length} added
              </li>
              <li className={tiffins.length ? 'is-done' : ''}>
                <Link to="/tiffin-orders">Tiffin orders</Link> — {tiffins.length} added
              </li>
              <li className={collectors.length ? 'is-done' : ''}>
                <Link to="/collectors">Collectors</Link> — {collectors.length} added
              </li>
            </ul>
            {optimizeButton}
          </EmptyState>
        </section>
      )}

      {!running && result && (
        <>
          <div className="run-meta">
            <span>
              Run #{result.run_id} · {formatDateTime(result.created_at)}
            </span>
          </div>

          <div className="grid grid--6">
            <StatCard label="Naive time" value={formatMinutes(result.summary.naive_time)} tone="plain" />
            <StatCard label="Optimised time" value={formatMinutes(result.summary.optimized_time)} tone="navy" />
            <StatCard label="Time saved" value={formatMinutes(result.summary.saved_min)} tone="teal" />
            <StatCard label="Improvement" value={formatPercent(result.summary.saved_percent)} tone="teal" />
            <StatCard label="Collectors" value={result.summary.collectors_used} tone="plain" />
            <StatCard label="Tiffins assigned" value={result.summary.tiffins_assigned} tone="plain" />
          </div>

          <ComparisonCard summary={result.summary} />

          {routes.length > 0 ? (
            <div className="grid grid--routes">
              <div className="stack">
                <h2 className="section-title">Collector routes</h2>
                {routes.map((route) => (
                  <CollectorRouteCard
                    key={route.collector_id}
                    route={route}
                    edges={edges}
                    selected={selectedRoute?.collector_id === route.collector_id}
                    onSelect={() => setSelectedCollectorId(route.collector_id)}
                    locationName={locationName}
                    warnings={result.warnings.filter((w) => w.collector_id === route.collector_id)}
                  />
                ))}
              </div>

              <section className="card card--sticky">
                <div className="card__header">
                  <h2>Route map</h2>
                  <span className="muted">{selectedRoute?.collector_name}</span>
                </div>
                <div className="chips" role="group" aria-label="Choose collector">
                  {routes.map((route) => (
                    <button
                      key={route.collector_id}
                      type="button"
                      className={`chip chip--collector ${selectedRoute?.collector_id === route.collector_id ? 'is-active' : ''}`}
                      style={{ '--collector-color': collectorColor(route.collector_id) }}
                      aria-pressed={selectedRoute?.collector_id === route.collector_id}
                      onClick={() => setSelectedCollectorId(route.collector_id)}
                    >
                      <i className="chip__dot" aria-hidden="true" />
                      {route.collector_name}
                    </button>
                  ))}
                </div>
                <RouteMap locations={locations} edges={edges} route={selectedRoute} />
              </section>
            </div>
          ) : (
            <EmptyState icon="route" title="No route detail" message="This run did not include per-collector routes." />
          )}

          <DeadlineWarnings warnings={result.warnings} locationName={locationName} />
        </>
      )}
    </PageLayout>
  );
}
