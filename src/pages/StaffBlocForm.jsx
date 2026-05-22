import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import { getColorDot } from '../data/mockData'

const COLORS = ['Jaune', 'Rouge', 'Bleu', 'Vert', 'Orange', 'Violet', 'Blanc', 'Noir']
const SECTORS = ['A', 'B', 'C', 'D']
const LEVELS = ['3', '4a', '4b', '5a', '5b', '6a', '6a+', '6b', '6b+', '7a', '7a+', '7b']

export default function StaffBlocForm({ blocId }) {
  const { blocs, navigate, updateBloc } = useApp()

  const existingBloc = blocId ? blocs.find((b) => b.id === blocId) : null
  const isEdit = !!existingBloc

  const [form, setForm] = useState({
    name: existingBloc?.name || '',
    color: existingBloc?.color || 'Rouge',
    sector: existingBloc?.sector || 'A',
    level: existingBloc?.level || '6a',
    demoVideo: existingBloc?.demoVideo || '',
  })

  const [errors, setErrors] = useState({})

  const set = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Le nom est requis'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    updateBloc({
      ...(existingBloc || {}),
      ...(isEdit ? { id: blocId } : {}),
      name: form.name.trim(),
      color: form.color,
      sector: form.sector,
      level: form.level,
      demoVideo: form.demoVideo.trim() || null,
    })
    navigate('staff-home')
  }

  return (
    <div className="page">
      <Header
        title={isEdit ? 'Modifier le bloc' : 'Nouveau bloc'}
        onBack={() => navigate('staff-home')}
      />
      <div className="page-content">
        <form className="bloc-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom du bloc *</label>
            <input
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Ex : Le Toit Rouge"
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Couleur</label>
            <div className="color-swatches">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${form.color === c ? 'color-swatch--active' : ''}`}
                  style={{ background: getColorDot(c) }}
                  onClick={() => set('color', c)}
                  title={c}
                >
                  {form.color === c && (
                    <span className="color-swatch__check">✓</span>
                  )}
                </button>
              ))}
            </div>
            <p className="form-hint">Sélectionné : {form.color}</p>
          </div>

          <div className="form-group">
            <label className="form-label">Secteur</label>
            <div className="button-group">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`btn btn--secondary ${form.sector === s ? 'btn--selected' : ''}`}
                  onClick={() => set('sector', s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Niveau</label>
            <select
              className="form-input form-select"
              value={form.level}
              onChange={(e) => set('level', e.target.value)}
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Vidéo démo (YouTube URL, optionnel)</label>
            <input
              className="form-input"
              type="url"
              value={form.demoVideo}
              onChange={(e) => set('demoVideo', e.target.value)}
              placeholder="https://youtube.com/..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--primary btn--full">
              {isEdit ? 'Enregistrer' : 'Créer le bloc'}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--full"
              onClick={() => navigate('staff-home')}
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
