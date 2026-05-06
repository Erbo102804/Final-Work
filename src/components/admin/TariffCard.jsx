import { useState } from 'react';
import PropTypes from 'prop-types';
import { formatCurrency } from '../../utils/helpers.js';

const TariffCard = ({ tariff, current = false, onSelect }) => {
  const [hover, setHover] = useState(false);
  const color = tariff.color || 'var(--accent)';

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--bg-card)',
        border: current
          ? `1.5px solid ${color}`
          : hover
          ? `1px solid ${color}99`
          : '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 28,
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: current ? `0 0 24px ${color}33` : 'var(--shadow-card)',
        transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
        position: 'relative',
      }}
    >
      {current && (
        <div
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: color,
            color: '#fff',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '3px 8px',
            borderRadius: 12,
          }}
        >
          Активен
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: `${color}1f`,
            color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
          }}
        >
          ⚡
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>
          {tariff.name}
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color,
            lineHeight: 1,
          }}
        >
          {tariff.speed}
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>
          Мбит/с
        </div>
      </div>

      <div
        style={{
          height: 1,
          background: 'var(--border)',
          margin: '20px 0',
        }}
      />

      <div>
        <span style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>
          {formatCurrency(tariff.price)}
        </span>
        <span style={{ color: 'var(--text-muted)', fontSize: 14, marginLeft: 4 }}>
          /месяц
        </span>
      </div>

      {tariff.description && (
        <div
          style={{
            fontSize: 13,
            color: 'var(--text-muted)',
            marginTop: 8,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {tariff.description}
        </div>
      )}

      <button
        onClick={() => onSelect?.(tariff)}
        className="btn-secondary"
        style={{
          width: '100%',
          marginTop: 20,
          borderColor: hover ? color : 'var(--border-light)',
        }}
      >
        {current ? 'Текущий тариф' : 'Выбрать тариф'}
      </button>
    </div>
  );
};

TariffCard.propTypes = {
  tariff: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    speed: PropTypes.number,
    price: PropTypes.number,
    color: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  current: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default TariffCard;
