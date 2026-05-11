export const formatDate = (str) => {
  if (!str) return '—';
  const d = new Date(str);
  if (Number.isNaN(d.getTime())) return str;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
};

export const formatCurrency = (n) => {
  if (n === null || n === undefined) return '0 ₸';
  const num = Number(n);
  if (Number.isNaN(num)) return '0 ₸';
  return `${num.toLocaleString('ru-RU').replace(/,/g, ' ')} ₸`;
};

export const getStatusLabel = (s) => {
  switch (s) {
    case 'active':    return 'Активен';
    case 'suspended': return 'Приостановлен';
    case 'expired':   return 'Истёк';
    default:          return s || '—';
  }
};

export const getStatusClass = (s) => {
  switch (s) {
    case 'active':    return 'badge-success';
    case 'suspended': return 'badge-warning';
    case 'expired':   return 'badge-danger';
    default:          return 'badge-info';
  }
};

export const getStatusColor = (s) => {
  switch (s) {
    case 'active':    return 'var(--success)';
    case 'suspended': return 'var(--warning)';
    case 'expired':   return 'var(--danger)';
    default:          return 'var(--info)';
  }
};

export const getPaymentStatusLabel = (s) => {
  switch (s) {
    case 'paid':    return 'Оплачено';
    case 'pending': return 'Ожидает';
    case 'failed':  return 'Ошибка';
    default:        return s || '—';
  }
};

export const getPaymentStatusClass = (s) => {
  switch (s) {
    case 'paid':    return 'badge-success';
    case 'pending': return 'badge-warning';
    case 'failed':  return 'badge-danger';
    default:        return 'badge-info';
  }
};

export const calculateRevenue = (clients) =>
  (clients || [])
    .filter((c) => c.status === 'active')
    .reduce((sum, c) => sum + (Number(c.monthlyFee) || 0), 0);

export const daysUntilExpiry = (dateStr) => {
  if (!dateStr) return 0;
  const expiry = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiry.setHours(0, 0, 0, 0);
  const diffMs = expiry.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
};

export const addDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};
