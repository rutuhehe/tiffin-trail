import Banner from '../common/Banner';
import Icon from '../common/Icon';
import { formatMinutes, tiffinLabel } from '../../utils/format';

export default function DeadlineWarnings({ warnings, locationName }) {
  if (!warnings.length) {
    return (
      <Banner tone="success" title="No missed deadlines">
        Every tiffin in this run is expected to arrive before its deadline.
      </Banner>
    );
  }

  return (
    <section className="card card--warning">
      <div className="card__header">
        <h2>
          <Icon name="alert" size={20} /> Deadline warnings
        </h2>
        <span className="badge badge--orange">{warnings.length} at risk</span>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Tiffin</th>
              <th>Destination</th>
              <th>Expected arrival</th>
              <th>Deadline</th>
              <th>Delay</th>
            </tr>
          </thead>
          <tbody>
            {warnings.map((warning) => {
              const delay = warning.delay_min ?? warning.arrival_min - warning.deadline_min;
              return (
                <tr key={warning.tiffin_id}>
                  <td>
                    <strong>{tiffinLabel(warning.tiffin_id)}</strong>
                  </td>
                  <td>{locationName(warning.dest_id)}</td>
                  <td>{formatMinutes(warning.arrival_min)}</td>
                  <td>{formatMinutes(warning.deadline_min)}</td>
                  <td className="text-warning">
                    <strong>+{formatMinutes(delay)}</strong>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
