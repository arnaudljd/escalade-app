import StatusBadge from './StatusBadge'
import { getLevelColor, getColorDot } from '../data/mockData'

export default function BlocCard({ bloc, userStatus, onClick, rightAction }) {
  const isRetired = bloc.status === 'retiré'

  return (
    <div
      className={`bloc-card ${isRetired ? 'bloc-card--retired' : ''}`}
      style={{ '--hold-color': getColorDot(bloc.color) }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      <div className="bloc-card__dot">
        <span
          className="color-dot"
          style={{ background: getColorDot(bloc.color) }}
          title={bloc.color}
        />
      </div>

      <div className="bloc-card__body">
        <div className="bloc-card__top">
          <span className={`bloc-name ${isRetired ? 'bloc-name--retired' : ''}`}>
            {bloc.name}
          </span>
        </div>
        <div className="bloc-card__meta">
          <span className="sector-badge">{bloc.sector}</span>
          <span
            className="level-badge"
            style={{
              color: getLevelColor(bloc.level),
              border: `1px solid ${getLevelColor(bloc.level)}40`,
              background: `${getLevelColor(bloc.level)}18`,
            }}
          >
            {bloc.level}
          </span>
          {bloc.style && (
            <span className="style-chip">{bloc.style}</span>
          )}
          {userStatus && <StatusBadge status={userStatus} />}
          {!userStatus && isRetired && <StatusBadge status="retiré" />}
        </div>
      </div>

      <div className="bloc-card__right" onClick={(e) => e.stopPropagation()}>
        {bloc.communityStats && (
          <span className="community-count">{bloc.communityStats.realise} ✓</span>
        )}
        {rightAction || <span className="chevron">›</span>}
      </div>
    </div>
  )
}
