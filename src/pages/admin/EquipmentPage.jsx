import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EquipmentCard from '../../components/equipment/EquipmentCard.jsx';
import RequestModal from '../../components/equipment/RequestModal.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import { fetchEquipment, setCategoryFilter } from '../../redux/slices/equipmentSlice.js';

const CATEGORIES = [
  { value: 'all',     label: 'Всё' },
  { value: 'router',  label: 'Роутеры' },
  { value: 'mesh',    label: 'Mesh-системы' },
  { value: 'ap',      label: 'Точки доступа' },
  { value: 'camera',  label: 'Камеры' },
  { value: 'antenna', label: 'Радиомосты' },
  { value: 'ont',     label: 'GPON' },
  { value: 'cable',   label: 'Кабель' },
];

const EquipmentPage = () => {
  const dispatch = useDispatch();
  const { catalog, loading, error, categoryFilter } = useSelector((s) => s.equipment);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const filtered = catalog.filter(
    (e) => categoryFilter === 'all' || e.category === categoryFilter
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Каталог</div>
          <h1>Оборудование</h1>
          <div className="subtitle">
            Сетевое оборудование для дома и офиса. Установка под ключ.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="count-badge" style={{ marginLeft: 0, padding: '8px 14px' }}>
            {catalog.length} позиций
          </span>
        </div>
      </div>

      <div className="filter-pills" style={{ marginBottom: 24 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            className={`pill ${categoryFilter === c.value ? 'active' : ''}`}
            onClick={() => dispatch(setCategoryFilter(c.value))}
          >
            {c.label}
          </button>
        ))}
      </div>

      {error && <ErrorMessage message={error} onRetry={() => dispatch(fetchEquipment())} />}

      {loading ? (
        <LoadingSpinner text="Загрузка каталога..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon="📦" title="Ничего не найдено" subtitle="Попробуйте сменить категорию" />
      ) : (
        <div className="equipment-grid">
          {filtered.map((item) => (
            <EquipmentCard key={item.id} item={item} onRequest={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <RequestModal
          equipment={selected}
          onClose={() => setSelected(null)}
          onSubmitted={() =>
            setToast({ message: 'Заявка создана', type: 'success' })
          }
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default EquipmentPage;
