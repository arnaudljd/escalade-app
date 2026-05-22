/**
 * GymFloorPlan — plan 2D architectural de la salle d'escalade
 * Chaque salle a sa propre géométrie (polygones, cloisons, surfaces grimpantes).
 */

/* ── Hachures perpendiculaires indiquant une surface d'escalade ── */
function climbTicks(x1, y1, x2, y2, cx, cy, tickLen = 4.5) {
  const dx = x2 - x1, dy = y2 - y1
  const segLen = Math.hypot(dx, dy)
  if (segLen < 1) return ''
  const count = Math.max(3, Math.floor(segLen / 11))
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const td = Math.hypot(cx - mx, cy - my)
  const tx = td > 0 ? (cx - mx) / td * tickLen : 0
  const ty = td > 0 ? (cy - my) / td * tickLen : 0
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 0.55) / count
    const px = x1 + dx * t, py = y1 + dy * t
    return `M${px.toFixed(1)},${py.toFixed(1)} l${tx.toFixed(1)},${ty.toFixed(1)}`
  }).join(' ')
}

function statusFill(pct, isActive) {
  if (isActive)   return 'rgba(255,107,64,0.18)'
  if (pct >= 100) return 'rgba(48,209,88,0.15)'
  if (pct >= 50)  return 'rgba(255,159,10,0.13)'
  if (pct > 0)    return 'rgba(48,176,222,0.11)'
  return 'rgba(255,255,255,0.035)'
}
function statusColor(pct, isActive) {
  if (isActive)   return '#ff6b40'
  if (pct >= 100) return '#30d158'
  if (pct >= 50)  return '#ff9f0a'
  if (pct > 0)    return '#30b0de'
  return null
}

/* ══════════════════════════════════════════════════════════
   GÉOMÉTRIES DES SALLES
   viewBox 0 0 244 158 pour toutes
   poly : string de points SVG
   climbFaces : [[x1,y1,x2,y2], ...] — faces grimpantes du secteur
   specials : zones non-grimpantes (accueil, vestiaires…)
   walls : [[x1,y1,x2,y2]] — cloisons intérieures
   entrance : {x, y, width}
══════════════════════════════════════════════════════════ */
const PLANS = {

  /* ─── Arkose Nation ─────────────────────────────────────────
     4 secteurs (A Dalle / B Déversant / C Dièdre / D Arête)
     Aile service sur la droite (accueil + vestiaires)
  ─────────────────────────────────────────────────────────── */
  gym1: {
    viewBox: '0 0 244 158',
    outer: '8,8 200,8 200,22 236,22 236,150 8,150',
    walls: [
      [104, 8,  104, 82],   // A / B
      [8,   82, 200, 82],   // haut / bas
      [52,  82,  52, 150],  // C / D
      [200, 22, 200, 150],  // principal / service
      [200, 82, 236, 82],   // accueil / vestiaires
    ],
    sectors: [
      {
        id: 'A', name: 'Dalle',
        poly: '8,8 104,8 104,82 8,82',
        cx: 56, cy: 45,
        climbFaces: [[8,8,104,8],[8,8,8,82]],
      },
      {
        id: 'B', name: 'Déversant',
        poly: '104,8 200,8 200,82 104,82',
        cx: 152, cy: 45,
        climbFaces: [[104,8,200,8],[200,8,200,82]],
      },
      {
        id: 'C', name: 'Dièdre',
        poly: '8,82 52,82 52,150 8,150',
        cx: 30, cy: 116,
        climbFaces: [[8,82,8,150],[8,150,52,150]],
      },
      {
        id: 'D', name: 'Arête',
        poly: '52,82 200,82 200,150 52,150',
        cx: 126, cy: 116,
        climbFaces: [[200,82,200,150],[52,150,200,150]],
      },
    ],
    specials: [
      { poly: '200,22 236,22 236,82 200,82',   label: 'Accueil',    cx: 218, cy: 52  },
      { poly: '200,82 236,82 236,150 200,150',  label: 'Vestiaires', cx: 218, cy: 116, rotate: -90 },
    ],
    entrance: { x: 126, y: 150, width: 34 },
  },

  /* ─── Block'Out Croissy ─────────────────────────────────────
     3 secteurs en travées parallèles avec façade inclinée
  ─────────────────────────────────────────────────────────── */
  gym2: {
    viewBox: '0 0 244 158',
    outer: '8,22 48,8 196,8 236,22 236,150 8,150',
    walls: [
      [86,  8,  86, 150],
      [164, 8, 164, 150],
    ],
    sectors: [
      {
        id: 'A', name: 'Mur Bloc',
        poly: '8,22 48,8 86,8 86,150 8,150',
        cx: 47, cy: 80,
        climbFaces: [[8,22,48,8],[48,8,86,8],[8,22,8,150]],
      },
      {
        id: 'B', name: 'Déversant',
        poly: '86,8 164,8 164,150 86,150',
        cx: 125, cy: 79,
        climbFaces: [[86,8,164,8],[86,8,86,150],[164,8,164,150]],
      },
      {
        id: 'C', name: 'Toit',
        poly: '164,8 196,8 236,22 236,150 164,150',
        cx: 197, cy: 80,
        climbFaces: [[164,8,196,8],[196,8,236,22],[236,22,236,150]],
      },
    ],
    specials: [],
    entrance: { x: 125, y: 150, width: 32 },
  },

  /* ─── Vertical'Art Pigalle ──────────────────────────────────
     5 secteurs : A grande cave à gauche, B/C/D/E sur la droite
  ─────────────────────────────────────────────────────────── */
  gym3: {
    viewBox: '0 0 244 158',
    outer: '8,8 236,8 236,150 8,150',
    walls: [
      [74,  8,  74, 150],   // A / droite
      [74, 76, 236, 76],    // haut/bas droite
      [158, 8, 158,  76],   // B / C
      [158, 76, 158, 150],  // D / E
    ],
    sectors: [
      {
        id: 'A', name: 'Cave',
        poly: '8,8 74,8 74,150 8,150',
        cx: 41, cy: 79,
        climbFaces: [[8,8,74,8],[8,8,8,150],[8,150,74,150]],
      },
      {
        id: 'B', name: 'Dalle',
        poly: '74,8 158,8 158,76 74,76',
        cx: 116, cy: 42,
        climbFaces: [[74,8,158,8],[158,8,158,76]],
      },
      {
        id: 'C', name: 'Arête',
        poly: '158,8 236,8 236,76 158,76',
        cx: 197, cy: 42,
        climbFaces: [[158,8,236,8],[236,8,236,76]],
      },
      {
        id: 'D', name: 'Déversant',
        poly: '74,76 158,76 158,150 74,150',
        cx: 116, cy: 113,
        climbFaces: [[74,76,74,150],[74,150,158,150]],
      },
      {
        id: 'E', name: 'Toit Expert',
        poly: '158,76 236,76 236,150 158,150',
        cx: 197, cy: 113,
        climbFaces: [[236,76,236,150],[158,150,236,150]],
      },
    ],
    specials: [],
    entrance: { x: 155, y: 150, width: 30 },
  },

  /* ─── Climb Up Bordeaux ─────────────────────────────────────
     4 secteurs, bas de bâtiment avec coins biseautés
  ─────────────────────────────────────────────────────────── */
  gym4: {
    viewBox: '0 0 244 158',
    outer: '8,8 236,8 236,132 200,150 44,150 8,132',
    walls: [
      [122, 8,  122, 150],  // gauche / droite
      [8,  80,  236,  80],  // haut / bas
    ],
    sectors: [
      {
        id: 'A', name: 'Initiation',
        poly: '8,8 122,8 122,80 8,80',
        cx: 65, cy: 44,
        climbFaces: [[8,8,122,8],[8,8,8,80]],
      },
      {
        id: 'B', name: 'Compétition',
        poly: '122,8 236,8 236,80 122,80',
        cx: 179, cy: 44,
        climbFaces: [[122,8,236,8],[236,8,236,80]],
      },
      {
        id: 'C', name: 'Traverse',
        poly: '8,80 122,80 122,150 44,150 8,132',
        cx: 63, cy: 112,
        climbFaces: [[8,80,8,132],[8,132,44,150],[44,150,122,150]],
      },
      {
        id: 'D', name: 'Bloc Noir',
        poly: '122,80 236,80 236,132 200,150 122,150',
        cx: 180, cy: 112,
        climbFaces: [[236,80,236,132],[236,132,200,150],[122,150,200,150]],
      },
    ],
    specials: [],
    entrance: { x: 122, y: 150, width: 38 },
  },
}

/* ══ Composant ══════════════════════════════════════════════ */
export default function GymFloorPlan({ gym, gymBlocs, statuses, activeSector, onSectorClick }) {
  const plan = PLANS[gym?.id]
  if (!plan) return null

  const active = gymBlocs.filter((b) => b.status === 'actif')

  const sStats = (id) => {
    const bs = active.filter((b) => b.sector === id)
    const done = bs.filter((b) => statuses[b.id] === 'realise').length
    return { total: bs.length, done, pct: bs.length ? Math.round(done / bs.length * 100) : 0 }
  }

  return (
    <div className="floor-plan-wrap">
      <svg
        className="floor-plan-svg"
        viewBox={plan.viewBox}
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`fp-grid-${gym.id}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M14,0 L0,0 0,14" fill="none" stroke="rgba(255,255,255,0.028)" strokeWidth="0.5" />
          </pattern>
        </defs>

        {/* Plancher */}
        <polygon points={plan.outer} fill={`url(#fp-grid-${gym.id})`} />

        {/* Zones spéciales */}
        {plan.specials.map((sp, i) => (
          <g key={i}>
            <polygon points={sp.poly} fill="rgba(20,30,55,0.55)" />
            <text
              x={sp.cx} y={sp.cy}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="4.5" fill="rgba(255,255,255,0.28)"
              fontFamily="Inter,sans-serif"
              style={{ userSelect: 'none' }}
              transform={sp.rotate ? `rotate(${sp.rotate},${sp.cx},${sp.cy})` : undefined}
            >
              {sp.label}
            </text>
          </g>
        ))}

        {/* Secteurs */}
        {plan.sectors.map((s) => {
          const { pct, done, total } = sStats(s.id)
          const isActive = activeSector === s.id
          const color = statusColor(pct, isActive)

          return (
            <g
              key={s.id}
              onClick={() => onSectorClick(isActive ? null : s.id)}
              style={{ cursor: 'pointer' }}
            >
              {/* Remplissage */}
              <polygon
                points={s.poly}
                fill={statusFill(pct, isActive)}
              />

              {/* Surfaces grimpantes */}
              {s.climbFaces.map(([cx1, cy1, cx2, cy2], j) => (
                <g key={j}>
                  <line
                    x1={cx1} y1={cy1} x2={cx2} y2={cy2}
                    stroke={color || 'rgba(255,255,255,0.28)'}
                    strokeWidth={color ? 2 : 1.1}
                    strokeLinecap="square"
                  />
                  <path
                    d={climbTicks(cx1, cy1, cx2, cy2, s.cx, s.cy)}
                    stroke={color || 'rgba(255,255,255,0.18)'}
                    strokeWidth={color ? 0.85 : 0.55}
                    fill="none"
                  />
                </g>
              ))}

              {/* Lettre secteur */}
              <text
                x={s.cx} y={s.cy - 7}
                textAnchor="middle" dominantBaseline="middle"
                fontSize="15" fontWeight="700" fontFamily="Inter,sans-serif"
                fill={color || 'rgba(255,255,255,0.8)'}
                style={{ userSelect: 'none' }}
              >
                {s.id}
              </text>

              {/* Nom du mur */}
              <text
                x={s.cx} y={s.cy + 7}
                textAnchor="middle" dominantBaseline="middle"
                fontSize="4.5" fontFamily="Inter,sans-serif"
                fill={color ? `${color}99` : 'rgba(255,255,255,0.38)'}
                style={{ userSelect: 'none' }}
              >
                {s.name}
              </text>

              {/* Compteur */}
              {total > 0 && (
                <text
                  x={s.cx} y={s.cy + 17}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize="3.8" fontFamily="Inter,sans-serif"
                  fill={color ? `${color}aa` : 'rgba(255,255,255,0.3)'}
                  style={{ userSelect: 'none' }}
                >
                  {done}/{total}
                </text>
              )}
            </g>
          )
        })}

        {/* Murs extérieurs */}
        <polygon
          points={plan.outer}
          fill="none"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="2"
          strokeLinejoin="miter"
        />

        {/* Cloisons intérieures */}
        {plan.walls.map(([x1, y1, x2, y2], i) => (
          <line
            key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="0.9"
          />
        ))}

        {/* Symbole entrée */}
        {plan.entrance && (() => {
          const { x, y, width: w } = plan.entrance
          const hw = w / 2
          return (
            <g>
              {/* Effacement du mur */}
              <line x1={x - hw} y1={y} x2={x + hw} y2={y}
                stroke="#0d0d12" strokeWidth="5"
              />
              {/* Montants de porte */}
              <line x1={x - hw} y1={y - 2} x2={x - hw} y2={y + 3}
                stroke="rgba(255,255,255,0.7)" strokeWidth="1.2"
              />
              <line x1={x + hw} y1={y - 2} x2={x + hw} y2={y + 3}
                stroke="rgba(255,255,255,0.7)" strokeWidth="1.2"
              />
              {/* Arc de porte */}
              <path
                d={`M${x - hw},${y} L${x - hw},${y - 10} A${hw},${hw} 0 0,1 ${x + hw},${y}`}
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.7"
                strokeDasharray="2.5,1.5"
              />
              {/* Label */}
              <text
                x={x} y={y + 9}
                textAnchor="middle"
                fontSize="3.8"
                fill="rgba(255,255,255,0.38)"
                fontFamily="Inter,sans-serif"
                style={{ userSelect: 'none' }}
              >
                ENTRÉE
              </text>
            </g>
          )
        })()}
      </svg>

      {/* Légende */}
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
