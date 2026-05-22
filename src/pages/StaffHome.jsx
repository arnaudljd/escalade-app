import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import BlocCard from '../components/BlocCard'

export default function StaffHome() {
  const { blocs, navigate, toggleBlocActive } = useApp()

  const actif = blocs.filter((b) => b.status === 'actif')
  const retire = blocs.filter((b) => b.status === 'retiré')

  return (
    <div className="page">
      <Header title="Gestion des Blocs" />
      <div className="page-content">
        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-value" style={{ color: 'var(--ok)' }}>
              {actif.length}
            </span>
            <span className="stat-label">Actifs</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value" style={{ color: 'var(--ko)' }}>
              {retire.length}
            </span>
            <span className="stat-label">Retirés</span>
          </div>
        </div>

        <h3 className="section-label">Tous les blocs</h3>
        <div className="bloc-list">
          {blocs.map((b) => (
            <BlocCard
              key={b.id}
              bloc={b}
              userStatus={null}
              onClick={() => navigate('staff-form', { blocId: b.id })}
              rightAction={
                <button
                  className={`btn btn--small ${b.status === 'actif' ? 'btn--danger' : 'btn--success'}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleBlocActive(b.id)
                  }}
                >
                  {b.status === 'actif' ? 'Retirer' : 'Réactiver'}
                </button>
              }
            />
          ))}
        </div>
      </div>

      <button
        className="fab"
        onClick={() => navigate('staff-form', {})}
        aria-label="Nouveau bloc"
      >
        ➕
      </button>
    </div>
  )
}
