import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice.js';

const links = [
  { to: '/client/home',      label: 'Главная' },
  { to: '/client/payments',  label: 'Платежи' },
  { to: '/client/tariff',    label: 'Мой тариф' },
  { to: '/client/equipment', label: 'Оборудование' },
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
        height: 68,
        background: 'rgba(13, 13, 20, 0.85)',
        WebkitBackdropFilter: 'blur(20px) saturate(140%)',
        backdropFilter: 'blur(20px) saturate(140%)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
        gap: 24,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'var(--accent-grad)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(255,56,72,0.35)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="19" r="1.6" fill="#fff" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
            NetVillage
          </div>
          <div
            style={{
              fontSize: 9.5,
              color: 'var(--text-muted)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 700,
              marginTop: -2,
            }}
          >
            Личный кабинет
          </div>
        </div>
      </div>

      <nav style={{ display: 'flex', gap: 6 }}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            style={({ isActive }) => ({
              position: 'relative',
              color: isActive ? '#fff' : 'var(--text-secondary)',
              fontWeight: isActive ? 600 : 500,
              fontSize: 14,
              padding: '10px 16px',
              borderRadius: 10,
              background: isActive ? 'rgba(255,56,72,0.10)' : 'transparent',
              transition: 'all 0.18s',
            })}
          >
            {({ isActive }) => (
              <>
                {l.label}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: -1,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 24,
                      height: 2,
                      background: 'var(--accent-grad)',
                      borderRadius: 2,
                      boxShadow: '0 0 10px var(--accent)',
                    }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            padding: '7px 14px',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: isOnline ? 'var(--success)' : 'var(--warning)',
              boxShadow: isOnline ? '0 0 10px var(--success-glow)' : 'none',
              animation: isOnline ? 'pulse 2.4s ease-in-out infinite' : 'none',
            }}
          />
          <span
            style={{
              fontSize: 13,
              color: 'var(--text-primary)',
              fontWeight: 600,
              letterSpacing: '-0.005em',
            }}
          >
            {user?.name || 'Клиент'}
          </span>
        </div>

        <button
          onClick={handleLogout}
          aria-label="Выйти"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: 9,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--accent)';
            e.currentTarget.style.borderColor = 'var(--border-accent)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.borderColor = 'var(--border)';
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
