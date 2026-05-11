import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import StatCard from '../../components/admin/StatCard.jsx';
import PaymentRow from '../../components/admin/PaymentRow.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import { calculateRevenue, formatCurrency } from '../../utils/helpers.js';

const QuickAction = ({ to, icon, color, title, subtitle }) => (
  <Link
    to={to}
    style={{
      position: 'relative',
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 22,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      transition: 'all 0.2s cubic-bezier(.2,.8,.2,1)',
      overflow: 'hidden',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = `${color}55`;
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = `0 14px 36px rgba(0,0,0,0.45), 0 0 0 1px ${color}33`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = 'var(--border)';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-card)';
    }}
  >
    <div
      aria-hidden
      style={{
        position: 'absolute',
        top: -40,
        right: -40,
        width: 140,
        height: 140,
        background: `radial-gradient(circle, ${color}1f, transparent 65%)`,
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: 13,
        background: `linear-gradient(135deg, ${color}33, ${color}11)`,
        border: `1px solid ${color}33`,
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 22,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div style={{ flex: 1, position: 'relative', minWidth: 0 }}>
      <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 14.5 }}>
        {title}
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: 12.5, marginTop: 3 }}>
        {subtitle}
      </div>
    </div>
    <span
      style={{
        color: 'var(--text-muted)',
        fontSize: 20,
        position: 'relative',
        transition: 'transform 0.2s',
      }}
    >
      →
    </span>
  </Link>
);

const Dashboard = () => {
  const { clients, loading: cl, error: cErr } = useSelector((s) => s.clients);
  const { payments, loading: pl, error: pErr } = useSelector((s) => s.payments);
  const requests = useSelector((s) => s.equipment.requests);
  const pendingRequests = requests.filter((r) => r.status === 'pending').length;

  const total = clients.length;
  const active = clients.filter((c) => c.status === 'active').length;
  const suspended = clients.filter((c) => c.status === 'suspended').length;
  const revenue = calculateRevenue(clients);
  const recent = [...payments].slice(0, 5);
  const currentTime = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

  return (
    <div>
      {/* Hero header */}
      <div
        style={{
          position: 'relative',
          padding: '28px 32px',
          borderRadius: 'var(--radius-xl)',
          background:
            'linear-gradient(135deg, rgba(255,56,72,0.08) 0%, rgba(157,108,255,0.06) 100%), var(--bg-card)',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          marginBottom: 26,
          animation: 'fadeIn 0.35s ease',
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: -100,
            right: -60,
            width: 320,
            height: 320,
            background: 'radial-gradient(circle, rgba(255,56,72,0.18), transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="page-eyebrow">Обзор системы</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginTop: 6, letterSpacing: '-0.025em' }}>
              Добро пожаловать в <span className="gradient-text">NetVillage Admin</span>
            </h1>
            <div className="subtitle" style={{ marginTop: 8 }}>
              Серверы работают штатно · {currentTime} · {clients.length} абонентов в сети
            </div>
          </div>
          {pendingRequests > 0 && (
            <Link
              to="/admin/requests"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
            >
              🛠 {pendingRequests} нов{pendingRequests === 1 ? 'ая заявка' : 'ых заявок'} →
            </Link>
          )}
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
            color="#5b8def"
          />
          <StatCard
            title="Активные"
            value={active}
            subtitle="с подключением"
            icon="✅"
            color="#2dd47a"
          />
          <StatCard
            title="Приостановлены"
            value={suspended}
            subtitle="требуют внимания"
            icon="⏸"
            color="#ffb336"
          />
          <StatCard
            title="Выручка"
            value={formatCurrency(revenue)}
            subtitle="MRR в месяц"
            icon="💰"
            color="#ff3848"
          />
        </div>
      )}

      <div style={{ marginTop: 32 }}>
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
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 6px' }}>
            <tbody>
              {recent.map((p) => (
                <PaymentRow key={p.id} payment={p} showAction={false} />
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop: 28 }}>
        <div className="section-header">
          <h2>Быстрые действия</h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 16,
          }}
        >
          <QuickAction
            to="/admin/clients/add"
            icon="➕"
            color="#ff3848"
            title="Добавить клиента"
            subtitle="Создать новое PPPoE-подключение"
          />
          <QuickAction
            to="/admin/clients"
            icon="👥"
            color="#5b8def"
            title="Управление клиентами"
            subtitle="Просмотр, фильтры, редактирование"
          />
          <QuickAction
            to="/admin/equipment"
            icon="📦"
            color="#9d6cff"
            title="Оборудование"
            subtitle="Каталог роутеров, камер, mesh"
          />
          <QuickAction
            to="/admin/requests"
            icon="🛠"
            color="#ffb336"
            title="Заявки на установку"
            subtitle={`${pendingRequests} новых · ${requests.length} всего`}
          />
        </div>
      </div>
    </div>
  );
};

import PropTypes from 'prop-types';
QuickAction.propTypes = {
  to: PropTypes.string.isRequired,
  icon: PropTypes.node,
  color: PropTypes.string,
  title: PropTypes.string,
  subtitle: PropTypes.string,
};

export default Dashboard;
