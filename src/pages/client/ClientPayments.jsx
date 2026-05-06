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

const FILTERS = [
  { value: 'all',     label: 'Все' },
  { value: 'paid',    label: 'Оплачено' },
  { value: 'pending', label: 'Ожидает' },
  { value: 'failed',  label: 'Ошибка' },
];

const ClientPayments = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.currentUser);
  const { payments, loading, error, filter } = useSelector((s) => s.payments);
  const [toast, setToast] = useState(null);

  const myPayments = payments.filter((p) => p.clientLogin === user?.login);
  const filtered = myPayments.filter((p) => filter === 'all' || p.status === filter);

  const handlePay = (p) => {
    dispatch(processPayment(p.id))
      .unwrap()
      .then(() => setToast({ message: 'Платёж проведён успешно', type: 'success' }))
      .catch(() => setToast({ message: 'Ошибка обработки платежа', type: 'danger' }));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>История платежей</h1>
          <div className="subtitle">Все ваши транзакции</div>
        </div>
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
          subtitle="Попробуйте изменить фильтр или дождитесь следующего платежа"
        />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 4px',
              minWidth: 700,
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

export default ClientPayments;
