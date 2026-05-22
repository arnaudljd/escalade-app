/**
 * GymFloorPlan — plan interactif d'une salle
 * Props :
 *   gym          — objet gym avec floorPlan (zones, viewBox, entrance)
 *   gymBlocs     — blocs actifs de la salle
 *   statuses     — { [blocId]: 'realise'|'projet'|'a_faire'|null }
 *   activeSector — secteur sélectionné (string ou null)
 *   onSectorClick — (sector: string) => void  (null pour désélectionner)
 */

/* Couleur de remplissage d'un secteur selon le taux de réalisation */
function sectorFill(pct, isActive) {
  if (isActive) return { fill: '#ff6b4022', stroke: '#ff6b40', strokeW: 1.2 }
  if (pct >= 100) return { fill: '#30d15820', stroke: '#30d15880', strokeW: 0.8 }
  if (pct >= 50)  return { fill: '#ff9f0a14', stroke: '#ff9f0a60', strokeW: 0.8 }
  if (pct > 0)    return { fill: '#30b0de14', stroke: '#30b0de55', strokeW: 0.8 }
  return           { fill: '#ffffff06',  stroke: '#ffffff18', strokeW: 0.6 }
}

export default function GymFloorPlan({ gym, gymBlocs, statuses, activeSector, onSectorClick }) {
  if (!gym?.floorPlan) return null

  const { viewBox, zones, entrance } = gym.floorPlan
  const active = gymBlocs.filter((b) => b.status === 'actif')

  return (
    <div className="floor-plan-wrap">
      <svg
        className="floor-plan-svg"
        viewBox={viewBox}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* ── Fond salle ── */}
        <rect
          x="0" y="0"
          width="100" height="70"
          rx="2"
          fill="#111115"
          stroke="#ffffff14"
          strokeWidth="0.5"
        />

        {/* ── Hachures décoratives (murs) ── */}
        <defs>
          <pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="4" stroke="#ffffff08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100" height="70" rx="2" fill="url(#hatch)" />

        {/* ── Zones secteurs ── */}
        {zones.map((zone) => {
          const sectorBlocs = active.filter((b) => b.sector === zone.sector)
          const done        = sectorBlocs.filter((b) => statuses[b.id] === 'realise').length
          const total       = sectorBlocs.length
          const pct         = total > 0 ? Math.round((done / total) * 100) : 0
          const isActive    = activeSector === zone.sector
          const style       = sectorFill(pct, isActive)

          const cx = zone.x + zone.w / 2
          const cy = zone.y + zone.h / 2

          return (
            <g
              key={zone.sector}
              className="floor-plan-zone"
              onClick={() => onSectorClick(isActive ? null : zone.sector)}
              style={{ cursor: 'pointer' }}
            >
              {/* Fond coloré */}
              <rect
                x={zone.x} y={zone.y}
                width={zone.w} height={zone.h}
                rx="1.5"
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth={style.strokeW}
              />

              {/* Barre de progression en bas de la zone */}
              {total > 0 && (
                <>
                  <rect
                    x={zone.x + 1} y={zone.y + zone.h - 3}
                    width={zone.w - 2} height="2"
                    rx="1"
                    fill="#ffffff10"
                  />
                  <rect
                    x={zone.x + 1} y={zone.y + zone.h - 3}
                    width={Math.max(0, (zone.w - 2) * pct / 100)} height="2"
                    rx="1"
                    fill={
                      pct >= 100 ? '#30d158' :
                      pct >= 50  ? '#ff9f0a' :
                      pct > 0    ? '#30b0de' : '#ffffff30'
                    }
                  />
                </>
              )}

              {/* Lettre du secteur */}
              <text
                x={cx} y={cy - 3}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                fill={isActive ? '#ff6b40' : '#ffffffcc'}
                style={{ userSelect: 'none' }}
              >
                {zone.sector}
              </text>

              {/* Nom du type de mur */}
              <text
                x={cx} y={cy + 5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="3.5"
                fontFamily="Inter, sans-serif"
                fill={isActive ? '#ff6b4099' : '#ffffff44'}
                style={{ userSelect: 'none' }}
              >
                {zone.name}
              </text>

              {/* Badge compteur blocs */}
              {total > 0 && (
                <text
                  x={zone.x + zone.w - 3.5} y={zone.y + 4.5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="3"
                  fontFamily="Inter, sans-serif"
                  fill="#ffffff55"
                  style={{ userSelect: 'none' }}
                >
                  {done}/{total}
                </text>
              )}
            </g>
          )
        })}

        {/* ── Indicateur d'entrée ── */}
        {entrance && (
          <g>
            {/* Flèche */}
            <polygon
              points={`${entrance.x},${entrance.y - 1} ${entrance.x - 2.5},${entrance.y + 2} ${entrance.x + 2.5},${entrance.y + 2}`}
              fill="#ffffff33"
            />
            <text
              x={entrance.x} y={entrance.y + 5}
              textAnchor="middle"
              fontSize="3"
              fontFamily="Inter, sans-serif"
              fill="#ffffff33"
              style={{ userSelect: 'none' }}
            >
              {entrance.label}
            </text>
          </g>
        )}
      </svg>

      {/* ── Légende ── */}
      <div className="floor-plan-legend">
        <span className="fpl-item"><span className="fpl-dot fpl-dot--ok" />Réalisé</span>
        <span className="fpl-item"><span className="fpl-dot fpl-dot--warn" />En cours</span>
        <span className="fpl-item"><span className="fpl-dot fpl-dot--muted" />Non débuté</span>
        {activeSector && (
          <button className="fpl-clear" onClick={() => onSectorClick(null)}>
            Secteur {activeSector} ✕
          </button>
        )}
      </div>
    </div>
  )
}
