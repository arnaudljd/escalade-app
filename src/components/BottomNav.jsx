import { useState } from 'react'
import { useApp } from '../context/AppContext'

function ProfilePanel({ user, onClose }) {
  const { logout, navigate } = useApp()
  return (
    <div className="profile-panel">
      <div className="profile-handle" />
      <div className="profile-panel__content">
        <div className="profile-avatar">{user.avatar}</div>
        <div className="profile-name">{user.name}</div>
        <div className="profile-role">{user.role === 'staff' ? '👷 Staff' : '🧗 Grimpeur'}</div>
        <button
          className="btn btn--danger"
          onClick={() => {
            logout()
            navigate('login')
            onClose()
          }}
        >
          Se déconnecter
        </button>
      </div>
    </div>
  )
}

export default function BottomNav({ activePage, navigate }) {
  const { currentUser } = useApp()
  const [showProfile, setShowProfile] = useState(false)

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

  const handleTabClick = (tab) => {
    if (tab.id === 'profile') {
      setShowProfile((v) => !v)
    } else {
      setShowProfile(false)
      navigate(tab.id)
    }
  }

  return (
    <>
      {showProfile && (
        <ProfilePanel user={currentUser} onClose={() => setShowProfile(false)} />
      )}
      <nav className="bottom-nav">
        {tabs.map((tab) => {
          const isActive =
            tab.id === 'profile' ? showProfile : activePage === tab.id
          return (
            <button
              key={tab.id}
              className={`bottom-nav__tab ${isActive ? 'bottom-nav__tab--active' : ''}`}
              onClick={() => handleTabClick(tab)}
            >
              <span className="bottom-nav__icon">{tab.icon}</span>
              <span className="bottom-nav__label">{tab.label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
