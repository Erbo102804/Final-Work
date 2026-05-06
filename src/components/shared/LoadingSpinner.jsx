import PropTypes from 'prop-types';

const LoadingSpinner = ({ text = 'Загрузка...', size = 40 }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
    }}
  >
    <div
      style={{
        width: size,
        height: size,
        border: '3px solid var(--border)',
        borderTopColor: 'var(--accent)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }}
    />
    {text && (
      <div
        style={{
          color: 'var(--text-muted)',
          fontSize: 13,
          marginTop: 12,
        }}
      >
        {text}
      </div>
    )}
  </div>
);

LoadingSpinner.propTypes = {
  text: PropTypes.string,
  size: PropTypes.number,
};

export default LoadingSpinner;
