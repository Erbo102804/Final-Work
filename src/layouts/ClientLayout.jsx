import { Outlet } from 'react-router-dom';
import ClientNavbar from '../components/client/ClientNavbar.jsx';

const ClientLayout = () => (
  <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }}>
    <ClientNavbar />
    <main
      style={{
        paddingTop: 64,
        minHeight: '100vh',
      }}
    >
      <div style={{ padding: 32, maxWidth: 1280, margin: '0 auto' }}>
        <Outlet />
      </div>
    </main>
  </div>
);

export default ClientLayout;
