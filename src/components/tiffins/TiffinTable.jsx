import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';
import { tiffinLabel } from '../../utils/format';

export default function TiffinTable({ tiffins, locationName, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Tiffin ID</th>
            <th>Pickup location</th>
            <th>Destination</th>
            <th>Deadline</th>
            <th>Status</th>
            <th className="table__actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tiffins.map((tiffin) => (
            <tr key={tiffin.id}>
              <td>
                <strong>{tiffinLabel(tiffin.id)}</strong>
              </td>
              <td>{locationName(tiffin.pickup_id)}</td>
              <td>{locationName(tiffin.dest_id)}</td>
              <td>{tiffin.deadline_min} min</td>
              <td>
                <StatusBadge status={tiffin.status} />
              </td>
              <td className="table__actions">
                <Button size="sm" variant="ghost" icon="edit" onClick={() => onEdit(tiffin)} aria-label={`Edit ${tiffinLabel(tiffin.id)}`}>
                  Edit
                </Button>
                <Button size="sm" variant="ghost" icon="trash" className="btn--text-danger" onClick={() => onDelete(tiffin)} aria-label={`Delete ${tiffinLabel(tiffin.id)}`}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
