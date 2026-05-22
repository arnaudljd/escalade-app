import { useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import LoginPage from './pages/LoginPage'
import ClimberHome from './pages/ClimberHome'
import MyBlocs from './pages/MyBlocs'
import BlocDetail from './pages/BlocDetail'
import StaffHome from './pages/StaffHome'
import StaffBlocForm from './pages/StaffBlocForm'
import BottomNav from './components/BottomNav'

function AppContent({ navigate, pageState }) {
  const { currentUser } = useApp()

  if (!currentUser) return <LoginPage />

  const { page, params } = pageState

  const renderPage = () => {
    if (currentUser.role === 'climber') {
      switch (page) {
        case 'my-blocs':
          return <MyBlocs />
        case 'bloc-detail':
          return <BlocDetail blocId={params?.blocId} />
        case 'climber-home':
        default:
          return <ClimberHome />
      }
    }

    if (currentUser.role === 'staff') {
      switch (page) {
        case 'staff-form':
          return <StaffBlocForm blocId={params?.blocId} />
        case 'staff-home':
        default:
          return <StaffHome />
      }
    }

    return <LoginPage />
  }

  return (
    <div className="app-layout">
      {renderPage()}
      <BottomNav activePage={page} navigate={navigate} />
    </div>
  )
}

export default function App() {
  const [pageState, setPageState] = useState({ page: 'climber-home', params: {} })

  const navigate = (page, params = {}) => {
    setPageState({ page, params })
  }

  return (
    <AppProvider navigate={navigate}>
      <AppContent navigate={navigate} pageState={pageState} />
    </AppProvider>
  )
}
