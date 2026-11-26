import { Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import PageLayout from '../components/layout/PageLayout';
import Button from '../components/common/Button';
import StatCard from '../components/common/StatCard';
import EmptyState from '../components/common/EmptyState';
import NetworkMap from '../components/map/NetworkMap';
import MapLegend from '../components/map/MapLegend';
import { formatDateTime, formatMinutes, formatPercent } from '../utils/format';

const STEPS = [
  { title: 'Add locations', text: 'Place homes, railway stations and offices on the network and connect them with travel times.', to: '/map-setup' },
  { title: 'Create tiffin orders', text: 'Choose a pickup home, a destination office and a delivery deadline for each tiffin.', to: '/tiffin-orders' },
  { title: 'Assign collectors', text: 'Add dabbawalas with a carrying capacity and a starting location.', to: '/collectors' },
  { title: 'Optimise delivery routes', text: 'Run the optimiser and compare the naive plan with the optimised one.', to: '/route-results' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { locations, edges, tiffins, collectors, latestResult } = useAppData();

  const homes = locations.filter((l) => l.type === 'HOME').length;
  const stations = locations.filter((l) => l.type === 'STATION').length;
  const offices = locations.filter((l) => l.type === 'OFFICE').length;
  const pending = tiffins.filter((t) => t.status === 'PENDING').length;

  const lastStatus = latestResult
    ? { value: 'Completed', sub: `${formatPercent(latestResult.summary.saved_percent)} time saved`, tone: 'teal' }
    : { value: 'Not run yet', sub: 'Run the optimiser from Route Results', tone: 'orange' };

  return (
    <PageLayout title="Tiffin Trail" description="Dabbawala Route Optimizer — Smarter Routes. Faster Deliveries.">
      <section className="hero">
        <div className="hero__text">
          <h2>Welcome to Tiffin Trail</h2>
          <p>
            Mumbai's dabbawalas move around 200,000 lunchboxes every day. Tiffin Trail helps plan who collects which tiffins, in
            what order, and shows how much time an optimised route saves compared with a naive one.
          </p>
          <div className="hero__actions">
            <Button icon="arrow" onClick={() => navigate('/map-setup')}>
              Start Planning
            </Button>
          </div>
        </div>
      </section>

      <div className="grid grid--4">
        <StatCard icon="map" label="Total locations" value={locations.length} sub={`${homes} homes · ${stations} stations · ${offices} offices`} />
        <StatCard icon="tiffin" tone="teal" label="Total tiffin orders" value={tiffins.length} sub={`${pending} pending`} />
        <StatCard icon="user" label="Active collectors" value={collectors.length} sub={`${collectors.reduce((s, c) => s + c.capacity, 0)} tiffins total capacity`} />
        <StatCard icon="route" tone={lastStatus.tone} label="Last optimisation" value={lastStatus.value} sub={lastStatus.sub} />
      </div>

      <div className="grid grid--2-1">
        <section className="card">
          <div className="card__header">
            <h2>Network overview</h2>
            <span className="muted">
              {locations.length} locations · {edges.length} connections
            </span>
          </div>
          {locations.length ? (
            <>
              <NetworkMap locations={locations} edges={edges} labelMode="none" />
              <MapLegend />
            </>
          ) : (
            <EmptyState icon="map" title="Your network is empty" message="Add locations and connections in Map Setup to see your delivery network here.">
              <Link className="btn btn--primary btn--md" to="/map-setup">
                Go to Map Setup
              </Link>
            </EmptyState>
          )}
        </section>

        <section className="card">
          <div className="card__header">
            <h2>Last optimisation</h2>
          </div>
          {latestResult ? (
            <div className="summary-list">
              <dl className="kv">
                <div>
                  <dt>Run</dt>
                  <dd>#{latestResult.run_id}</dd>
                </div>
                <div>
                  <dt>Completed</dt>
                  <dd>{formatDateTime(latestResult.created_at)}</dd>
                </div>
                <div>
                  <dt>Naive time</dt>
                  <dd>{formatMinutes(latestResult.summary.naive_time)}</dd>
                </div>
                <div>
                  <dt>Optimised time</dt>
                  <dd>{formatMinutes(latestResult.summary.optimized_time)}</dd>
                </div>
                <div>
                  <dt>Time saved</dt>
                  <dd className="text-success">
                    {formatMinutes(latestResult.summary.saved_min)} ({formatPercent(latestResult.summary.saved_percent)})
                  </dd>
                </div>
                <div>
                  <dt>Deadline warnings</dt>
                  <dd className={latestResult.warnings.length ? 'text-warning' : ''}>{latestResult.warnings.length}</dd>
                </div>
              </dl>
              <Link className="btn btn--secondary btn--md" to="/route-results">
                View route results
              </Link>
            </div>
          ) : (
            <EmptyState icon="route" title="No optimisation yet" message="Once locations, orders and collectors are set up, run the optimiser to see results here." />
          )}
        </section>
      </div>

      <section className="card">
        <div className="card__header">
          <h2>How it works</h2>
        </div>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="steps__item">
              <span className="steps__number">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <Link to={step.to} className="steps__link">
                  Go to page →
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </PageLayout>
  );
}
