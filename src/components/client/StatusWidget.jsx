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
      return { color: 'var(--success)', label: 'Активен', glow: true };
    if (status === 'suspended')
      return { color: 'var(--warning)', label: 'Приостановлен', glow: false };
    return { color: 'var(--danger)', label: 'Истёк', glow: false };
  })();

  return (
    <div
      style={{
        background:
          'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-elevated) 100%)',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-xl)',
        padding: 36,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-elevated)',
        animation: 'fadeIn 0.4s ease',
      }}
    >
      {/* Aurora layers */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -120,
          left: -100,
          width: 360,
          height: 360,
          background: `radial-gradient(circle, ${statusVisual.color}1f, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: -120,
          right: -80,
          width: 320,
          height: 320,
          background: 'radial-gradient(circle, rgba(157,108,255,0.10), transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {status === 'active' && (
        <div
          style={{
            position: 'absolute',
            top: 24,
            right: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(45, 212, 122, 0.10)',
            border: '1px solid rgba(45, 212, 122, 0.3)',
            padding: '6px 12px',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--success)',
              animation: 'glowPulse 1.8s ease-in-out infinite',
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
            Online
          </span>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          flexWrap: 'wrap',
          position: 'relative',
        }}
      >
        <div style={{ flex: '1 1 360px', minWidth: 0 }}>
          <div className="page-eyebrow">Статус подключения</div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              marginTop: 6,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
            }}
          >
            {client?.name || '—'}
          </div>
          <div
            className="mono"
            style={{ color: 'var(--text-muted)', marginTop: 8, fontSize: 13.5 }}
          >
            {client?.login}
          </div>
          {client?.ip && (
            <div
              className="mono"
              style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginTop: 3 }}
            >
              IP: {client.ip}
            </div>
          )}

          <div
            style={{
              marginTop: 22,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 16px',
              background: `${statusVisual.color}1a`,
              border: `1px solid ${statusVisual.color}55`,
              borderRadius: 999,
              boxShadow: statusVisual.glow ? `0 0 24px ${statusVisual.color}22` : 'none',
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: statusVisual.color,
                animation: statusVisual.glow ? 'glowPulse 1.8s infinite' : 'none',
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
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px 32px',
            textAlign: 'center',
            minWidth: 200,
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: dayColor,
              lineHeight: 1,
              letterSpacing: '-0.04em',
              textShadow: `0 0 24px ${dayColor}44`,
            }}
          >
            {days < 0 ? 0 : days}
          </div>
          <div
            style={{
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              marginTop: 8,
              fontWeight: 500,
            }}
          >
            дней осталось
          </div>
          <div
            style={{
              fontSize: 11.5,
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
            border: '1px solid rgba(255,179,54,0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            marginTop: 18,
            color: 'var(--warning)',
            fontSize: 13,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 16 }}>⚠</span>
          <span>
            Осталось {days} {days === 1 ? 'день' : 'дн.'} — не забудьте оплатить вовремя.
          </span>
        </div>
      )}

      {(days <= 0 || status === 'expired') && (
        <div
          style={{
            background: 'var(--danger-bg)',
            border: '1px solid rgba(255,56,72,0.35)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            marginTop: 18,
            color: 'var(--danger)',
            fontSize: 13,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 16 }}>🔴</span>
          <span>Срок истёк. Оплатите для восстановления доступа.</span>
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
