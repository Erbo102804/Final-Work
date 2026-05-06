import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import StatCard from '../../components/admin/StatCard.jsx';
import PaymentRow from '../../components/admin/PaymentRow.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import { calculateRevenue, formatCurrency } from '../../utils/helpers.js';

const Dashboard = () => {
  const { clients, loading: cl, error: cErr } = useSelector((s) => s.clients);
  const { payments, loading: pl, error: pErr } = useSelector((s) => s.payments);

  const total = clients.length;
  const active = clients.filter((c) => c.status === 'active').length;
  const suspended = clients.filter((c) => c.status === 'suspended').length;
  const revenue = calculateRevenue(clients);
  const recent = [...payments].slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Дашборд</h1>
          <div className="subtitle">Добро пожаловать в NetVillage Admin</div>
        </div>
      </div>

      {cErr && <ErrorMessage message={cErr} />}

      {cl ? (
        <LoadingSpinner text="Загрузка статистики..." />
      ) : (
        <div className="stats-grid">
          <StatCard
            title="Всего клиентов"
            value={total}
            subtitle="зарегистрировано"
            icon="👥"
            color="#3b82f6"
          />
          <StatCard
            title="Активные"
            value={active}
            subtitle="с подключением"
            icon="✅"
            color="#22c55e"
          />
          <StatCard
            title="Приостановлены"
            value={suspended}
            subtitle="требуют внимания"
            icon="⏸"
            color="#f59e0b"
          />
          <StatCard
            title="Выручка"
            value={formatCurrency(revenue)}
            subtitle="в месяц"
            icon="💰"
            color="#e63946"
          />
        </div>
      )}

      <div style={{ marginTop: 36 }}>
        <div className="section-header">
          <h2>Последние платежи</h2>
          <Link to="/admin/payments">Все платежи →</Link>
        </div>

        {pErr && <ErrorMessage message={pErr} />}
        {pl ? (
          <LoadingSpinner text="Загрузка платежей..." />
        ) : recent.length === 0 ? (
          <EmptyState icon="💳" title="Платежей пока нет" subtitle="Платежи появятся после первых транзакций" />
        ) : (
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 4px' }}>
            <tbody>
              {recent.map((p) => (
                <PaymentRow key={p.id} payment={p} showAction={false} />
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop: 24 }} className="two-col">
        <Link
          to="/admin/clients/add"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            transition: 'border-color 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-accent)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'var(--accent-subtle)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            ➕
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 15 }}>
              Добавить клиента
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>
              Создать новое подключение
            </div>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>→</span>
        </Link>

        <Link
          to="/admin/clients"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            transition: 'border-color 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-accent)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'rgba(59,130,246,0.12)',
              color: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            👥
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 15 }}>
              Управление клиентами
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>
              Просмотр, редактирование, фильтры
            </div>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>→</span>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
