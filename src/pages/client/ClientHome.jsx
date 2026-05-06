import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import StatusWidget from '../../components/client/StatusWidget.jsx';
import KaspiPayButton from '../../components/client/KaspiPayButton.jsx';
import PaymentRow from '../../components/admin/PaymentRow.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import { processPayment } from '../../redux/slices/paymentsSlice.js';
import { formatDate, formatCurrency, daysUntilExpiry, addDays } from '../../utils/helpers.js';

const ClientHome = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.currentUser);
  const clientFresh = useSelector((s) => s.clients.clients.find((c) => c.login === user?.login));
  const client = clientFresh || user;

  const tariffs = useSelector((s) => s.tariffs.tariffs);
  const tariff = tariffs.find((t) => t.name === client?.tariff);

  const allPayments = useSelector((s) => s.payments.payments);
  const myPayments = allPayments.filter((p) => p.clientLogin === client?.login);
  const recent = myPayments.slice(0, 3);
  const pendingPayment = myPayments.find((p) => p.status === 'pending');
  const paymentsLoading = useSelector((s) => s.payments.loading);

  const [toast, setToast] = useState(null);

  // synthetic next payment for visualization when no pending payment exists
  const nextPaymentAmount = client?.monthlyFee || 10000;
  const nextDueDate = client?.expiry || addDays(30);
  const days = daysUntilExpiry(client?.expiry);

  const handlePay = () => {
    if (pendingPayment) {
      dispatch(processPayment(pendingPayment.id))
        .unwrap()
        .then(() =>
          setToast({ message: 'Оплата успешно проведена! Доступ восстановлен.', type: 'success' })
        )
        .catch(() => setToast({ message: 'Ошибка оплаты', type: 'danger' }));
    } else {
      setToast({ message: 'Нет активных счетов на оплату', type: 'info' });
    }
  };

  const processing = pendingPayment?.processing || false;
  const processingStep = pendingPayment?.processingStep || '';

  return (
    <div>
      <StatusWidget client={client} />

      <div className="two-col" style={{ marginTop: 24 }}>
        <div
          className="card"
          style={{ padding: 24, position: 'relative', overflow: 'hidden' }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: tariff?.color || client?.tariffColor || 'var(--accent)',
            }}
          />
          <div style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
            Ваш тариф
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 8, color: '#fff' }}>
            {client?.tariff || '—'}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 16 }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: tariff?.color || client?.tariffColor || 'var(--accent)',
                lineHeight: 1,
              }}
            >
              {tariff?.speed || '—'}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Мбит/с</span>
          </div>
          <div style={{ marginTop: 16, color: 'var(--text-secondary)', fontSize: 14 }}>
            Абонплата: <strong style={{ color: '#fff' }}>{formatCurrency(client?.monthlyFee || tariff?.price || 0)}</strong> /месяц
          </div>
          <Link
            to="/client/tariff"
            style={{
              display: 'inline-block',
              marginTop: 18,
              color: 'var(--accent)',
              fontWeight: 500,
              fontSize: 13,
            }}
          >
            Мой тариф подробнее →
          </Link>
        </div>

        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
            Следующий платёж
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 8, color: 'var(--text-primary)' }}>
            до {formatDate(nextDueDate)}
            {days >= 0 && (
              <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: 13, marginLeft: 8 }}>
                ({days} дн.)
              </span>
            )}
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginTop: 12 }}>
            {formatCurrency(nextPaymentAmount)}
          </div>
          <div style={{ marginTop: 16 }}>
            <KaspiPayButton
              amount={pendingPayment?.amount || nextPaymentAmount}
              processing={processing}
              processingStep={processingStep}
              onClick={handlePay}
            />
          </div>
          {!pendingPayment && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10, textAlign: 'center' }}>
              Можно оплатить заранее, чтобы избежать отключения
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: 36 }}>
        <div className="section-header">
          <h2>Последние платежи</h2>
          <Link to="/client/payments">Все платежи →</Link>
        </div>

        {paymentsLoading ? (
          <LoadingSpinner text="Загрузка платежей..." />
        ) : recent.length === 0 ? (
          <EmptyState
            icon="💳"
            title="Платежей пока нет"
            subtitle="Здесь появится история ваших оплат"
          />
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

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default ClientHome;
