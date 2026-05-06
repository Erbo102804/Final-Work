import PropTypes from 'prop-types';
import {
  formatDate,
  formatCurrency,
  getPaymentStatusLabel,
  getPaymentStatusClass,
} from '../../utils/helpers.js';

const PaymentRow = ({ payment, showAction = true, onPay }) => {
  const isKaspi = payment.method === 'Kaspi Pay';
  return (
    <tr
      style={{
        background: 'var(--bg-card)',
        transition: 'background 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--bg-card)')}
    >
      <td style={td}>
        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
          {payment.clientName}
        </div>
      </td>
      <td style={td}>
        <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          {payment.clientLogin}
        </span>
      </td>
      <td style={{ ...td, fontWeight: 700, color: '#fff' }}>
        {formatCurrency(payment.amount)}
      </td>
      <td style={td}>
        <span className={`method-pill ${isKaspi ? 'kaspi' : 'cash'}`}>
          {payment.method}
        </span>
      </td>
      <td style={{ ...td, color: 'var(--text-secondary)', fontSize: 13 }}>
        {formatDate(payment.date)}
      </td>
      <td style={td}>
        <span className={`badge ${getPaymentStatusClass(payment.status)}`}>
          {getPaymentStatusLabel(payment.status)}
        </span>
      </td>
      {showAction && (
        <td style={{ ...td, textAlign: 'right' }}>
          {payment.processing ? (
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }} className="mono">
              {payment.processingStep}
            </span>
          ) : payment.status === 'pending' ? (
            <button
              className="btn-primary btn-small"
              onClick={() => onPay?.(payment)}
            >
              Оплатить
            </button>
          ) : payment.status === 'paid' ? (
            <span style={{ color: 'var(--success)', fontSize: 18 }}>✓</span>
          ) : (
            <span style={{ color: 'var(--danger)', fontSize: 18 }}>✕</span>
          )}
        </td>
      )}
    </tr>
  );
};

const td = {
  padding: '14px 20px',
  borderTop: '1px solid var(--border)',
  borderBottom: '1px solid var(--border)',
  fontSize: 14,
};

PaymentRow.propTypes = {
  payment: PropTypes.shape({
    id: PropTypes.number,
    clientName: PropTypes.string,
    clientLogin: PropTypes.string,
    amount: PropTypes.number,
    method: PropTypes.string,
    date: PropTypes.string,
    status: PropTypes.string,
    processing: PropTypes.bool,
    processingStep: PropTypes.string,
  }).isRequired,
  showAction: PropTypes.bool,
  onPay: PropTypes.func,
};

export default PaymentRow;
