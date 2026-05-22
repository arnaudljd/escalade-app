export default function Header({ title, onBack, rightAction }) {
  return (
    <header className="app-header">
      <div className="header-left">
        {onBack && (
          <button className="btn-icon" onClick={onBack} aria-label="Retour">
            ←
          </button>
        )}
      </div>
      <h1 className="header-title">{title}</h1>
      <div className="header-right">
        {rightAction && rightAction}
      </div>
    </header>
  )
}
