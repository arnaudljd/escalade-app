import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import { getLevelColor, getColorDot } from '../data/mockData'

const STATUS_OPTIONS = [
  { key: 'a_faire', label: 'À faire', color: 'var(--text-2)' },
  { key: 'projet',  label: 'Projet',  color: 'var(--warn)' },
  { key: 'realise', label: 'Réalisé ✓', color: 'var(--ok)' },
]

export default function BlocDetail({ blocId }) {
  const { blocs, currentUser, navigate, getUserStatusForBloc, updateBlocStatus } = useApp()
  const [flash, setFlash] = useState(null)

  const bloc = blocs.find((b) => b.id === blocId)
  if (!bloc) {
    return (
      <div className="page">
        <Header title="Introuvable" onBack={() => navigate('climber-home')} />
        <div className="page-content">
          <div className="empty-state">
            <span className="empty-state__icon">🔍</span>
            <p>Ce bloc n&apos;existe pas</p>
          </div>
        </div>
      </div>
    )
  }

  const userStatus = getUserStatusForBloc(blocId)
  const isStaff = currentUser?.role === 'staff'

  const handleStatusChange = (newStatus) => {
    updateBlocStatus(blocId, newStatus)
    setFlash(newStatus)
    setTimeout(() => setFlash(null), 1000)
  }

  const formattedDate = new Date(bloc.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="page">
      <Header
        title={bloc.name}
        onBack={() => navigate('climber-home')}
      />
      <div className="page-content">
        <div className={`bloc-detail-card card ${flash ? 'bloc-detail-card--flash' : ''}`}>
          <div className="bloc-detail-header">
            <span
              className="color-dot color-dot--large"
              style={{ background: getColorDot(bloc.color) }}
            />
            <div className="bloc-detail-info">
              <span className="bloc-detail-color">{bloc.color}</span>
              <div className="bloc-detail-badges">
                <span className="sector-badge sector-badge--large">{bloc.sector}</span>
                <span
                  className="level-badge level-badge--large"
                  style={{
                    color: getLevelColor(bloc.level),
                    border: `1px solid ${getLevelColor(bloc.level)}`,
                    background: `${getLevelColor(bloc.level)}22`,
                  }}
                >
                  Niveau {bloc.level}
                </span>
              </div>
            </div>
          </div>

          <div className="bloc-detail-meta">
            <span className="meta-item">📅 Posé le {formattedDate}</span>
            {bloc.status === 'retiré' && (
              <span className="meta-item" style={{ color: 'var(--ko)' }}>
                ⚠️ Ce bloc est retiré
              </span>
            )}
          </div>

          {bloc.demoVideo && (
            <a
              href={bloc.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary demo-btn"
            >
              🎬 Voir la démo
            </a>
          )}
        </div>

        {bloc.communityStats && (
          <div className="card community-card">
            <div className="community-card__header">
              <span className="community-card__title">👥 Communauté</span>
              <span className="community-card__pct">
                {Math.round(bloc.communityStats.realise / (bloc.communityStats.realise + bloc.communityStats.projet + 20) * 100)}%
              </span>
            </div>
            <div className="community-bar">
              <div
                className="community-bar__fill"
                style={{ width: `${Math.round(bloc.communityStats.realise / (bloc.communityStats.realise + bloc.communityStats.projet + 20) * 100)}%` }}
              />
            </div>
            <div className="community-stats-row">
              <span style={{ color: 'var(--ok)' }}>
                {bloc.communityStats.realise} réalisé{bloc.communityStats.realise > 1 ? 's' : ''}
              </span>
              <span className="sep">·</span>
              <span style={{ color: 'var(--warn)' }}>{bloc.communityStats.projet} en projet</span>
            </div>
          </div>
        )}

        <div className="card bloc-info-card">
          {bloc.style && (
            <div className="bloc-info-row">
              <span>🎯 Style</span>
              <span className="style-tag">{bloc.style}</span>
            </div>
          )}
          {bloc.setter && (
            <div className="bloc-info-row">
              <span>🔧 Poseur</span>
              <span>{bloc.setter}</span>
            </div>
          )}
          {bloc.tips?.length > 0 && (
            <div className="bloc-tips">
              <span className="bloc-tips__title">💡 Astuces</span>
              {bloc.tips.map((tip, i) => (
                <p key={i} className="bloc-tips__item">· {tip}</p>
              ))}
            </div>
          )}
        </div>

        {!isStaff && (
          <div className="status-selector">
            <h3 className="status-selector__title">Mon statut</h3>
            <div className="status-buttons">
              {STATUS_OPTIONS.map((opt) => {
                const isActive = userStatus === opt.key || (!userStatus && opt.key === 'a_faire')
                return (
                  <button
                    key={opt.key}
                    className={`status-btn ${isActive ? 'status-btn--active' : ''}`}
                    style={
                      isActive
                        ? { background: opt.color, color: '#fff', borderColor: opt.color }
                        : { borderColor: opt.color, color: opt.color }
                    }
                    onClick={() => handleStatusChange(opt.key)}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
            {flash && (
              <p className="status-feedback" style={{ color: STATUS_OPTIONS.find(o => o.key === flash)?.color }}>
                Statut mis à jour !
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
