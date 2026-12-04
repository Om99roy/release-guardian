import { useOutletContext, Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Activity, CheckCircle2, CircleDashed, Flag, GitPullRequest, ShieldAlert, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'
import { releaseStages } from '../data/mockData'

function MetricCard({ label, value, detail, icon: Icon, tone = 'violet', status }) {
  return (
    <div className="metric-card panel-card">
      <div className="metric-top"><span>{label}</span><span className={`metric-icon metric-icon-${tone}`}><Icon size={17} /></span></div>
      <div className="metric-value-row"><strong>{value}</strong>{status && <StatusBadge tone={status.tone}>{status.label}</StatusBadge>}</div>
      <p>{detail}</p>
    </div>
  )
}

export default function Overview() {
  const { snapshot, connectionError } = useOutletContext()
  const features = snapshot?.features || []
  const enabledCount = features.filter((feature) => feature.evaluatedEnabled === true).length
  const enabledUnknown = features.filter((feature) => feature.evaluatedEnabled === null).length
  const projectName = snapshot?.project?.name || 'Release Guardians'

  return (
    <>
      <PageHeader
        eyebrow="RELEASE CONTROL CENTER"
        title="Release intelligence overview"
        description="A live view of your Flagsmith workspace and the release workflows being prepared."
        actions={<Link to="/flags" className="button-secondary"><Flag size={15} /> Inspect feature flags <ArrowUpRight size={15} /></Link>}
      />

      <section className="welcome-strip">
        <div className="welcome-glow" />
        <div className="welcome-content">
          <div className="welcome-icon"><ShieldCheck size={20} /></div>
          <div><p className="welcome-kicker">WORKSPACE CONNECTED</p><h2>{projectName}</h2><p>Flagsmith project {snapshot?.project?.id ?? '—'} · Development environment</p></div>
        </div>
        <div className="welcome-right"><StatusBadge tone={connectionError ? 'warning' : snapshot ? 'success' : 'neutral'} dot>{connectionError ? 'Connection issue' : snapshot ? 'Flagsmith connected' : 'Connecting'}</StatusBadge><span>Live configuration · No production actions enabled</span></div>
      </section>

      <section className="metrics-grid">
        <MetricCard label="Tracked feature flags" value={snapshot ? features.length : '—'} detail="Retrieved from your Flagsmith project" icon={Flag} tone="violet" />
        <MetricCard label="Enabled in Development" value={snapshot ? enabledCount : '—'} detail={enabledUnknown ? `${enabledUnknown} flag evaluations unavailable` : 'Based on Python SDK evaluation'} icon={Zap} tone="cyan" status={snapshot ? { label: 'SDK evaluated', tone: 'success' } : null} />
        <MetricCard label="Release runs" value="0" detail="No release workflow has been executed yet" icon={GitPullRequest} tone="blue" status={{ label: 'Not connected', tone: 'neutral' }} />
        <MetricCard label="Open incidents" value="—" detail="Monitoring is not connected; incident status is unknown" icon={ShieldAlert} tone="amber" status={{ label: 'Not connected', tone: 'neutral' }} />
      </section>

      <div className="content-grid overview-grid">
        <section className="panel-card flags-panel">
          <div className="panel-heading"><div><p className="eyebrow">FLAGSMITH INVENTORY</p><h2>Feature flags</h2><p className="panel-subtitle">Effective state from the Development SDK evaluation.</p></div><Link to="/flags" className="text-link">View all <ArrowRight size={14} /></Link></div>
          {features.length > 0 ? (
            <div className="flag-list">
              {features.slice(0, 4).map((feature) => (
                <div className="flag-row" key={feature.id}>
                  <div className="flag-symbol"><Flag size={16} /></div>
                  <div className="flag-main"><strong>{feature.name}</strong><span>{feature.description || 'No description provided'}</span></div>
                  <span className="flag-type">{feature.type}</span>
                  <StatusBadge tone={feature.evaluatedEnabled === true ? 'success' : feature.evaluatedEnabled === false ? 'danger' : 'neutral'} dot>{feature.evaluatedEnabled === true ? 'Enabled' : feature.evaluatedEnabled === false ? 'Disabled' : 'Unknown'}</StatusBadge>
                </div>
              ))}
            </div>
          ) : (
            <div className="inline-empty"><CircleDashed size={21} /><span>{connectionError ? 'Connect to Flagsmith to load your feature flags.' : 'Loading feature inventory…'}</span></div>
          )}
          <div className="panel-footnote"><span className="tiny-info">i</span> Effective SDK state is shown separately from each flag's project-level default.</div>
        </section>

        <section className="panel-card pipeline-panel">
          <div className="panel-heading"><div><p className="eyebrow">WORKFLOW READINESS</p><h2>Release pipeline</h2><p className="panel-subtitle">Current implementation status.</p></div><WorkflowIcon /></div>
          <div className="pipeline-list">
            {releaseStages.map((stage, index) => {
              const Icon = stage.state === 'connected' ? CheckCircle2 : stage.state === 'ready' ? CircleDashed : Activity
              return <div className="pipeline-step" key={stage.name}><div className={`pipeline-step-icon pipeline-${stage.state}`}><Icon size={15} /></div><div className="pipeline-step-copy"><strong>{stage.name}</strong><span>{stage.description}</span></div><span className={`pipeline-state state-${stage.state}`}>{stage.state === 'connected' ? 'Connected' : stage.state === 'ready' ? 'UI ready' : 'Planned'}</span></div>
            })}
          </div>
        </section>
      </div>

      <div className="content-grid bottom-grid">
        <section className="panel-card next-panel">
          <div className="next-icon"><Sparkles size={18} /></div>
          <div className="next-copy"><p className="eyebrow">NEXT DEVELOPMENT MILESTONE</p><h2>Build the Release Risk Analyzer</h2><p>Prepare the interface for code-diff review, risk classification and a human-approved release plan.</p><Link to="/risk-analyzer" className="button-primary">Open risk analyzer <ArrowRight size={15} /></Link></div>
        </section>
        <section className="panel-card status-panel">
          <div className="panel-heading"><div><p className="eyebrow">SYSTEM STATUS</p><h2>Connected services</h2></div><Activity size={17} className="muted-icon" /></div>
          <div className="service-row"><span className="service-indicator online" /><span>FastAPI backend</span><StatusBadge tone="success">Available</StatusBadge></div>
          <div className="service-row"><span className={`service-indicator ${snapshot ? 'online' : 'offline'}`} /><span>Flagsmith Management API</span><StatusBadge tone={snapshot ? 'success' : 'warning'}>{snapshot ? 'Connected' : 'Unverified'}</StatusBadge></div>
          <div className="service-row"><span className="service-indicator offline" /><span>AI agent</span><StatusBadge tone="neutral">Not integrated</StatusBadge></div>
          <div className="service-row"><span className="service-indicator offline" /><span>Health monitoring</span><StatusBadge tone="neutral">Not integrated</StatusBadge></div>
        </section>
      </div>
    </>
  )
}

function WorkflowIcon() { return <div className="heading-icon"><Activity size={17} /></div> }
