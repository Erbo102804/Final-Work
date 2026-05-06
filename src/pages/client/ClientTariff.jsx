import { useSelector } from 'react-redux';
import TariffCard from '../../components/admin/TariffCard.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import { formatCurrency, formatDate } from '../../utils/helpers.js';

const ClientTariff = () => {
  const user = useSelector((s) => s.auth.currentUser);
  const clientFresh = useSelector((s) => s.clients.clients.find((c) => c.login === user?.login));
  const client = clientFresh || user;

  const { tariffs, loading } = useSelector((s) => s.tariffs);
  const currentTariff = tariffs.find((t) => t.name === client?.tariff);
  const accent = currentTariff?.color || client?.tariffColor || 'var(--accent)';

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Мой тариф</h1>
          <div className="subtitle">Информация о подключении и доступные планы</div>
        </div>
      </div>

      <div
        className="card"
        style={{
          padding: 28,
          borderLeft: `4px solid ${accent}`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontWeight: 600,
          }}
        >
          Ваш текущий тариф
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
            marginTop: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff' }}>
              {client?.tariff || '—'}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 12 }}>
              <span style={{ fontSize: 48, fontWeight: 800, color: accent, lineHeight: 1 }}>
                {currentTariff?.speed || '—'}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Мбит/с</span>
            </div>
            <div style={{ marginTop: 12, color: 'var(--text-secondary)' }}>
              Абонплата:{' '}
              <strong style={{ color: '#fff' }}>
                {formatCurrency(client?.monthlyFee || currentTariff?.price || 0)}
              </strong>{' '}
              /месяц
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Действует до</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
              {formatDate(client?.expiry)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }} className="mono">
              IP: {client?.ip || '—'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <div className="section-header">
          <h2>Все тарифы</h2>
        </div>
        {loading ? (
          <LoadingSpinner text="Загрузка тарифов..." />
        ) : (
          <div className="tariffs-grid">
            {tariffs.map((t) => (
              <TariffCard key={t.id} tariff={t} current={t.name === client?.tariff} />
            ))}
          </div>
        )}
      </div>

      <div
        className="card"
        style={{
          marginTop: 28,
          padding: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'var(--info-bg)',
            color: 'var(--info)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
          }}
        >
          ℹ
        </div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            Для смены тарифа свяжитесь с администратором
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>
            Поддержка работает ежедневно с 9:00 до 21:00
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href="tel:+77777777777"
            className="btn-secondary btn-small"
            style={{ textDecoration: 'none' }}
          >
            📞 Позвонить
          </a>
          <a
            href="https://wa.me/77777777777"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary btn-small"
            style={{ textDecoration: 'none' }}
          >
            💬 WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ClientTariff;
