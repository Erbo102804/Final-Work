import { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  formatDate,
  formatCurrency,
  getStatusLabel,
  getStatusClass,
  getStatusColor,
} from '../../utils/helpers.js';

const InfoItem = ({ label, value, mono }) => (
  <div>
    <div
      style={{
        fontSize: 11,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: 'var(--text-muted)',
        fontWeight: 600,
      }}
    >
      {label}
    </div>
    <div
      className={mono ? 'mono' : ''}
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--text-primary)',
        marginTop: 4,
        wordBreak: 'break-word',
      }}
    >
      {value}
    </div>
  </div>
);

InfoItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
  mono: PropTypes.bool,
};

const ClientCard = ({ client, onEdit, onDelete }) => {
  const [hover, setHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover ? 'var(--shadow-elevated)' : 'var(--shadow-card)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
    >
      <div
        style={{
          height: 3,
          width: '100%',
          background: getStatusColor(client.status),
        }}
      />
      <div style={{ padding: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontWeight: 600,
                fontSize: 15,
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {client.name}
            </div>
            <div style={{ marginTop: 6 }}>
              <span className={`badge ${getStatusClass(client.status)}`}>
                {getStatusLabel(client.status)}
              </span>
            </div>
          </div>
          <div style={{ position: 'relative' }} ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 6,
                fontSize: 18,
                lineHeight: 1,
              }}
              aria-label="Действия"
            >
              ⋯
            </button>
            {menuOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: 4,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: 'var(--shadow-elevated)',
                  zIndex: 10,
                  minWidth: 140,
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit?.(client);
                  }}
                  style={{
                    display: 'block',
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    padding: '10px 14px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: 13,
                  }}
                >
                  Редактировать
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete?.(client);
                  }}
                  style={{
                    display: 'block',
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--danger)',
                    padding: '10px 14px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: 13,
                  }}
                >
                  Удалить
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginTop: 16,
          }}
        >
          <InfoItem label="PPPoE Логин" value={client.login} mono />
          <InfoItem label="IP Адрес" value={client.ip} mono />
          <InfoItem label="Тариф" value={client.tariff} />
          <InfoItem label="Истекает" value={formatDate(client.expiry)} />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 16,
            borderTop: '1px solid var(--border)',
            marginTop: 16,
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              {formatCurrency(client.monthlyFee)}
            </span>
            <span style={{ color: 'var(--text-muted)', marginLeft: 4, fontSize: 13 }}>
              /мес
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn-secondary btn-small"
              onClick={() => onEdit?.(client)}
            >
              Изменить
            </button>
            <button className="btn-danger" onClick={() => onDelete?.(client)}>
              Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

ClientCard.propTypes = {
  client: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    login: PropTypes.string,
    ip: PropTypes.string,
    tariff: PropTypes.string,
    expiry: PropTypes.string,
    status: PropTypes.string,
    monthlyFee: PropTypes.number,
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};

export default ClientCard;
