import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EquipmentCard from '../../components/equipment/EquipmentCard.jsx';
import RequestModal from '../../components/equipment/RequestModal.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import {
  setCategoryFilter,
  getRequestStatusLabel,
  getRequestStatusClass,
  SERVICES,
} from '../../redux/slices/equipmentSlice.js';
import { formatDate } from '../../utils/helpers.js';

const CATEGORIES = [
  { value: 'all',     label: 'Всё' },
  { value: 'router',  label: 'Роутеры' },
  { value: 'mesh',    label: 'Mesh' },
  { value: 'ap',      label: 'Точки' },
  { value: 'camera',  label: 'Камеры' },
  { value: 'antenna', label: 'Радиомосты' },
  { value: 'ont',     label: 'GPON' },
];

const ClientEquipment = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.currentUser);
  const { catalog, loading, requests, categoryFilter } = useSelector((s) => s.equipment);
  const [selected, setSelected] = useState(null);
  const [openServiceModal, setOpenServiceModal] = useState(false);
  const [toast, setToast] = useState(null);

  const myRequests = requests.filter((r) => r.clientLogin === user?.login);
  const filtered = catalog.filter(
    (e) => categoryFilter === 'all' || e.category === categoryFilter
  );

  return (
    <div>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          padding: 32,
          borderRadius: 'var(--radius-xl)',
          background:
            'linear-gradient(135deg, rgba(255,56,72,0.10) 0%, rgba(157,108,255,0.08) 100%), var(--bg-card)',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          marginBottom: 28,
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: -120,
            right: -80,
            width: 380,
            height: 380,
            background:
              'radial-gradient(circle, rgba(255,56,72,0.25), transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', maxWidth: 640 }}>
          <div className="page-eyebrow">Магазин & сервис</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 8, lineHeight: 1.15 }}>
            Оборудование и установка <span className="gradient-text">под ключ</span>
          </h1>
          <p
            style={{
              color: 'var(--text-secondary)',
              marginTop: 12,
              maxWidth: 520,
              fontSize: 15,
              lineHeight: 1.6,
            }}
          >
            Выберите роутер, камеру или Mesh-систему — наш мастер приедет, всё установит и настроит. Заявка отправляется напрямую в сервис NetVillage.
          </p>
          <button
            className="btn-primary btn-lg"
            style={{ marginTop: 20 }}
            onClick={() => {
              setSelected(null);
              setOpenServiceModal(true);
            }}
          >
            🛠 Заказать выезд мастера
          </button>
        </div>
      </div>

      {myRequests.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <div className="section-header">
            <h2>Мои заявки</h2>
            <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              {myRequests.length} активн{myRequests.length === 1 ? 'ая' : 'ых'}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {myRequests.map((r) => {
              const eq = catalog.find((e) => e.id === r.equipmentId);
              const sv = SERVICES.find((s) => s.id === r.serviceId);
              return (
                <div
                  key={r.id}
                  className="card"
                  style={{ padding: 18 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                        Заявка #{r.id}
                      </div>
                      <div style={{ fontWeight: 600, color: '#fff', marginTop: 4 }}>
                        {sv?.title || 'Услуга'}
                      </div>
                    </div>
                    <span className={`badge ${getRequestStatusClass(r.status)}`}>
                      {getRequestStatusLabel(r.status)}
                    </span>
                  </div>
                  {eq && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
                      <div
                        style={{
                          width: 32, height: 32, borderRadius: 8,
                          background: `${eq.color}1f`, color: eq.color,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 16,
                        }}
                      >
                        {eq.icon}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {eq.brand} {eq.model}
                      </div>
                    </div>
                  )}
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12 }}>
                    создана {formatDate(r.createdAt)}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="page-header" style={{ marginBottom: 18 }}>
        <div>
          <h2 style={{ fontSize: 20 }}>Каталог оборудования</h2>
          <div className="subtitle">Купите или возьмите в аренду — мы установим</div>
        </div>
      </div>

      <div className="filter-pills" style={{ marginBottom: 22 }}>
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

      {loading ? (
        <LoadingSpinner text="Загрузка каталога..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon="📦" title="Ничего не найдено" />
      ) : (
        <div className="equipment-grid">
          {filtered.map((item) => (
            <EquipmentCard
              key={item.id}
              item={item}
              onRequest={(eq) => {
                setSelected(eq);
                setOpenServiceModal(true);
              }}
            />
          ))}
        </div>
      )}

      {openServiceModal && (
        <RequestModal
          equipment={selected}
          onClose={() => {
            setOpenServiceModal(false);
            setSelected(null);
          }}
          onSubmitted={() =>
            setToast({
              message: 'Заявка отправлена. Менеджер свяжется в течение часа.',
              type: 'success',
            })
          }
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={4000}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ClientEquipment;
