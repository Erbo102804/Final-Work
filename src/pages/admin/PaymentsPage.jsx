import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PaymentRow from '../../components/admin/PaymentRow.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import {
  fetchPayments,
  processPayment,
  setFilter,
} from '../../redux/slices/paymentsSlice.js';
import { formatCurrency } from '../../utils/helpers.js';

const FILTERS = [
  { value: 'all',     label: 'Все' },
  { value: 'paid',    label: 'Оплачено' },
  { value: 'pending', label: 'Ожидает' },
  { value: 'failed',  label: 'Ошибка' },
];

const PaymentsPage = () => {
  const dispatch = useDispatch();
  const { payments, loading, error, filter } = useSelector((s) => s.payments);
  const [toast, setToast] = useState(null);

  const total = payments.length;
  const paid = payments.filter((p) => p.status === 'paid').length;
  const pending = payments.filter((p) => p.status === 'pending').length;
  const totalAmount = payments
    .filter((p) => p.status === 'paid')
    .reduce((s, p) => s + p.amount, 0);

  const filtered = payments.filter(
    (p) => filter === 'all' || p.status === filter
  );

  const handlePay = (p) => {
    dispatch(processPayment(p.id))
      .unwrap()
      .then(() => setToast({ message: `Платёж от ${p.clientName} проведён`, type: 'success' }))
      .catch(() => setToast({ message: 'Ошибка обработки платежа', type: 'danger' }));
  };

  const chip = (label, value, color) => (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flex: 1,
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: color,
        }}
      />
      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {label}
        </div>
        <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>{value}</div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Платежи</h1>
          <div className="subtitle">История транзакций абонентов</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        {chip('Всего', total, 'var(--info)')}
        {chip('Оплачено', `${paid} / ${formatCurrency(totalAmount)}`, 'var(--success)')}
        {chip('Ожидает', pending, 'var(--warning)')}
      </div>

      <div className="filter-pills" style={{ marginBottom: 16 }}>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`pill ${filter === f.value ? 'active' : ''}`}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={() => dispatch(fetchPayments())} />
      )}

      {loading ? (
        <LoadingSpinner text="Загрузка платежей..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="💳"
          title="Платежей не найдено"
          subtitle="Попробуйте сменить фильтр"
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 4px',
              minWidth: 800,
            }}
          >
            <thead>
              <tr>
                {['Клиент', 'Логин', 'Сумма', 'Способ', 'Дата', 'Статус', ''].map((h, i) => (
                  <th
                    key={i}
                    style={{
                      textAlign: i === 6 ? 'right' : 'left',
                      padding: '10px 20px',
                      fontSize: 11,
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      background: 'var(--bg-surface)',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <PaymentRow key={p.id} payment={p} onPay={handlePay} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default PaymentsPage;
