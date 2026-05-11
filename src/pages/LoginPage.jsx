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
    return () => { dispatch(clearError()); };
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

  const fillDemo = (l, p) => setForm({ login: l, password: p });

  return (
    <div
      className="bg-grid"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Aurora background */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--aurora-grad)',
          pointerEvents: 'none',
          animation: 'pulse 8s ease-in-out infinite',
        }}
      />

      {/* Floating gradient orbs */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,56,72,0.18), transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 6s ease-in-out infinite',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '8%',
          width: 380,
          height: 380,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(157,108,255,0.14), transparent 70%)',
          filter: 'blur(40px)',
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 460px)',
          gap: 80,
          alignItems: 'center',
          maxWidth: 1100,
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
        className="login-grid"
      >
        {/* Hero panel */}
        <div className="login-hero" style={{ animation: 'fadeInLg 0.5s ease' }}>
          <div className="page-eyebrow">Wireless Internet Provider</div>
          <h1
            style={{
              fontSize: 52,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
              marginTop: 14,
            }}
          >
            Интернет&nbsp;для&nbsp;всех,<br />
            <span className="gradient-text">кабинет&nbsp;для&nbsp;каждого.</span>
          </h1>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: 16,
              marginTop: 18,
              maxWidth: 460,
              lineHeight: 1.6,
            }}
          >
            Биллинг, платежи Kaspi, заявки на установку и каталог оборудования —
            всё в одном личном кабинете NetVillage.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 12,
              marginTop: 28,
              maxWidth: 460,
            }}
          >
            {[
              { icon: '⚡', label: 'Kaspi Pay', sub: 'мгновенно' },
              { icon: '📊', label: 'Биллинг', sub: 'в реальном времени' },
              { icon: '📦', label: 'Каталог', sub: 'оборудования' },
              { icon: '🛠', label: 'Заявки', sub: 'на установку' },
            ].map((f) => (
              <div
                key={f.label}
                className="card"
                style={{
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 22 }}>{f.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: 13 }}>{f.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div
          className="card-glass"
          style={{
            padding: '40px 36px',
            position: 'relative',
            animation: 'fadeInLg 0.45s ease',
            overflow: 'hidden',
          }}
        >
          {/* Top-right shine */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: -100,
              right: -60,
              width: 240,
              height: 240,
              background: 'radial-gradient(circle, rgba(255,56,72,0.16), transparent 65%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ textAlign: 'center', position: 'relative' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: 'var(--accent-grad)',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 28px rgba(255,56,72,0.40)',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"
                  stroke="#fff" strokeWidth="2.2" strokeLinecap="round"
                />
                <circle cx="12" cy="19" r="1.6" fill="#fff" />
              </svg>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginTop: 16, letterSpacing: '-0.02em' }}>
              С возвращением
            </h2>
            <div style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: 13.5 }}>
              Войдите в личный кабинет NetVillage
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ marginTop: 28, position: 'relative' }}>
            <div className="form-group">
              <label htmlFor="login">PPPoE логин</label>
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
                    right: 6,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: 8,
                    fontSize: 14,
                  }}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {error && (
              <div
                style={{
                  background: 'var(--danger-bg)',
                  border: '1px solid rgba(255,56,72,0.3)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 14px',
                  color: 'var(--danger)',
                  fontSize: 13,
                  marginBottom: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  animation: 'fadeIn 0.2s ease',
                }}
              >
                <span style={{ fontSize: 16 }}>⚠</span>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary btn-lg"
              style={{ width: '100%' }}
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
                <>Войти в систему →</>
              )}
            </button>
          </form>

          <div
            style={{
              marginTop: 24,
              padding: 14,
              background: 'rgba(255,255,255,0.025)',
              border: '1px dashed var(--border-light)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              Демо-доступы
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => fillDemo('admin', 'admin2024')}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.025)',
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Админ</div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-primary)', marginTop: 2 }}>
                  admin / admin2024
                </div>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => fillDemo('bret_ppp', 'pass12024')}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,0.025)',
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Клиент</div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-primary)', marginTop: 2 }}>
                  bret_ppp / pass12024
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: 12,
          zIndex: 1,
        }}
      >
        © {new Date().getFullYear()} NetVillage · Wireless Internet Provider
      </div>

      <style>{`
        @media (max-width: 880px) {
          .login-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .login-hero h1 { font-size: 36px !important; }
          .login-hero { text-align: center; }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
