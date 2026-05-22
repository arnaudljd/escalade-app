import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import BlocCard from '../components/BlocCard'

export default function MyBlocs() {
  const { gymBlocs, selectedGym, currentUser, userBlocStatuses, navigate } = useApp()
  const [openSection, setOpenSection] = useState({ realise: true, projet: true, a_faire: true })

  const myStatuses = userBlocStatuses[currentUser?.id] || {}

  const realise = gymBlocs.filter((b) => myStatuses[b.id] === 'realise')
  const projet  = gymBlocs.filter((b) => myStatuses[b.id] === 'projet')
  const a_faire = gymBlocs.filter((b) => myStatuses[b.id] === 'a_faire')

  const toggle = (key) => setOpenSection((prev) => ({ ...prev, [key]: !prev[key] }))

  const Section = ({ title, items, statusKey, color, icon }) => (
    <div className="my-blocs-section">
      <button
        className="section-header"
        onClick={() => toggle(statusKey)}
        style={{ '--section-color': color }}
      >
        <span className="section-icon">{icon}</span>
        <span className="section-title">{title}</span>
        <span className="section-count" style={{ color }}>{items.length}</span>
        <span className="section-chevron">{openSection[statusKey] ? '▾' : '▸'}</span>
      </button>
      {openSection[statusKey] && (
        <div className="section-blocs">
          {items.length === 0 ? (
            <div className="empty-state empty-state--small">
              <p>Aucun bloc dans cette catégorie</p>
            </div>
          ) : (
            items.map((b) => (
              <BlocCard
                key={b.id}
                bloc={b}
                userStatus={myStatuses[b.id]}
                onClick={() => navigate('bloc-detail', { blocId: b.id })}
              />
            ))
          )}
        </div>
      )}
    </div>
  )

  return (
    <div className="page">
      <Header title={selectedGym ? `Mes Blocs · ${selectedGym.name}` : 'Mes Blocs'} />
      <div className="page-content">
        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-value" style={{ color: 'var(--ok)' }}>
              {realise.length}
            </span>
            <span className="stat-label">Réalisés</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value" style={{ color: 'var(--warn)' }}>
              {projet.length}
            </span>
            <span className="stat-label">Projets</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value" style={{ color: 'var(--text-2)' }}>
              {a_faire.length}
            </span>
            <span className="stat-label">À faire</span>
          </div>
        </div>

        <Section
          title="Réalisés"
          items={realise}
          statusKey="realise"
          color="var(--ok)"
          icon="✅"
        />
        <Section
          title="Projets"
          items={projet}
          statusKey="projet"
          color="var(--warn)"
          icon="🎯"
        />
        <Section
          title="À faire"
          items={a_faire}
          statusKey="a_faire"
          color="var(--text-2)"
          icon="◎"
        />
      </div>
    </div>
  )
}
