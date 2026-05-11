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
        border: `1px solid ${hover ? `${color}55` : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: 22,
        position: 'relative',
        overflow: 'hidden',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hover
          ? `0 18px 40px rgba(0,0,0,0.45), 0 0 0 1px ${color}33`
          : 'var(--shadow-card)',
        transition: 'transform 0.25s cubic-bezier(.2,.8,.2,1), box-shadow 0.25s, border-color 0.2s',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      {/* Soft glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 180,
          height: 180,
          background: `radial-gradient(circle, ${color}1f 0%, transparent 65%)`,
          pointerEvents: 'none',
          opacity: hover ? 1 : 0.7,
          transition: 'opacity 0.3s',
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: 11.5,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontWeight: 700,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${color}33 0%, ${color}11 100%)`,
            border: `1px solid ${color}33`,
            color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
          }}
        >
          {icon}
        </div>
      </div>

      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          color: '#fff',
          marginTop: 14,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          position: 'relative',
        }}
      >
        {value}
      </div>

      {subtitle && (
        <div
          style={{
            fontSize: 12.5,
            color: 'var(--text-muted)',
            marginTop: 4,
            position: 'relative',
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
            position: 'relative',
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
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
          opacity: hover ? 1 : 0.5,
          transition: 'opacity 0.3s',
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
