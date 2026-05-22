import { USERS } from '../data/mockData'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const { login, navigate } = useApp()

  const handleLogin = (userId) => {
    login(userId)
    const user = USERS.find((u) => u.id === userId)
    if (user?.role === 'staff') {
      navigate('staff-home')
    } else {
      navigate('climber-home')
    }
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <div className="login-logo">🧗</div>
        <h1 className="login-title">Bloc</h1>
        <p className="login-subtitle">Choisissez votre profil</p>
      </div>

      <div className="login-cards">
        {USERS.map((user) => (
          <button
            key={user.id}
            className="login-card"
            onClick={() => handleLogin(user.id)}
          >
            <span className="login-card__avatar">{user.avatar}</span>
            <div className="login-card__info">
              <span className="login-card__name">{user.name}</span>
              <span
                className="login-card__role"
                style={{
                  color:      user.role === 'staff' ? 'var(--warn)'       : 'var(--accent)',
                  background: user.role === 'staff' ? 'var(--warn-soft)'  : 'var(--accent-soft)',
                  border:     `1px solid ${user.role === 'staff' ? 'var(--warn-border)' : 'var(--accent-border)'}`,
                }}
              >
                {user.role === 'staff' ? '👷 Staff' : '🧗 Grimpeur'}
              </span>
            </div>
            <span className="login-card__arrow">›</span>
          </button>
        ))}
      </div>

      <p className="login-footer">Pas de mot de passe requis · Mode démo</p>
    </div>
  )
}
