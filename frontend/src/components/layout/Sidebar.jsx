import { NavLink } from 'react-router-dom'
import {
  Activity, AlertTriangle, Flag, Gauge, GitPullRequest, ShieldCheck,
  Sparkles, Workflow, X,
} from 'lucide-react'

const navigation = [
  { label: 'Overview', path: '/', icon: Gauge, end: true },
  { label: 'Releases', path: '/releases', icon: GitPullRequest },
  { label: 'Feature flags', path: '/flags', icon: Flag },
  { label: 'Risk analyzer', path: '/risk-analyzer', icon: Sparkles, badge: 'NEXT' },
  { label: 'Incidents', path: '/incidents', icon: AlertTriangle },
  { label: 'Activity', path: '/activity', icon: Activity },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><ShieldCheck size={21} strokeWidth={2.2} /></div>
          <div className="brand-copy">
            <span>RELEASE</span>
            <strong>GUARDIAN</strong>
          </div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">RG</div>
          <div className="workspace-copy"><strong>Release Guardians</strong><span>Workspace</span></div>
          <span className="workspace-chevron">⌄</span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav className="primary-nav" aria-label="Primary navigation">
          {navigation.map(({ label, path, icon: Icon, end, badge }) => (
            <NavLink key={path} to={path} end={end} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}>
              <Icon size={17} strokeWidth={1.9} />
              <span>{label}</span>
              {badge && <span className="nav-next-badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-icon"><Workflow size={17} /></div>
            <strong>Safer releases, less toil.</strong>
            <p>Connect code changes, flags and release health in one workflow.</p>
            <span className="promo-track">TOGGLE WARS · TRACK 02</span>
          </div>
          <div className="sidebar-user">
            <div className="user-avatar">OR</div>
            <div className="user-copy"><strong>Release operator</strong><span>Development workspace</span></div>
            <span className="user-presence" title="Local workspace" />
          </div>
        </div>
      </aside>
    </>
  )
}
