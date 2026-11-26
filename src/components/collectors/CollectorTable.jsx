import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';
import Avatar from '../common/Avatar';
import { collectorLabel } from '../../utils/format';

// assignedCounts: Map(collectorId -> tiffins assigned in the latest optimisation run)
export default function CollectorTable({ collectors, locationName, assignedCounts, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table table--compact">
        <thead>
          <tr>
            <th>Collector</th>
            <th>Capacity</th>
            <th>Starting location</th>
            <th>Assigned tiffins</th>
            <th>Availability</th>
            <th className="table__actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {collectors.map((collector) => {
            const assigned = assignedCounts.get(collector.id);
            return (
              <tr key={collector.id}>
                <td>
                  <span className="person">
                    <Avatar id={collector.id} name={collector.name} size={32} />
                    <span>
                      <strong>{collector.name}</strong>
                      <small>{collectorLabel(collector.id)}</small>
                    </span>
                  </span>
                </td>
                <td>{collector.capacity} tiffins</td>
                <td>{locationName(collector.start_location_id)}</td>
                <td>{assigned !== undefined ? `${assigned} of ${collector.capacity}` : '—'}</td>
                <td>
                  <StatusBadge status={assigned !== undefined ? 'ON_ROUTE' : 'AVAILABLE'} />
                </td>
                <td className="table__actions">
                  <Button size="sm" variant="ghost" icon="edit" onClick={() => onEdit(collector)} aria-label={`Edit ${collector.name}`} title="Edit" />
                  <Button size="sm" variant="ghost" icon="trash" className="btn--text-danger" onClick={() => onDelete(collector)} aria-label={`Delete ${collector.name}`} title="Delete" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
