import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { getFlagsmithSnapshot } from '../../services/api'

const pageTitles = {
  '/': 'Overview',
  '/releases': 'Releases',
  '/flags': 'Feature flags',
  '/risk-analyzer': 'Risk analyzer',
  '/incidents': 'Incidents',
  '/activity': 'Activity',
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [snapshot, setSnapshot] = useState(null)
  const [connectionError, setConnectionError] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const location = useLocation()

  const refresh = useCallback(async () => {
    setRefreshing(true)
    try {
      const data = await getFlagsmithSnapshot()
      setSnapshot(data)
      setConnectionError('')
    } catch (error) {
      setConnectionError(error.message || 'Unable to connect to the Release Guardian API.')
    } finally {
      setRefreshing(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-column">
        <Topbar onMenu={() => setSidebarOpen(true)} onRefresh={refresh} refreshing={refreshing} apiStatus={snapshot ? 'connected' : connectionError ? 'unavailable' : 'checking'} />
        <main className="main-content" key={location.pathname}>
          {connectionError && (
            <div className="connection-banner" role="status">
              <span className="connection-banner-dot" />
              <div><strong>Flagsmith data unavailable</strong><p>{connectionError}. Start the FastAPI server on port 8000 and refresh.</p></div>
              <button onClick={refresh}>Retry</button>
            </div>
          )}
          <Outlet context={{ snapshot, refresh, refreshing, connectionError }} />
          <footer className="app-footer">
            <span>Release Guardian <b>v0.1.0</b></span>
            <span>Ship boldly. Release safely.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
