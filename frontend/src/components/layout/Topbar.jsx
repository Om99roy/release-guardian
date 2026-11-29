import { Bell, Menu, RefreshCw, Search } from 'lucide-react'
import StatusBadge from '../common/StatusBadge'

export default function Topbar({ onMenu, onRefresh, refreshing, apiStatus }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={19} /></button>
        <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Release intelligence</strong></div>
      </div>
      <div className="topbar-right">
        <div className="environment-pill"><span className="environment-dot" /><span>Development</span><span className="environment-caret">⌄</span></div>
        <StatusBadge tone={apiStatus === 'connected' ? 'success' : apiStatus === 'unavailable' ? 'warning' : 'neutral'} dot>{apiStatus === 'connected' ? 'API connected' : apiStatus === 'unavailable' ? 'API unavailable' : 'API checking'}</StatusBadge>
        <button className={`icon-button refresh-button ${refreshing ? 'is-refreshing' : ''}`} onClick={onRefresh} aria-label="Refresh Flagsmith data" title="Refresh Flagsmith data"><RefreshCw size={16} /></button>
        <button className="icon-button notification-button" aria-label="Notifications" title="Notification feed is not connected"><Bell size={17} /></button>
      </div>
    </header>
  )
}
