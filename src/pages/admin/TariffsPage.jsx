import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TariffCard from '../../components/admin/TariffCard.jsx';
import LoadingSpinner from '../../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../../components/shared/ErrorMessage.jsx';
import EmptyState from '../../components/shared/EmptyState.jsx';
import Toast from '../../components/shared/Toast.jsx';
import { fetchTariffs } from '../../redux/slices/tariffsSlice.js';

const TariffsPage = () => {
  const dispatch = useDispatch();
  const { tariffs, loading, error } = useSelector((s) => s.tariffs);
  const [toast, setToast] = useState(null);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Тарифные планы</h1>
          <div className="subtitle">
            Выберите подходящий тариф для вашего подключения
          </div>
        </div>
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={() => dispatch(fetchTariffs())} />
      )}

      {loading ? (
        <LoadingSpinner text="Загрузка тарифов..." />
      ) : tariffs.length === 0 ? (
        <EmptyState icon="📋" title="Тарифы не загружены" subtitle="Попробуйте обновить страницу" />
      ) : (
        <div className="tariffs-grid">
          {tariffs.map((t) => (
            <TariffCard
              key={t.id}
              tariff={t}
              onSelect={(plan) =>
                setToast({
                  message: `Тариф «${plan.name}» доступен по запросу`,
                  type: 'info',
                })
              }
            />
          ))}
        </div>
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default TariffsPage;
