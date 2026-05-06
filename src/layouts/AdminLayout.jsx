import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/admin/AdminNavbar.jsx';

const AdminLayout = () => (
  <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }}>
    <AdminNavbar />
    <main
      style={{
        marginLeft: 240,
        padding: 32,
        minHeight: '100vh',
      }}
    >
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
