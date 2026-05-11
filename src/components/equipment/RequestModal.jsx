import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { submitRequest, SERVICES } from '../../redux/slices/equipmentSlice.js';
import { formatCurrency } from '../../utils/helpers.js';

const RequestModal = ({ equipment, onClose, onSubmitted }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((s) => s.auth.currentUser);
  const role = useSelector((s) => s.auth.role);

  const isClient = role === 'client';

  const [form, setForm] = useState({
    clientName: isClient ? currentUser?.name || '' : '',
    clientLogin: isClient ? currentUser?.login || '' : '',
    phone: isClient ? currentUser?.phone || '' : '',
    address: isClient ? currentUser?.address || '' : '',
    serviceId: SERVICES[1].id,
    note: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.phone.trim() || !form.address.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      dispatch(
        submitRequest({
          ...form,
          equipmentId: equipment?.id,
          equipmentLabel: equipment ? `${equipment.brand} ${equipment.model}` : null,
        })
      );
      setSubmitting(false);
      onSubmitted?.();
      onClose?.();
    }, 600);
  };

  const service = SERVICES.find((s) => s.id === form.serviceId);
  const totalPrice = (equipment?.price || 0) + (service?.price || 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            background: 'var(--bg-elevated)',
            zIndex: 1,
          }}
        >
          <div>
            <div className="page-eyebrow" style={{ marginBottom: 4 }}>Новая заявка</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>
              Установка оборудования
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              borderRadius: 8,
              width: 34,
              height: 34,
              cursor: 'pointer',
              fontSize: 18,
              lineHeight: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: 24 }}>
          {equipment && (
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: 14,
                display: 'flex',
                gap: 14,
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: `${equipment.color}1f`,
                  color: equipment.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                {equipment.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                  {equipment.brand}
                </div>
                <div style={{ fontWeight: 700, color: '#fff', marginTop: 2 }}>
                  {equipment.model}
                </div>
              </div>
              <div style={{ fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>
                {formatCurrency(equipment.price)}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 14,
            }}
          >
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="clientName">ФИО / название</label>
              <input
                id="clientName"
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                placeholder="Иван Иванов"
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="phone">Телефон</label>
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+7 ___ ___ ____"
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
              <label htmlFor="address">Адрес установки</label>
              <input
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="г. Алматы, мкр. ..., д. ..., кв. ..."
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
              <label htmlFor="serviceId">Услуга</label>
              <select
                id="serviceId"
                name="serviceId"
                value={form.serviceId}
                onChange={handleChange}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} — {formatCurrency(s.price)} ({s.duration})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
              <label htmlFor="note">Комментарий (необязательно)</label>
              <textarea
                id="note"
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Удобное время, особенности помещения и т.д."
                rows={3}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: 14,
              background: 'rgba(255, 56, 72, 0.06)',
              border: '1px dashed rgba(255, 56, 72, 0.3)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Итого ориентировочно
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginTop: 2 }}>
                {formatCurrency(totalPrice)}
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 240 }}>
              Окончательная стоимость уточняется при выезде мастера.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Отправка...' : 'Отправить заявку'}
            </button>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

RequestModal.propTypes = {
  equipment: PropTypes.object,
  onClose: PropTypes.func,
  onSubmitted: PropTypes.func,
};

export default RequestModal;
