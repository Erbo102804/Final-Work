import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PropTypes from 'prop-types';

const ProtectedRoute = ({ requiredRole }) => {
  const { isAuthenticated, role } = useSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (role !== requiredRole) {
    return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/client/home'} replace />;
  }
  return <Outlet />;
};

ProtectedRoute.propTypes = {
  requiredRole: PropTypes.oneOf(['admin', 'client']).isRequired,
};

export default ProtectedRoute;
