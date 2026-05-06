import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice.js';

const links = [
  { to: '/client/home',     label: 'Главная' },
  { to: '/client/payments', label: 'Платежи' },
  { to: '/client/tariff',   label: 'Мой тариф' },
];

const ClientNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.currentUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const isOnline = user?.status === 'active';

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
        gap: 24,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="19" r="1.5" fill="var(--accent)" />
        </svg>
        <div style={{ fontSize: 17, fontWeight: 700, color: '#fff' }}>NetVillage</div>
      </div>

      <nav style={{ display: 'flex', gap: 32 }}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            style={({ isActive }) => ({
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: isActive ? 600 : 500,
              fontSize: 14,
              padding: '20px 0',
              borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              transition: 'color 0.15s',
            })}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border)',
            padding: '6px 14px',
            borderRadius: 20,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: isOnline ? 'var(--success)' : 'var(--warning)',
              boxShadow: isOnline ? '0 0 8px rgba(34,197,94,0.6)' : 'none',
            }}
          />
          <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>
            {user?.name || 'Клиент'}
          </span>
        </div>

        <button
          onClick={handleLogout}
          aria-label="Выйти"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: 8,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default ClientNavbar;
