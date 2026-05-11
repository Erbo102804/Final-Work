import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { formatDate } from '../../utils/helpers.js';
import {
  getRequestStatusLabel,
  getRequestStatusClass,
  SERVICES,
} from '../../redux/slices/equipmentSlice.js';

const RequestRow = ({ request, onChangeStatus, onDelete }) => {
  const catalog = useSelector((s) => s.equipment.catalog);
  const equipment = catalog.find((e) => e.id === request.equipmentId);
  const service = SERVICES.find((s) => s.id === request.serviceId);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 18,
        display: 'grid',
        gridTemplateColumns: '1.6fr 1.2fr 1.6fr auto',
        gap: 18,
        alignItems: 'center',
        transition: 'border-color 0.15s, background 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-light)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, color: '#fff' }}>{request.clientName}</div>
        <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
          {request.phone}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
          {request.address}
        </div>
        {request.note && (
          <div
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              marginTop: 6,
              fontStyle: 'italic',
              padding: '6px 10px',
              background: 'rgba(255,255,255,0.03)',
              borderLeft: '2px solid var(--border-light)',
              borderRadius: 4,
            }}
          >
            «{request.note}»
          </div>
        )}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
          Услуга
        </div>
        <div style={{ marginTop: 4, color: 'var(--text-primary)', fontSize: 13 }}>
          {service?.title || '—'}
        </div>
        {service?.duration && (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
            ⏱ {service.duration}
          </div>
        )}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
          Оборудование
        </div>
        {equipment ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `${equipment.color}1f`,
                color: equipment.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
              }}
            >
              {equipment.icon}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>
                {equipment.brand} {equipment.model}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                {formatDate(request.createdAt)}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>—</div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        <span className={`badge ${getRequestStatusClass(request.status)}`}>
          {getRequestStatusLabel(request.status)}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <select
            value={request.status}
            onChange={(e) => onChangeStatus?.(request.id, e.target.value)}
            style={{
              width: 'auto',
              padding: '6px 10px',
              fontSize: 12,
              background: 'var(--bg-overlay)',
            }}
          >
            <option value="pending">Новая</option>
            <option value="in_progress">В работе</option>
            <option value="completed">Выполнена</option>
            <option value="rejected">Отклонена</option>
          </select>
          <button
            className="btn-danger"
            onClick={() => onDelete?.(request.id)}
            style={{ padding: '6px 10px', fontSize: 12 }}
            aria-label="Удалить заявку"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};

RequestRow.propTypes = {
  request: PropTypes.shape({
    id: PropTypes.string,
    clientName: PropTypes.string,
    phone: PropTypes.string,
    address: PropTypes.string,
    note: PropTypes.string,
    status: PropTypes.string,
    createdAt: PropTypes.string,
    equipmentId: PropTypes.string,
    serviceId: PropTypes.string,
  }).isRequired,
  onChangeStatus: PropTypes.func,
  onDelete: PropTypes.func,
};

export default RequestRow;
