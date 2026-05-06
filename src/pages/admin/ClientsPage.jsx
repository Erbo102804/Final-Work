import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ClientCard from '../../components/admin/ClientCard.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import { useSearch } from '../../hooks/useSearch.js';
import { deleteClient, fetchClients } from '../../redux/slices/clientsSlice.js';

const FILTERS = [
  { value: 'all',       label: 'Все' },
  { value: 'active',    label: 'Активен' },
  { value: 'suspended', label: 'Приостановлен' },
  { value: 'expired',   label: 'Истёк' },
];

const ClientsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { searchQuery, statusFilter, handleSearch, handleFilter } = useSearch();
  const { loading, error } = useSelector((s) => s.clients);
  const filtered = useSelector(({ clients: { clients, searchQuery: q, statusFilter: f } }) =>
    clients
      .filter((c) => f === 'all' || c.status === f)
      .filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) ||
                     c.login.toLowerCase().includes(q.toLowerCase()))
  );
  const totalCount = useSelector((s) => s.clients.clients.length);
  const [toast, setToast] = useState(null);

  const handleDelete = (client) => {
    if (window.confirm(`Удалить клиента «${client.name}»?`)) {
      dispatch(deleteClient(client.id))
        .unwrap()
        .then(() => setToast({ message: 'Клиент удалён', type: 'success' }))
        .catch((e) => setToast({ message: e || 'Ошибка удаления', type: 'danger' }));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>
            Клиенты
            <span className="count-badge">{totalCount} клиентов</span>
          </h1>
          <div className="subtitle">Управление подключениями абонентов</div>
        </div>
        <button className="btn-primary" onClick={() => navigate('/admin/clients/add')}>
          + Добавить клиента
        </button>
      </div>

      <div className="controls-bar">
        <div className="search-input">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m21 21-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            placeholder="Поиск по имени или логину..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        <div className="filter-pills">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`pill ${statusFilter === f.value ? 'active' : ''}`}
              onClick={() => handleFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={() => dispatch(fetchClients())} />
      )}

      {loading ? (
        <LoadingSpinner text="Загрузка клиентов..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="Клиенты не найдены"
          subtitle="Попробуйте изменить фильтр или поисковый запрос"
        />
      ) : (
        <div className="cards-grid">
          {filtered.map((c) => (
            <ClientCard
              key={c.id}
              client={c}
              onDelete={handleDelete}
              onEdit={() => setToast({ message: 'Редактирование скоро будет', type: 'info' })}
            />
          ))}
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ClientsPage;
