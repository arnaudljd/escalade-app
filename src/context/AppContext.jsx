import { createContext, useContext, useState, useEffect } from 'react'
import { USERS, GYMS, INITIAL_BLOCS, DEFAULT_USER_BLOC_STATUSES } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children, navigate }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('escalade_user')
      if (stored) {
        const userId = JSON.parse(stored)
        return USERS.find((u) => u.id === userId) || null
      }
    } catch {
      // ignore
    }
    return null
  })

  const [blocs, setBlocs] = useState(() => {
    try {
      const stored = localStorage.getItem('escalade_blocs')
      if (stored) return JSON.parse(stored)
    } catch {
      // ignore
    }
    return INITIAL_BLOCS
  })

  const [selectedGymId, setSelectedGymId] = useState(() => {
    try {
      const stored = localStorage.getItem('escalade_gym')
      if (stored) return JSON.parse(stored)
    } catch { /* ignore */ }
    return GYMS[0].id
  })

  const selectedGym = GYMS.find((g) => g.id === selectedGymId) || GYMS[0]

  const selectGym = (gymId) => {
    setSelectedGymId(gymId)
    localStorage.setItem('escalade_gym', JSON.stringify(gymId))
  }

  // Blocs appartenant à la salle sélectionnée
  const gymBlocs = blocs.filter((b) => b.gymId === selectedGymId)

  const [userBlocStatuses, setUserBlocStatuses] = useState(() => {
    try {
      const stored = localStorage.getItem('escalade_statuses')
      if (stored) return JSON.parse(stored)
    } catch {
      // ignore
    }
    return DEFAULT_USER_BLOC_STATUSES
  })

  useEffect(() => {
    localStorage.setItem('escalade_user', JSON.stringify(currentUser?.id || null))
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem('escalade_blocs', JSON.stringify(blocs))
  }, [blocs])

  useEffect(() => {
    localStorage.setItem('escalade_statuses', JSON.stringify(userBlocStatuses))
  }, [userBlocStatuses])

  const login = (userId) => {
    const user = USERS.find((u) => u.id === userId)
    if (user) setCurrentUser(user)
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const updateBlocStatus = (blocId, newStatus) => {
    if (!currentUser) return
    setUserBlocStatuses((prev) => ({
      ...prev,
      [currentUser.id]: {
        ...(prev[currentUser.id] || {}),
        [blocId]: newStatus,
      },
    }))
  }

  const updateBloc = (blocData) => {
    setBlocs((prev) => {
      const exists = prev.find((b) => b.id === blocData.id)
      if (exists) {
        return prev.map((b) => (b.id === blocData.id ? { ...b, ...blocData } : b))
      }
      const newBloc = {
        ...blocData,
        id: 'b' + Date.now(),
        status: 'actif',
        createdAt: new Date().toISOString().split('T')[0],
      }
      return [...prev, newBloc]
    })
  }

  const toggleBlocActive = (blocId) => {
    setBlocs((prev) =>
      prev.map((b) =>
        b.id === blocId
          ? { ...b, status: b.status === 'actif' ? 'retiré' : 'actif' }
          : b
      )
    )
  }

  const getUserStatusForBloc = (blocId) => {
    if (!currentUser) return null
    return userBlocStatuses[currentUser.id]?.[blocId] || null
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        blocs,
        gymBlocs,
        userBlocStatuses,
        gyms: GYMS,
        selectedGym,
        selectGym,
        login,
        logout,
        updateBlocStatus,
        updateBloc,
        toggleBlocActive,
        getUserStatusForBloc,
        navigate,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
