import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/admin/AdminNavbar.jsx';

const AdminLayout = () => (
  <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }}>
    <AdminNavbar />
    <main
      className="bg-grid"
      style={{
        marginLeft: 248,
        padding: '32px 40px',
        minHeight: '100vh',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <Outlet />
      </div>
    </main>
  </div>
);

export default AdminLayout;
