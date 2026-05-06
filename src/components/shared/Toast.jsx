import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const ICONS = {
  success: '✓',
  danger: '✕',
  warning: '⚠',
  info: 'ℹ',
};

const COLORS = {
  success: 'var(--success)',
  danger: 'var(--danger)',
  warning: 'var(--warning)',
  info: 'var(--info)',
};

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), duration - 300);
    const t2 = setTimeout(() => onClose?.(), duration);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [duration, onClose]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        minWidth: 320,
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-light)',
        borderLeft: `4px solid ${COLORS[type]}`,
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        boxShadow: 'var(--shadow-elevated)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 9999,
        animation: leaving
          ? 'slideOut 0.25s ease forwards'
          : 'slideIn 0.25s ease forwards',
      }}
    >
      <span
        style={{
          color: COLORS[type],
          fontSize: 18,
          fontWeight: 700,
          width: 24,
          height: 24,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255,255,255,0.05)',
        }}
      >
        {ICONS[type]}
      </span>
      <span style={{ flex: 1, fontSize: 14, color: 'var(--text-primary)' }}>
        {message}
      </span>
      <button
        onClick={() => {
          setLeaving(true);
          setTimeout(() => onClose?.(), 250);
        }}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          fontSize: 18,
          lineHeight: 1,
        }}
        aria-label="close"
      >
        ×
      </button>
    </div>
  );
};

Toast.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['success', 'danger', 'warning', 'info']),
  duration: PropTypes.number,
  onClose: PropTypes.func,
};

export default Toast;
