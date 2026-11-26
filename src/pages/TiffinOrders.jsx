import { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import useLocationLookup from '../hooks/useLocationLookup';
import PageLayout from '../components/layout/PageLayout';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import TiffinForm from '../components/tiffins/TiffinForm';
import TiffinTable from '../components/tiffins/TiffinTable';
import { addTiffin, updateTiffin, deleteTiffin } from '../services/tiffinService';
import { tiffinLabel } from '../utils/format';

const FILTERS = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'ASSIGNED', label: 'Assigned' },
  { value: 'DELIVERED', label: 'Delivered' },
];

export default function TiffinOrders() {
  const { locations, tiffins, refresh } = useAppData();
  const { showToast } = useToast();
  const { locationById, locationName } = useLocationLookup();

  const [filter, setFilter] = useState('ALL');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const visible = filter === 'ALL' ? tiffins : tiffins.filter((t) => t.status === filter);
  const countOf = (status) => (status === 'ALL' ? tiffins.length : tiffins.filter((t) => t.status === status).length);

  const handleAdd = async (payload) => {
    await addTiffin(payload);
    await refresh('tiffins');
    showToast('Tiffin order added.');
  };
  const handleEdit = async (payload) => {
    await updateTiffin(editing.id, payload);
    await refresh('tiffins');
    showToast(`${tiffinLabel(editing.id)} updated.`);
    setEditing(null);
  };
  const handleDelete = async () => {
    try {
      await deleteTiffin(deleting.id);
      await refresh('tiffins');
      showToast(`${tiffinLabel(deleting.id)} deleted.`);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <PageLayout title="Tiffin Orders" description="Each order has a pickup home, a destination office and a delivery deadline.">
      <div className="grid grid--side">
        <section className="card">
          <div className="card__header">
            <h2>Add tiffin</h2>
          </div>
          <TiffinForm locations={locations} locationById={locationById} onSubmit={handleAdd} />
        </section>

        <section className="card">
          <div className="card__header">
            <h2>Orders</h2>
            <div className="chips" role="group" aria-label="Filter by status">
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`chip ${filter === item.value ? 'is-active' : ''}`}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label} <span>{countOf(item.value)}</span>
                </button>
              ))}
            </div>
          </div>
          {visible.length ? (
            <TiffinTable tiffins={visible} locationName={locationName} onEdit={setEditing} onDelete={setDeleting} />
          ) : (
            <EmptyState
              icon="tiffin"
              title={tiffins.length ? 'No orders with this status' : 'No tiffin orders yet'}
              message={tiffins.length ? 'Try another filter.' : 'Add an order with the form.'}
            />
          )}
        </section>
      </div>

      {editing && (
        <Modal title={`Edit ${tiffinLabel(editing.id)}`} onClose={() => setEditing(null)}>
          <TiffinForm
            locations={locations}
            locationById={locationById}
            initialValues={editing}
            onSubmit={handleEdit}
            onCancel={() => setEditing(null)}
            submitLabel="Save changes"
          />
        </Modal>
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete tiffin order?"
          message={`Delete ${tiffinLabel(deleting.id)} (${locationName(deleting.pickup_id)} to ${locationName(deleting.dest_id)})? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </PageLayout>
  );
}
