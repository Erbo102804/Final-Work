import { useState } from 'react';
import PropTypes from 'prop-types';
import { formatCurrency } from '../../utils/helpers.js';

const KaspiPayButton = ({ amount = 10000, processing = false, processingStep = '', onClick }) => {
  const [hover, setHover] = useState(false);

  if (processing) {
    return (
      <div
        style={{
          width: '100%',
          padding: 18,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-overlay)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontSize: 14,
        }}
        className={processingStep.includes('/ppp/') ? 'mono' : ''}
      >
        <span
          style={{
            width: 18,
            height: 18,
            border: '2px solid var(--border-light)',
            borderTopColor: 'var(--accent)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            display: 'inline-block',
          }}
        />
        {processingStep || 'Обработка...'}
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: '100%',
        padding: 16,
        borderRadius: 'var(--radius-md)',
        background: 'linear-gradient(135deg, #e63946 0%, #c1121f 100%)',
        border: 'none',
        color: '#fff',
        fontSize: 16,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        boxShadow: hover
          ? '0 8px 28px rgba(230,57,70,0.45)'
          : '0 4px 20px rgba(230,57,70,0.35)',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
    >
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: '#fff',
          color: '#e63946',
          fontWeight: 800,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
        }}
      >
        K
      </span>
      <span>Оплатить через Kaspi</span>
      <span
        style={{
          marginLeft: 'auto',
          color: 'rgba(255,255,255,0.85)',
          fontSize: 15,
          fontWeight: 600,
        }}
      >
        {formatCurrency(amount)}
      </span>
    </button>
  );
};

KaspiPayButton.propTypes = {
  amount: PropTypes.number,
  processing: PropTypes.bool,
  processingStep: PropTypes.string,
  onClick: PropTypes.func,
};

export default KaspiPayButton;
