import PropTypes from 'prop-types';
import { formatDate, daysUntilExpiry, getStatusLabel } from '../../utils/helpers.js';

const StatusWidget = ({ client }) => {
  const status = client?.status || 'expired';
  const days = daysUntilExpiry(client?.expiry);

  const dayColor =
    days > 14 ? 'var(--success)' :
    days >= 7 ? '#fff' :
    days > 0  ? 'var(--warning)' : 'var(--danger)';

  const statusVisual = (() => {
    if (status === 'active')
      return { color: 'var(--success)', label: 'Активен', icon: '●', glow: true };
    if (status === 'suspended')
      return { color: 'var(--warning)', label: 'Приостановлен', icon: '⏸', glow: false };
    return { color: 'var(--danger)', label: 'Истёк', icon: '⏹', glow: false };
  })();

  return (
    <div
      style={{
        background:
          'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-elevated) 100%)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-xl)',
        padding: 32,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {status === 'active' && (
        <div
          style={{
            position: 'absolute',
            top: 24,
            right: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: 'var(--success)',
              animation: 'pulse 1.6s ease-in-out infinite',
              boxShadow: '0 0 12px rgba(34,197,94,0.7)',
            }}
          />
          <span
            style={{
              fontSize: 11,
              letterSpacing: '0.12em',
              color: 'var(--success)',
              fontWeight: 700,
              textTransform: 'uppercase',
            }}
          >
            Подключено
          </span>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 320px', minWidth: 0 }}>
          <div
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            Статус подключения
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              marginTop: 8,
              color: 'var(--text-primary)',
            }}
          >
            {client?.name || '—'}
          </div>
          <div
            className="mono"
            style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}
          >
            {client?.login}
          </div>
          {client?.ip && (
            <div
              className="mono"
              style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}
            >
              IP: {client.ip}
            </div>
          )}

          <div
            style={{
              marginTop: 18,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 14px',
              background: `${statusVisual.color}1a`,
              border: `1px solid ${statusVisual.color}55`,
              borderRadius: 999,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: statusVisual.color,
                animation: statusVisual.glow ? 'glowPulse 1.6s infinite' : 'none',
              }}
            />
            <span
              style={{
                color: statusVisual.color,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              {getStatusLabel(status)}
            </span>
          </div>
        </div>

        <div
          style={{
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px 28px',
            textAlign: 'center',
            minWidth: 180,
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: dayColor,
              lineHeight: 1,
            }}
          >
            {days < 0 ? 0 : days}
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'var(--text-secondary)',
              marginTop: 6,
            }}
          >
            дней осталось
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              marginTop: 4,
            }}
          >
            до {formatDate(client?.expiry)}
          </div>
        </div>
      </div>

      {days <= 7 && days > 0 && (
        <div
          style={{
            background: 'var(--warning-bg)',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            marginTop: 16,
            color: 'var(--warning)',
            fontSize: 13,
          }}
        >
          ⚠ Осталось {days} {days === 1 ? 'день' : 'дней'}! Не забудьте оплатить вовремя.
        </div>
      )}

      {(days <= 0 || status === 'expired') && (
        <div
          style={{
            background: 'var(--danger-bg)',
            border: '1px solid rgba(230,57,70,0.3)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            marginTop: 16,
            color: 'var(--danger)',
            fontSize: 13,
          }}
        >
          🔴 Срок истёк. Оплатите для восстановления доступа.
        </div>
      )}
    </div>
  );
};

StatusWidget.propTypes = {
  client: PropTypes.shape({
    name: PropTypes.string,
    login: PropTypes.string,
    ip: PropTypes.string,
    status: PropTypes.string,
    expiry: PropTypes.string,
  }),
};

export default StatusWidget;
