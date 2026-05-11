import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import RequestRow from '../../components/equipment/RequestRow.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import {
  setRequestStatusFilter,
  updateRequestStatus,
  deleteRequest,
} from '../../redux/slices/equipmentSlice.js';

const FILTERS = [
  { value: 'all',         label: 'Все' },
  { value: 'pending',     label: 'Новые' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'completed',   label: 'Выполнены' },
  { value: 'rejected',    label: 'Отклонены' },
];

const RequestsPage = () => {
  const dispatch = useDispatch();
  const { requests, requestStatusFilter } = useSelector((s) => s.equipment);
  const [toast, setToast] = useState(null);

  const filtered = requests.filter(
    (r) => requestStatusFilter === 'all' || r.status === requestStatusFilter
  );

  const stats = {
    pending: requests.filter((r) => r.status === 'pending').length,
    inProgress: requests.filter((r) => r.status === 'in_progress').length,
    completed: requests.filter((r) => r.status === 'completed').length,
  };

  const handleStatus = (id, status) => {
    dispatch(updateRequestStatus({ id, status }));
    setToast({ message: 'Статус заявки обновлён', type: 'success' });
  };
  const handleDelete = (id) => {
    if (window.confirm('Удалить заявку?')) {
      dispatch(deleteRequest(id));
      setToast({ message: 'Заявка удалена', type: 'success' });
    }
  };

  const chip = (label, value, color) => (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        flex: 1,
        minWidth: 180,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 0% 50%, ${color}15, transparent 60%)`,
        }}
      />
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: `${color}1f`,
          color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          position: 'relative',
        }}
      >
        ⚙
      </div>
      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
          {label}
        </div>
        <div style={{ fontWeight: 800, fontSize: 22, color: '#fff', marginTop: 2 }}>
          {value}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Сервис</div>
          <h1>Заявки на установку</h1>
          <div className="subtitle">
            Запросы клиентов на монтаж, настройку и обслуживание
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 22, flexWrap: 'wrap' }}>
        {chip('Новые', stats.pending, 'var(--info)')}
        {chip('В работе', stats.inProgress, 'var(--warning)')}
        {chip('Выполнены', stats.completed, 'var(--success)')}
      </div>

      <div className="filter-pills" style={{ marginBottom: 18 }}>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`pill ${requestStatusFilter === f.value ? 'active' : ''}`}
            onClick={() => dispatch(setRequestStatusFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="🛠"
          title="Заявок пока нет"
          subtitle="Здесь появятся заявки от клиентов и ваши собственные"
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((r) => (
            <RequestRow
              key={r.id}
              request={r}
              onChangeStatus={handleStatus}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default RequestsPage;
