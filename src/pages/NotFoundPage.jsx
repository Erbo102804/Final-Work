import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div
    style={{
      minHeight: '100vh',
      background: 'var(--bg-app)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      textAlign: 'center',
    }}
  >
    <div>
      <div style={{ fontSize: 96, fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>
        404
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginTop: 12 }}>
        Страница не найдена
      </div>
      <div style={{ color: 'var(--text-muted)', marginTop: 8, fontSize: 14 }}>
        Возможно, вы перешли по неверной ссылке.
      </div>
      <Link to="/" className="btn-primary" style={{ marginTop: 24, display: 'inline-flex' }}>
        ← На главную
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
