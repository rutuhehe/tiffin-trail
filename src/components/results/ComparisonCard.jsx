import { formatMinutes, formatPercent } from '../../utils/format';

// Pure CSS bar comparison. Shows exactly the numbers the backend returned.
export default function ComparisonCard({ summary }) {
  const { naive_time: naive, optimized_time: optimized, saved_min: saved, saved_percent: percent } = summary;
  const longest = Math.max(naive, optimized, 1);
  const improved = saved > 0;

  return (
    <section className="card">
      <div className="card__header">
        <h2>Naive vs optimised</h2>
        <span className={`badge ${improved ? 'badge--teal' : 'badge--orange'}`}>
          {improved ? `${formatPercent(percent)} faster` : saved === 0 ? 'No change' : `${formatPercent(Math.abs(percent))} slower`}
        </span>
      </div>

      <div className="compare">
        <div className="compare__row">
          <div className="compare__label">
            <strong>Naive plan</strong>
            <span>Stops visited in the order orders were entered</span>
          </div>
          <div className="compare__track">
            <div className="compare__bar compare__bar--naive" style={{ width: `${(naive / longest) * 100}%` }}>
              {formatMinutes(naive)}
            </div>
          </div>
        </div>
        <div className="compare__row">
          <div className="compare__label">
            <strong>Optimised plan</strong>
            <span>Stops re-ordered by the route planner</span>
          </div>
          <div className="compare__track">
            <div className="compare__bar compare__bar--optimized" style={{ width: `${(optimized / longest) * 100}%` }}>
              {formatMinutes(optimized)}
            </div>
          </div>
        </div>
      </div>

      <p className="compare__result">
        Time saved: <strong>{formatMinutes(saved)}</strong> ({formatPercent(percent)})
      </p>
    </section>
  );
}
