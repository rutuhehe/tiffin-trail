import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';

export default function ConnectionTable({ edges, locationName, onEdit, onDelete, onToggleBlocked }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>From</th>
            <th>To</th>
            <th>Time</th>
            <th>Mode</th>
            <th>Status</th>
            <th className="table__actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {edges.map((edge) => (
            <tr key={edge.id} className={edge.blocked ? 'is-blocked' : ''}>
              <td>{edge.id}</td>
              <td>{locationName(edge.from_id)}</td>
              <td>{locationName(edge.to_id)}</td>
              <td>{edge.time_min} min</td>
              <td>
                <StatusBadge status={edge.mode} />
              </td>
              <td>
                <StatusBadge status={edge.blocked ? 'BLOCKED' : 'OPEN'} />
              </td>
              <td className="table__actions">
                <Button size="sm" variant="ghost" icon={edge.blocked ? 'check' : 'ban'} onClick={() => onToggleBlocked(edge)}>
                  {edge.blocked ? 'Unblock' : 'Block'}
                </Button>
                <Button size="sm" variant="ghost" icon="edit" onClick={() => onEdit(edge)} aria-label="Edit connection">
                  Edit
                </Button>
                <Button size="sm" variant="ghost" icon="trash" className="btn--text-danger" onClick={() => onDelete(edge)} aria-label="Delete connection">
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
