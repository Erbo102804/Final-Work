import { useState } from 'react';
import PropTypes from 'prop-types';
import { formatCurrency } from '../../utils/helpers.js';

const EquipmentCard = ({ item, onRequest }) => {
  const [hover, setHover] = useState(false);
  const color = item.color || 'var(--accent)';

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        background: 'var(--bg-card)',
        border: `1px solid ${hover ? `${color}55` : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: 22,
        overflow: 'hidden',
        transition: 'transform 0.25s cubic-bezier(.2,.8,.2,1), border-color 0.2s, box-shadow 0.25s',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover
          ? `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${color}33`
          : 'var(--shadow-card)',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      {/* gradient backdrop */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 220,
          height: 220,
          background: `radial-gradient(circle, ${color}22 0%, transparent 65%)`,
          pointerEvents: 'none',
          opacity: hover ? 1 : 0.7,
          transition: 'opacity 0.3s',
        }}
      />

      {item.badge && (
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            background: `${color}1f`,
            border: `1px solid ${color}55`,
            color,
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '3px 9px',
            borderRadius: 999,
          }}
        >
          {item.badge}
        </div>
      )}

      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: `linear-gradient(135deg, ${color}28 0%, ${color}10 100%)`,
          border: `1px solid ${color}33`,
          color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 26,
          position: 'relative',
        }}
      >
        {item.icon}
      </div>

      <div style={{ marginTop: 16, position: 'relative' }}>
        <div
          style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {item.brand}
        </div>
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            marginTop: 4,
            color: 'var(--text-primary)',
            letterSpacing: '-0.015em',
          }}
        >
          {item.model}
        </div>
        <div
          style={{
            fontSize: 13,
            color: 'var(--text-secondary)',
            marginTop: 6,
            lineHeight: 1.55,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.description}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 6,
          flexWrap: 'wrap',
          marginTop: 14,
          minHeight: 48,
        }}
      >
        {item.specs.map((s) => (
          <span
            key={s}
            style={{
              fontSize: 11,
              padding: '4px 9px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              color: 'var(--text-secondary)',
              fontWeight: 500,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      <div
        style={{
          height: 1,
          background: 'var(--border)',
          margin: '18px 0 16px',
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontWeight: 600,
            }}
          >
            Цена
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginTop: 2 }}>
            {formatCurrency(item.price)}
          </div>
          {item.leasePrice && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
              или {formatCurrency(item.leasePrice)}/мес в аренду
            </div>
          )}
        </div>
        <button
          onClick={() => onRequest?.(item)}
          className="btn-primary btn-small"
          style={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
            boxShadow: `0 4px 14px ${color}40`,
          }}
        >
          Оставить заявку
        </button>
      </div>
    </div>
  );
};

EquipmentCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string,
    brand: PropTypes.string,
    model: PropTypes.string,
    description: PropTypes.string,
    specs: PropTypes.array,
    color: PropTypes.string,
    icon: PropTypes.node,
    badge: PropTypes.string,
    price: PropTypes.number,
    leasePrice: PropTypes.number,
  }).isRequired,
  onRequest: PropTypes.func,
};

export default EquipmentCard;
