import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, clearError } from '../redux/slices/authSlice.js';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, role } = useSelector((s) => s.auth);
  const clientsLoading = useSelector((s) => s.clients.loading);

  const [form, setForm] = useState({ login: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === 'admin' ? '/admin/dashboard' : '/client/home', { replace: true });
    }
  }, [isAuthenticated, role, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) dispatch(clearError());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.login.trim() || !form.password) return;
    dispatch(login(form));
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-app)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -200,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(230,57,70,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: -300,
          right: -200,
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(230,57,70,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: 420,
          maxWidth: '100%',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: '48px 40px',
          boxShadow: 'var(--shadow-elevated)',
          position: 'relative',
          zIndex: 1,
          animation: 'fadeIn 0.4s ease',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" style={{ margin: '0 auto' }}>
            <path
              d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="19" r="1.5" fill="var(--accent)" />
          </svg>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              marginTop: 16,
              color: '#fff',
            }}
          >
            NetVillage
          </h1>
          <div style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: 13 }}>
            Wireless Internet Provider
          </div>
        </div>

        <div
          style={{
            height: 1,
            background: 'var(--border)',
            margin: '32px 0',
          }}
        />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login">PPPoE Логин</label>
            <input
              id="login"
              name="login"
              autoComplete="username"
              placeholder="bret_ppp"
              value={form.login}
              onChange={handleChange}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: 6,
                }}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          {error && (
            <div
              style={{
                color: 'var(--danger)',
                fontSize: 13,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', padding: 12 }}
            disabled={loading || clientsLoading}
          >
            {loading ? (
              <>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    display: 'inline-block',
                  }}
                />
                Вход...
              </>
            ) : (
              'Войти в систему'
            )}
          </button>
        </form>

        <div
          style={{
            marginTop: 24,
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: 12,
            lineHeight: 1.7,
          }}
        >
          <div>Для входа используйте ваш PPPoE логин</div>
          <div className="mono" style={{ marginTop: 6 }}>
            Клиент: bret_ppp / pass12024
          </div>
          <div className="mono">Админ: admin / admin2024</div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
