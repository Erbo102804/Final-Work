import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import ProtectedRoute from './ProtectedRoute.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';
import ClientLayout from '../layouts/ClientLayout.jsx';

import LoginPage from '../pages/LoginPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

import Dashboard from '../pages/admin/Dashboard.jsx';
import ClientsPage from '../pages/admin/ClientsPage.jsx';
import AddClientPage from '../pages/admin/AddClientPage.jsx';
import TariffsPage from '../pages/admin/TariffsPage.jsx';
import PaymentsPage from '../pages/admin/PaymentsPage.jsx';
import EquipmentPage from '../pages/admin/EquipmentPage.jsx';
import RequestsPage from '../pages/admin/RequestsPage.jsx';

import ClientHome from '../pages/client/ClientHome.jsx';
import ClientPayments from '../pages/client/ClientPayments.jsx';
import ClientTariff from '../pages/client/ClientTariff.jsx';
import ClientEquipment from '../pages/client/ClientEquipment.jsx';

const AppRoutes = () => {
  const { isAuthenticated, role } = useSelector((s) => s.auth);

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={role === 'admin' ? '/admin/dashboard' : '/client/home'} replace />
          ) : (
            <LoginPage />
          )
        }
      />

      <Route element={<ProtectedRoute requiredRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="clients/add" element={<AddClientPage />} />
          <Route path="tariffs" element={<TariffsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="equipment" element={<EquipmentPage />} />
          <Route path="requests" element={<RequestsPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute requiredRole="client" />}>
        <Route path="/client" element={<ClientLayout />}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<ClientHome />} />
          <Route path="payments" element={<ClientPayments />} />
          <Route path="tariff" element={<ClientTariff />} />
          <Route path="equipment" element={<ClientEquipment />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
