import PropTypes from 'prop-types';

const ErrorMessage = ({ message, onRetry }) => (
  <div
    style={{
      background: 'var(--danger-bg)',
      border: '1px solid rgba(230,57,70,0.25)',
      borderRadius: 'var(--radius-md)',
      padding: '16px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}
  >
    <span style={{ fontSize: 20, color: 'var(--danger)' }}>⚠</span>
    <span style={{ color: 'var(--text-primary)', fontSize: 14, flex: 1 }}>
      {message || 'Произошла ошибка. Попробуйте ещё раз.'}
    </span>
    {onRetry && (
      <button className="btn-secondary btn-small" onClick={onRetry}>
        Повторить
      </button>
    )}
  </div>
);

ErrorMessage.propTypes = {
  message: PropTypes.string,
  onRetry: PropTypes.func,
};

export default ErrorMessage;
