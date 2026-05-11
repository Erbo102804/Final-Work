import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import AppRoutes from './routes/AppRoutes.jsx';
import { fetchClients } from './redux/slices/clientsSlice.js';
import { fetchTariffs } from './redux/slices/tariffsSlice.js';
import { fetchPayments } from './redux/slices/paymentsSlice.js';
import { fetchEquipment } from './redux/slices/equipmentSlice.js';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      await dispatch(fetchClients());
      dispatch(fetchTariffs());
      dispatch(fetchPayments());
      dispatch(fetchEquipment());
    })();
  }, [dispatch]);

  return <AppRoutes />;
};

export default App;
