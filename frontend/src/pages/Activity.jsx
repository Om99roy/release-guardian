import { History, LockKeyhole } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'
import { emptyStateCopy } from '../data/mockData'

export default function Activity() {
  return <>
    <PageHeader eyebrow="AUDIT & TRACEABILITY" title="Activity" description="A chronological record of release preparation, approvals, feature-flag changes and agent decisions." actions={<StatusBadge tone="neutral">Audit log planned</StatusBadge>} />
    <section className="panel-card empty-panel"><div className="empty-illustration"><History size={27} /></div><h2>No activity recorded yet</h2><p>{emptyStateCopy.activity}</p><div className="empty-note"><LockKeyhole size={14} /> Planned audit events will include actor, action, environment, timestamp and approval reference.</div></section>
  </>
}
