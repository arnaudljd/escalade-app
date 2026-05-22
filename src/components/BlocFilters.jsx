const COLORS = ['Jaune', 'Rouge', 'Bleu', 'Vert', 'Orange', 'Violet', 'Blanc', 'Noir']
const SECTORS = ['A', 'B', 'C', 'D']

export default function BlocFilters({ filters, onChange, showMyStatus = false }) {
  const setFilter = (key, value) => {
    onChange({ ...filters, [key]: filters[key] === value ? '' : value })
  }

  return (
    <div className="filters-container">
      <div className="filters-row">
        <span className="filter-label">Secteur</span>
        <div className="filter-chips">
          {SECTORS.map((s) => (
            <button
              key={s}
              className={`chip ${filters.sector === s ? 'chip--active' : ''}`}
              onClick={() => setFilter('sector', s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="filters-row">
        <span className="filter-label">Niveau</span>
        <div className="filter-chips">
          {[
            { key: 'easy', label: 'Facile' },
            { key: 'mid', label: 'Inter.' },
            { key: 'hard', label: 'Avancé' },
          ].map((lvl) => (
            <button
              key={lvl.key}
              className={`chip ${filters.level === lvl.key ? 'chip--active' : ''}`}
              onClick={() => setFilter('level', lvl.key)}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filters-row">
        <span className="filter-label">Couleur</span>
        <div className="filter-chips">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`chip chip--color ${filters.color === c ? 'chip--active' : ''}`}
              onClick={() => setFilter('color', c)}
              title={c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {showMyStatus && (
        <div className="filters-row">
          <span className="filter-label">Mon statut</span>
          <div className="filter-chips">
            {[
              { key: 'a_faire', label: 'À faire' },
              { key: 'projet', label: 'Projet' },
              { key: 'realise', label: 'Réalisé' },
            ].map((s) => (
              <button
                key={s.key}
                className={`chip ${filters.myStatus === s.key ? 'chip--active' : ''}`}
                onClick={() => setFilter('myStatus', s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
