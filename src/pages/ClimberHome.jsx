import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import BlocCard from '../components/BlocCard'
import BlocFilters from '../components/BlocFilters'

function matchesLevel(level, filterKey) {
  const n = parseFloat(level)
  if (filterKey === 'easy') return n <= 4.9
  if (filterKey === 'mid') return n >= 5 && n < 6.5
  if (filterKey === 'hard') return n >= 6.5
  return true
}

export default function ClimberHome() {
  const { blocs, navigate, getUserStatusForBloc } = useApp()
  const [filters, setFilters] = useState({ sector: '', level: '', color: '', myStatus: '' })

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const filtered = blocs.filter((b) => {
    if (b.status === 'retiré') return false
    if (filters.sector && b.sector !== filters.sector) return false
    if (filters.level && !matchesLevel(b.level, filters.level)) return false
    if (filters.color && b.color !== filters.color) return false
    if (filters.myStatus) {
      const userStatus = getUserStatusForBloc(b.id)
      if (filters.myStatus !== (userStatus || 'a_faire')) return false
    }
    return true
  })

  return (
    <div className="page">
      <Header
        title="Les Blocs"
        rightAction={
          <span className="header-date">{today}</span>
        }
      />
      <div className="page-content">
        <BlocFilters filters={filters} onChange={setFilters} showMyStatus />
        <p className="count-label">
          {filtered.length} bloc{filtered.length !== 1 ? 's' : ''} disponible
          {filtered.length !== 1 ? 's' : ''}
        </p>
        <div className="bloc-list">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state__icon">🔍</span>
              <p>Aucun bloc ne correspond aux filtres</p>
              <button
                className="btn btn--ghost"
                onClick={() => setFilters({ sector: '', level: '', color: '', myStatus: '' })}
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            filtered.map((b) => (
              <BlocCard
                key={b.id}
                bloc={b}
                userStatus={getUserStatusForBloc(b.id)}
                onClick={() => navigate('bloc-detail', { blocId: b.id })}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
