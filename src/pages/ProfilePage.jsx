import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import GymFloorPlan from '../components/GymFloorPlan'
import { getLevelColor, getLevelLabel } from '../data/mockData'

/* ─── Helpers ─── */
function avgLevelNum(blocs, statuses) {
  const done = blocs.filter(
    (b) => b.status === 'actif' && statuses[b.id] === 'realise'
  )
  if (!done.length) return null
  return done.reduce((s, b) => s + parseFloat(b.level), 0) / done.length
}

function formatLevel(avg) {
  if (!avg) return null
  const base = Math.floor(avg)
  const frac = avg - base
  return frac < 0.33 ? `${base}a` : frac < 0.67 ? `${base}b` : `${base}c`
}

const LEVEL_BANDS = [
  { label: 'Facile',        min: 0,   max: 4,   color: '#34c759' },
  { label: 'Intermédiaire', min: 4.01, max: 5,  color: '#30b0de' },
  { label: 'Avancé',        min: 5.01, max: 6,  color: '#ff9f0a' },
  { label: 'Expert',        min: 6.01, max: 99, color: '#ff6b40' },
]

/* ─── Badge definitions ─── */
function computeBadges(blocs, statuses, nbSectors = 4) {
  const active  = blocs.filter((b) => b.status === 'actif')
  const done    = active.filter((b) => statuses[b.id] === 'realise')
  const projets = active.filter((b) => statuses[b.id] === 'projet')
  const touched = active.filter((b) => statuses[b.id])
  const sectors = [...new Set(done.map((b) => b.sector))]
  const maxDone = done.reduce((m, b) => Math.max(m, parseFloat(b.level)), 0)

  return [
    {
      id: 'first_touch',
      emoji: '🧗',
      label: 'Premier pas',
      desc: 'Ton premier bloc marqué',
      earned: touched.length >= 1,
    },
    {
      id: 'first_done',
      emoji: '✅',
      label: 'Première réussite',
      desc: 'Ton premier bloc réalisé',
      earned: done.length >= 1,
    },
    {
      id: 'five_done',
      emoji: '🔥',
      label: 'En feu',
      desc: '5 blocs réalisés',
      earned: done.length >= 5,
    },
    {
      id: 'ten_done',
      emoji: '💎',
      label: 'Diamant',
      desc: '10 blocs réalisés',
      earned: done.length >= 10,
    },
    {
      id: 'first_6a',
      emoji: '⚡',
      label: 'Passe au 6',
      desc: 'Réaliser un bloc 6a ou plus',
      earned: done.some((b) => parseFloat(b.level) >= 6),
    },
    {
      id: 'first_7a',
      emoji: '🏆',
      label: 'Grimpeur expert',
      desc: 'Réaliser un bloc 7a ou plus',
      earned: done.some((b) => parseFloat(b.level) >= 7),
    },
    {
      id: 'all_sectors',
      emoji: '🗺',
      label: 'Explorateur',
      desc: 'Réaliser dans tous les secteurs',
      earned: sectors.length >= nbSectors,
    },
    {
      id: 'three_projets',
      emoji: '🎯',
      label: 'Chasseur',
      desc: '3 projets en cours',
      earned: projets.length >= 3,
    },
    {
      id: 'multi_level',
      emoji: '🌈',
      label: 'Touche-à-tout',
      desc: 'Blocs de 3 niveaux différents réalisés',
      earned: (() => {
        const bands = new Set(done.map((b) => {
          const n = parseFloat(b.level)
          if (n <= 4) return 'facile'
          if (n <= 5) return 'inter'
          if (n <= 6) return 'avance'
          return 'expert'
        }))
        return bands.size >= 3
      })(),
    },
  ]
}

/* ─── Components ─── */

function HeroCard({ user, gym, levelLabel, level, totalDone }) {
  return (
    <div className="profile-hero">
      <div className="profile-hero__avatar">{user.avatar}</div>
      <div className="profile-hero__info">
        <h1 className="profile-hero__name">{user.name}</h1>
        <div className="profile-hero__meta">
          {gym && <span className="profile-hero__gym">{gym.emoji} {gym.name}</span>}
        </div>
        {level && (
          <span
            className="profile-hero__level"
            style={{ color: getLevelColor(level), background: `${getLevelColor(level)}18`, border: `1px solid ${getLevelColor(level)}30` }}
          >
            {levelLabel} · {level}
          </span>
        )}
      </div>
      <div className="profile-hero__count">
        <span className="profile-hero__count-value">{totalDone}</span>
        <span className="profile-hero__count-label">blocs</span>
      </div>
    </div>
  )
}

function QuickStats({ done, projet, a_faire, blocs }) {
  const total = blocs.filter((b) => b.status === 'actif').length
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="profile-quick-stats">
      <div className="pqs-item">
        <span className="pqs-value" style={{ color: 'var(--ok)' }}>{done}</span>
        <span className="pqs-label">Réalisés</span>
      </div>
      <div className="pqs-sep" />
      <div className="pqs-item">
        <span className="pqs-value" style={{ color: 'var(--warn)' }}>{projet}</span>
        <span className="pqs-label">Projets</span>
      </div>
      <div className="pqs-sep" />
      <div className="pqs-item">
        <span className="pqs-value" style={{ color: 'var(--text-2)' }}>{a_faire}</span>
        <span className="pqs-label">À faire</span>
      </div>
      <div className="pqs-sep" />
      <div className="pqs-item">
        <span className="pqs-value" style={{ color: 'var(--accent)' }}>{pct}%</span>
        <span className="pqs-label">Complété</span>
      </div>
    </div>
  )
}

function LevelDistribution({ blocs, statuses }) {
  const active = blocs.filter((b) => b.status === 'actif')

  return (
    <div className="profile-section">
      <span className="profile-section__title">Progression par niveau</span>
      <div className="level-bars">
        {LEVEL_BANDS.map((band) => {
          const total  = active.filter((b) => parseFloat(b.level) > band.min && parseFloat(b.level) <= band.max).length
          const done   = active.filter(
            (b) => parseFloat(b.level) > band.min && parseFloat(b.level) <= band.max && statuses[b.id] === 'realise'
          ).length
          const pct    = total > 0 ? Math.round((done / total) * 100) : 0

          return (
            <div key={band.label} className="level-bar-row">
              <span className="level-bar-row__label" style={{ color: band.color }}>{band.label}</span>
              <div className="level-bar-row__track">
                <div
                  className="level-bar-row__fill"
                  style={{ width: `${pct}%`, background: band.color }}
                />
              </div>
              <span className="level-bar-row__count">{done}/{total}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SectorMap({ blocs, statuses, gym }) {
  const active  = blocs.filter((b) => b.status === 'actif')
  const sectors = gym?.sectors || ['A', 'B', 'C', 'D']

  return (
    <div className="profile-section">
      <span className="profile-section__title">Plan · {gym?.name}</span>

      {/* Plan visuel SVG */}
      <GymFloorPlan
        gym={gym}
        gymBlocs={active}
        statuses={statuses}
        activeSector={null}
        onSectorClick={() => {}}
      />

      {/* Mini-stats par secteur */}
      <div className="sector-grid">
        {sectors.map((s) => {
          const total = active.filter((b) => b.sector === s).length
          const done  = active.filter((b) => b.sector === s && statuses[b.id] === 'realise').length
          const pct   = total > 0 ? Math.round((done / total) * 100) : 0
          const color = pct >= 75 ? 'var(--ok)' : pct >= 40 ? 'var(--warn)' : pct > 0 ? 'var(--accent)' : 'var(--text-3)'

          return (
            <div key={s} className="sector-tile" style={{ '--sector-pct': `${pct}%`, '--sector-color': color }}>
              <span className="sector-tile__letter">{s}</span>
              <span className="sector-tile__pct" style={{ color }}>{pct}%</span>
              <div className="sector-tile__bar">
                <div className="sector-tile__fill" style={{ height: `${pct}%`, background: color }} />
              </div>
              <span className="sector-tile__sub">{done}/{total}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Trophees({ badges }) {
  const earned = badges.filter((b) => b.earned)
  const locked = badges.filter((b) => !b.earned)

  return (
    <div className="profile-section">
      <div className="profile-section__row">
        <span className="profile-section__title">Trophées</span>
        <span className="profile-section__sub">{earned.length}/{badges.length}</span>
      </div>
      <div className="trophees-grid">
        {[...earned, ...locked].map((badge) => (
          <div
            key={badge.id}
            className={`trophy-item ${badge.earned ? '' : 'trophy-item--locked'}`}
            title={badge.desc}
          >
            <span className="trophy-item__emoji">{badge.emoji}</span>
            <span className="trophy-item__label">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecentActivity({ blocs, statuses, navigate }) {
  const active  = blocs.filter((b) => b.status === 'actif')
  const done    = active.filter((b) => statuses[b.id] === 'realise').slice(-5).reverse()

  if (!done.length) return null

  return (
    <div className="profile-section">
      <span className="profile-section__title">Derniers réalisés</span>
      <div className="activity-list">
        {done.map((bloc) => (
          <button
            key={bloc.id}
            className="activity-item"
            onClick={() => navigate('bloc-detail', { blocId: bloc.id })}
          >
            <span
              className="activity-item__dot"
              style={{ background: getLevelColor(bloc.level) }}
            />
            <div className="activity-item__body">
              <span className="activity-item__name">{bloc.name}</span>
              <span className="activity-item__meta">Secteur {bloc.sector}</span>
            </div>
            <span
              className="activity-item__level"
              style={{ color: getLevelColor(bloc.level) }}
            >
              {bloc.level}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ══ Page principale ══ */
export default function ProfilePage() {
  const { currentUser, gymBlocs, selectedGym, userBlocStatuses, logout, navigate } = useApp()

  const statuses = userBlocStatuses[currentUser?.id] || {}
  const active   = gymBlocs.filter((b) => b.status === 'actif')

  const done    = active.filter((b) => statuses[b.id] === 'realise')
  const projet  = active.filter((b) => statuses[b.id] === 'projet')
  const a_faire = active.filter((b) => statuses[b.id] === 'a_faire')

  const avgNum   = avgLevelNum(active, statuses)
  const level    = formatLevel(avgNum)
  const levelLbl = avgNum ? getLevelLabel(formatLevel(avgNum)) : null
  const badges   = computeBadges(active, statuses, selectedGym?.sectors?.length || 4)

  return (
    <div className="page">
      <Header
        title="Mon profil"
        onBack={() => navigate('home')}
      />
      <div className="page-content">

        {/* Hero */}
        <HeroCard
          user={currentUser}
          gym={selectedGym}
          level={level}
          levelLabel={levelLbl}
          totalDone={done.length}
        />

        {/* Stats rapides */}
        <QuickStats
          done={done.length}
          projet={projet.length}
          a_faire={a_faire.length}
          blocs={gymBlocs}
        />

        {/* Distribution niveaux */}
        <LevelDistribution blocs={active} statuses={statuses} />

        {/* Secteurs */}
        <SectorMap blocs={active} statuses={statuses} gym={selectedGym} />

        {/* Trophées */}
        <Trophees badges={badges} />

        {/* Activité récente */}
        <RecentActivity blocs={active} statuses={statuses} navigate={navigate} />

        {/* Déconnexion */}
        <div className="profile-actions">
          <button
            className="btn btn--ghost btn--full"
            onClick={() => navigate('home')}
          >
            ← Retour à l'accueil
          </button>
          <button
            className="btn btn--danger btn--full"
            onClick={() => { logout(); navigate('login') }}
          >
            Se déconnecter
          </button>
        </div>

      </div>
    </div>
  )
}
