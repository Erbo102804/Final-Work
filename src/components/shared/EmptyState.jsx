import PropTypes from 'prop-types';

const EmptyState = ({
  icon = '📭',
  title = 'Ничего не найдено',
  subtitle = 'Попробуйте изменить параметры поиска',
  action,
}) => (
  <div
    style={{
      textAlign: 'center',
      padding: '60px 20px',
    }}
  >
    <div style={{ fontSize: 48, lineHeight: 1 }}>{icon}</div>
    <div
      style={{
        fontSize: 18,
        fontWeight: 600,
        marginTop: 16,
        color: 'var(--text-primary)',
      }}
    >
      {title}
    </div>
    <div
      style={{
        color: 'var(--text-muted)',
        fontSize: 14,
        marginTop: 8,
      }}
    >
      {subtitle}
    </div>
    {action && <div style={{ marginTop: 20 }}>{action}</div>}
  </div>
);

EmptyState.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  action: PropTypes.node,
};

export default EmptyState;
