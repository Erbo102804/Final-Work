import { useState } from 'react';
import PropTypes from 'prop-types';

const StatCard = ({ title, value, subtitle, icon, color = 'var(--accent)', trend }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover ? 'var(--shadow-elevated)' : 'var(--shadow-card)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontWeight: 600,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `${color}1a`,
            color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
          }}
        >
          {icon}
        </div>
      </div>

      <div
        style={{
          fontSize: 32,
          fontWeight: 800,
          color: '#fff',
          marginTop: 12,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>

      {subtitle && (
        <div
          style={{
            fontSize: 13,
            color: 'var(--text-muted)',
            marginTop: 4,
          }}
        >
          {subtitle}
        </div>
      )}

      {trend && (
        <div
          style={{
            fontSize: 12,
            marginTop: 8,
            color: trend.startsWith('+') ? 'var(--success)' : 'var(--danger)',
            fontWeight: 600,
          }}
        >
          {trend}
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          background: color,
          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
        }}
      />
    </div>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  subtitle: PropTypes.string,
  icon: PropTypes.node,
  color: PropTypes.string,
  trend: PropTypes.string,
};

export default StatCard;
