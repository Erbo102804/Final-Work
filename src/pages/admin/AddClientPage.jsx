import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addClient } from '../../redux/slices/clientsSlice.js';
import Toast from '../../components/shared/Toast.jsx';
import { addDays } from '../../utils/helpers.js';

const tariffNames  = ['Старт', 'Базовый', 'Стандарт', 'Бизнес'];
const fees         = { 'Старт': 10000, 'Базовый': 15000, 'Стандарт': 20000, 'Бизнес': 25000 };
const tariffColors = { 'Старт': '#22c55e', 'Базовый': '#3b82f6', 'Стандарт': '#f59e0b', 'Бизнес': '#e63946' };

const initial = {
  name: '',
  login: '',
  password: '',
  ip: '',
  tariff: 'Базовый',
  monthlyFee: fees['Базовый'],
  expiry: addDays(30),
  status: 'active',
};

const AddClientPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector((s) => s.clients.error);
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'tariff') {
      setForm((f) => ({ ...f, tariff: value, monthlyFee: fees[value] || 0 }));
      return;
    }
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.login || !form.password) return;
    setSubmitting(true);
    try {
      await dispatch(
        addClient({
          ...form,
          monthlyFee: Number(form.monthlyFee),
          tariffColor: tariffColors[form.tariff] || '#3b82f6',
          comment: 'expire:' + form.expiry,
        })
      ).unwrap();
      setToast({ message: 'Клиент добавлен', type: 'success' });
      setTimeout(() => navigate('/admin/clients'), 800);
    } catch (err) {
      setToast({ message: err || 'Ошибка добавления', type: 'danger' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Link
        to="/admin/clients"
        style={{
          color: 'var(--text-muted)',
          fontSize: 13,
          display: 'inline-block',
          marginBottom: 16,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
      >
        ← Назад к клиентам
      </Link>
      <div className="page-header">
        <div>
          <h1>Добавить клиента</h1>
          <div className="subtitle">Создание нового PPPoE-подключения</div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="card"
        style={{ maxWidth: 640, padding: 28 }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
          }}
        >
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="name">ФИО клиента</label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Иван Иванов"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="login">PPPoE Логин</label>
            <input
              id="login"
              name="login"
              required
              value={form.login}
              onChange={handleChange}
              placeholder="ivanov_ppp"
              className="mono"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="password">Пароль</label>
            <input
              id="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="passXXXX"
              className="mono"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="ip">IP Адрес</label>
            <input
              id="ip"
              name="ip"
              value={form.ip}
              onChange={handleChange}
              placeholder="10.1.100.x"
              className="mono"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="tariff">Тариф</label>
            <select id="tariff" name="tariff" value={form.tariff} onChange={handleChange}>
              {tariffNames.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="monthlyFee">Абонплата, ₸/мес</label>
            <input
              id="monthlyFee"
              name="monthlyFee"
              type="number"
              value={form.monthlyFee}
              onChange={handleChange}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="expiry">Действует до</label>
            <input
              id="expiry"
              name="expiry"
              type="date"
              value={form.expiry}
              onChange={handleChange}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="status">Статус</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="active">Активен</option>
              <option value="suspended">Приостановлен</option>
              <option value="expired">Истёк</option>
            </select>
          </div>
        </div>

        {error && (
          <div
            style={{
              color: 'var(--danger)',
              fontSize: 13,
              marginTop: 16,
            }}
          >
            ⚠ {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Сохранение...' : 'Сохранить клиента'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/admin/clients')}
          >
            Отмена
          </button>
        </div>
      </form>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default AddClientPage;
