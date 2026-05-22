import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { getLevelColor, getLevelLabel } from '../data/mockData'

/* ── Calcule le niveau "moyen" à partir des blocs réalisés ── */
function avgLevel(blocs, statuses) {
  const done = blocs.filter(
    (b) => b.status === 'actif' && statuses[b.id] === 'realise'
  )
  if (!done.length) return null
  const avg = done.reduce((s, b) => s + parseFloat(b.level), 0) / done.length
  // Formatage : 6.15 → "6a", 6.5 → "6b", etc.
  const base  = Math.floor(avg)
  const frac  = avg - base
  const grade = frac < 0.33 ? `${base}a` : frac < 0.67 ? `${base}b` : `${base}c`
  return grade
}

/* ── Gym Picker bottom sheet ── */
function GymPicker({ gyms, selectedGym, onSelect, onClose }) {
  return (
    <>
      <div className="sheet-backdrop" onClick={onClose} />
      <div className="bottom-sheet">
        <div className="bottom-sheet__handle" />
        <h2 className="bottom-sheet__title">Choisir une salle</h2>
        <div className="gym-list">
          {gyms.map((gym) => {
            const active = gym.id === selectedGym.id
            return (
              <button
                key={gym.id}
                className={`gym-item ${active ? 'gym-item--active' : ''}`}
                onClick={() => { onSelect(gym.id); onClose() }}
              >
                <span className="gym-item__emoji">{gym.emoji}</span>
                <div className="gym-item__info">
                  <span className="gym-item__name">{gym.name}</span>
                  <span className="gym-item__sub">
                    {gym.city} · {gym.distance} · {gym.activeBlocs} blocs
                  </span>
                </div>
                {active && <span className="gym-item__check">✓</span>}
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ── Carte salle sélectionnée ── */
function GymCard({ gym, onChangeClick }) {
  const now = new Date()
  const hour = now.getHours()
  const isOpen = hour >= 9 && hour < parseInt(gym.openUntil)

  return (
    <div className="home-gym-card">
      <div className="home-gym-card__top">
        <div className="home-gym-card__emoji">{gym.emoji}</div>
        <div className="home-gym-card__info">
          <span className="home-gym-card__name">{gym.name}</span>
          <span className="home-gym-card__city">{gym.city}</span>
          <div className="home-gym-card__meta">
            <span className={`open-badge ${isOpen ? 'open-badge--open' : 'open-badge--closed'}`}>
              {isOpen ? `Ouvert · ${gym.openUntil}` : 'Fermé'}
            </span>
            <span className="home-gym-card__dot-sep">·</span>
            <span className="home-gym-card__distance">{gym.distance}</span>
          </div>
        </div>
        <button className="gym-change-btn" onClick={onChangeClick}>
          Changer
        </button>
      </div>

      <div className="home-gym-stats">
        <div className="home-gym-stat">
          <span className="home-gym-stat__value">{gym.activeBlocs}</span>
          <span className="home-gym-stat__label">Blocs actifs</span>
        </div>
        <div className="home-gym-stat__sep" />
        <div className="home-gym-stat">
          <span className="home-gym-stat__value">{gym.sectors.length}</span>
          <span className="home-gym-stat__label">Secteurs</span>
        </div>
        <div className="home-gym-stat__sep" />
        <div className="home-gym-stat">
          <span className="home-gym-stat__value">{gym.levels}</span>
          <span className="home-gym-stat__label">Niveaux</span>
        </div>
      </div>
    </div>
  )
}

/* ── Encart stats grimpeur ── */
function ClimberStats({ blocs, statuses }) {
  const realise  = blocs.filter((b) => statuses[b.id] === 'realise').length
  const projet   = blocs.filter((b) => statuses[b.id] === 'projet').length
  const a_faire  = blocs.filter((b) => statuses[b.id] === 'a_faire').length
  const niveau   = avgLevel(blocs, statuses)
  const total    = blocs.filter((b) => b.status === 'actif').length

  const pct = total > 0 ? Math.round((realise / total) * 100) : 0

  return (
    <div className="home-stats-card">
      <div className="home-stats-card__header">
        <span className="home-stats-card__title">Ma progression</span>
        {niveau && (
          <span
            className="home-stats-card__level"
            style={{ color: getLevelColor(niveau), background: `${getLevelColor(niveau)}18`, border: `1px solid ${getLevelColor(niveau)}35` }}
          >
            {getLevelLabel(niveau)} · moy. {niveau}
          </span>
        )}
      </div>

      {/* Barre de progression */}
      <div className="progress-bar-wrap">
        <div className="progress-bar">
          <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="progress-bar__label">{pct}% réalisés</span>
      </div>

      {/* 3 stats */}
      <div className="home-stats-row">
        <div className="home-stat-item home-stat-item--ok">
          <span className="home-stat-item__value">{realise}</span>
          <span className="home-stat-item__label">Réalisés</span>
        </div>
        <div className="home-stat-item home-stat-item--warn">
          <span className="home-stat-item__value">{projet}</span>
          <span className="home-stat-item__label">Projets</span>
        </div>
        <div className="home-stat-item home-stat-item--muted">
          <span className="home-stat-item__value">{a_faire}</span>
          <span className="home-stat-item__label">À faire</span>
        </div>
      </div>
    </div>
  )
}

/* ── Projets en cours ── */
function ProjetsList({ blocs, statuses, navigate }) {
  const projets = blocs
    .filter((b) => b.status === 'actif' && statuses[b.id] === 'projet')
    .slice(0, 3)

  if (!projets.length) return null

  return (
    <div className="home-section">
      <div className="home-section__header">
        <span className="home-section__title">Projets en cours</span>
        <button
          className="home-section__link"
          onClick={() => navigate('my-blocs')}
        >
          Voir tout →
        </button>
      </div>
      <div className="projets-list">
        {projets.map((bloc) => (
          <button
            key={bloc.id}
            className="projet-item"
            style={{ '--hold-color': '#ff9f0a' }}
            onClick={() => navigate('bloc-detail', { blocId: bloc.id })}
          >
            <span
              className="projet-item__dot"
              style={{ background: `${getLevelColor(bloc.level)}` }}
            />
            <div className="projet-item__body">
              <span className="projet-item__name">{bloc.name}</span>
              <span className="projet-item__meta">
                Secteur {bloc.sector} · {bloc.level}
              </span>
            </div>
            <span className="projet-item__level" style={{ color: getLevelColor(bloc.level) }}>
              {bloc.level}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ── Dernier bloc réalisé ── */
function LastAchievement({ blocs, statuses }) {
  const done = blocs.filter(
    (b) => b.status === 'actif' && statuses[b.id] === 'realise'
  )
  if (!done.length) return null
  const last = done[done.length - 1]

  return (
    <div className="home-achievement">
      <span className="home-achievement__emoji">🏆</span>
      <div className="home-achievement__text">
        <span className="home-achievement__label">Dernier réalisé</span>
        <span className="home-achievement__name">{last.name}</span>
      </div>
      <span
        className="home-achievement__level"
        style={{ color: getLevelColor(last.level) }}
      >
        {last.level}
      </span>
    </div>
  )
}

/* ══ Page principale ══ */
export default function HomePage() {
  const {
    currentUser,
    gymBlocs,
    gyms,
    selectedGym,
    selectGym,
    userBlocStatuses,
    navigate,
  } = useApp()

  const [showGymPicker, setShowGymPicker] = useState(false)

  const statuses    = userBlocStatuses[currentUser?.id] || {}
  const activeBlocs = gymBlocs.filter((b) => b.status === 'actif')

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Bonjour'
    if (h < 18) return 'Bon après-midi'
    return 'Bonsoir'
  }

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  return (
    <div className="page">
      {/* Header */}
      <header className="app-header">
        <div className="header-left" />
        <div className="home-header-center">
          <span className="home-greeting">{greeting()}, {currentUser?.name.split(' ')[0]} 👋</span>
          <span className="home-date">{today}</span>
        </div>
        <div className="header-right" />
      </header>

      <div className="page-content">
        {/* Salle */}
        <GymCard gym={selectedGym} onChangeClick={() => setShowGymPicker(true)} />

        {/* Stats grimpeur */}
        <ClimberStats blocs={activeBlocs} statuses={statuses} />

        {/* Dernier réalisé */}
        <LastAchievement blocs={activeBlocs} statuses={statuses} />

        {/* Projets */}
        <ProjetsList blocs={activeBlocs} statuses={statuses} navigate={navigate} />

        {/* CTA */}
        <button
          className="home-cta"
          onClick={() => navigate('climber-home')}
        >
          Explorer les blocs →
        </button>
      </div>

      {/* Gym Picker sheet */}
      {showGymPicker && (
        <GymPicker
          gyms={gyms}
          selectedGym={selectedGym}
          onSelect={selectGym}
          onClose={() => setShowGymPicker(false)}
        />
      )}
    </div>
  )
}
