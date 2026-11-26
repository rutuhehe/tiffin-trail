import { useMemo, useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import useLocationLookup from '../hooks/useLocationLookup';
import PageLayout from '../components/layout/PageLayout';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import CollectorForm from '../components/collectors/CollectorForm';
import CollectorTable from '../components/collectors/CollectorTable';
import { addCollector, updateCollector, deleteCollector } from '../services/collectorService';

export default function Collectors() {
  const { locations, collectors, latestResult, refresh } = useAppData();
  const { showToast } = useToast();
  const { locationById, locationName } = useLocationLookup();

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  // Tiffins per collector from the latest optimisation run (if any).
  const assignedCounts = useMemo(
    () => new Map((latestResult?.routes ?? []).map((route) => [route.collector_id, route.tiffin_count])),
    [latestResult],
  );

  const handleAdd = async (payload) => {
    await addCollector(payload);
    await refresh('collectors');
    showToast(`Collector "${payload.name}" added.`);
  };
  const handleEdit = async (payload) => {
    await updateCollector(editing.id, payload);
    await refresh('collectors');
    showToast(`Collector "${payload.name}" updated.`);
    setEditing(null);
  };
  const handleDelete = async () => {
    try {
      await deleteCollector(deleting.id);
      await refresh('collectors');
      showToast(`Collector "${deleting.name}" deleted.`);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setDeleting(null);
    }
  };

  const totalCapacity = collectors.reduce((sum, c) => sum + c.capacity, 0);

  return (
    <PageLayout title="Collectors" description="The dabbawalas who collect and deliver tiffins, with how many they can carry.">
      <div className="grid grid--side">
        <section className="card">
          <div className="card__header">
            <h2>Add collector</h2>
          </div>
          <CollectorForm locations={locations} locationById={locationById} onSubmit={handleAdd} />
        </section>

        <section className="card">
          <div className="card__header">
            <h2>Team</h2>
            <span className="muted">
              {collectors.length} collectors · capacity {totalCapacity}
            </span>
          </div>
          {collectors.length ? (
            <CollectorTable
              collectors={collectors}
              locationName={locationName}
              assignedCounts={assignedCounts}
              onEdit={setEditing}
              onDelete={setDeleting}
            />
          ) : (
            <EmptyState icon="user" title="No collectors yet" message="Add a collector with a capacity and a starting location." />
          )}
        </section>
      </div>

      {editing && (
        <Modal title={`Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <CollectorForm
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
          title="Delete collector?"
          message={`Delete "${deleting.name}"? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </PageLayout>
  );
}
