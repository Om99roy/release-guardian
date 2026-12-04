import { AlertTriangle, BellRing, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'
import { emptyStateCopy } from '../data/mockData'

export default function Incidents() {
  return <>
    <PageHeader eyebrow="RELEASE HEALTH" title="Incidents" description="Review release regressions, error-rate alerts and mitigation actions." actions={<StatusBadge tone="neutral">Monitoring not connected</StatusBadge>} />
    <div className="incident-summary-grid"><div className="panel-card incident-summary"><span className="summary-icon summary-muted"><AlertTriangle size={17} /></span><span>Open incidents</span><strong>—</strong><small>No live incident feed</small></div><div className="panel-card incident-summary"><span className="summary-icon summary-green"><ShieldCheck size={17} /></span><span>Mitigations recorded</span><strong>0</strong><small>Rollback workflow planned</small></div><div className="panel-card incident-summary"><span className="summary-icon summary-blue"><BellRing size={17} /></span><span>Alert sources</span><strong>0</strong><small>Telemetry integration planned</small></div></div>
    <section className="panel-card empty-panel"><div className="empty-illustration"><ShieldCheck size={27} /></div><h2>No incident feed connected</h2><p>{emptyStateCopy.incidents}</p><div className="empty-note">Planned: error-rate thresholds · latency monitoring · rollout pause · human-approved flag rollback</div></section>
  </>
}
