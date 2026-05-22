export default function StatusBadge({ status }) {
  const config = {
    a_faire: { label: 'À faire', color: 'var(--muted)',      bg: 'var(--muted)',      border: 'rgba(140,140,150,.2)' },
    projet:  { label: 'Projet',  color: 'var(--warn)',       bg: 'var(--warn-soft)',  border: 'var(--warn-border)' },
    realise: { label: 'Réalisé ✓', color: 'var(--ok)',      bg: 'var(--ok-soft)',    border: 'var(--ok-border)' },
    actif:   { label: 'Actif',   color: 'var(--ok)',         bg: 'var(--ok-soft)',    border: 'var(--ok-border)' },
    retiré:  { label: 'Retiré',  color: 'var(--ko)',         bg: 'var(--ko-soft)',    border: 'var(--ko-border)' },
  }

  const cfg = config[status] || config['a_faire']

  return (
    <span
      className="status-badge"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
    >
      {cfg.label}
    </span>
  )
}
