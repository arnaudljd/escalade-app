import { useApp } from '../context/AppContext'

export default function BottomNav({ activePage, navigate }) {
  const { currentUser } = useApp()

  if (!currentUser) return null

  const climberTabs = [
    { id: 'home',         label: 'Accueil',   icon: '⌂' },
    { id: 'climber-home', label: 'Blocs',     icon: '⛰' },
    { id: 'my-blocs',     label: 'Mes blocs', icon: '◎' },
    { id: 'profile',      label: 'Profil',    icon: '○' },
  ]

  const staffTabs = [
    { id: 'staff-home', label: 'Gestion', icon: '▤' },
    { id: 'staff-form', label: 'Nouveau', icon: '+' },
    { id: 'profile',    label: 'Profil',  icon: '○' },
  ]

  const tabs = currentUser.role === 'staff' ? staffTabs : climberTabs

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => {
        const isActive = activePage === tab.id
        return (
          <button
            key={tab.id}
            className={`bottom-nav__tab ${isActive ? 'bottom-nav__tab--active' : ''}`}
            onClick={() => navigate(tab.id)}
          >
            <span className="bottom-nav__icon">{tab.icon}</span>
            <span className="bottom-nav__label">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
