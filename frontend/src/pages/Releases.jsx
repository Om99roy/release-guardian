import { useState } from 'react'
import { GitPullRequest, Plus, ShieldCheck, X } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'
import { emptyStateCopy } from '../data/mockData'

export default function Releases() {
  const [showForm, setShowForm] = useState(false)
  const [drafts, setDrafts] = useState([])
  const [form, setForm] = useState({ name: '', flag: 'new_payment_flow', description: '' })
  const [message, setMessage] = useState('')

  function submitDraft(event) {
    event.preventDefault()
    if (!form.name.trim()) return
    setDrafts((items) => [{ ...form, id: `draft-${Date.now()}`, createdAt: new Date().toLocaleString() }, ...items])
    setMessage('Release draft created locally. No Flagsmith or production configuration was changed.')
    setForm({ name: '', flag: 'new_payment_flow', description: '' })
    setShowForm(false)
  }

  return (
    <>
      <PageHeader eyebrow="DELIVERY WORKSPACE" title="Releases" description="Prepare, review and track feature-flagged releases. Release execution is not connected yet." actions={<button className="button-primary" onClick={() => { setShowForm(true); setMessage('') }}><Plus size={16} /> Prepare release</button>} />
      {message && <div className="success-banner"><ShieldCheck size={16} />{message}</div>}
      {showForm && <div className="modal-backdrop" role="presentation"><form className="modal-card" onSubmit={submitDraft}><div className="modal-heading"><div><p className="eyebrow">LOCAL DRAFT</p><h2>Prepare a release</h2></div><button type="button" className="icon-button" onClick={() => setShowForm(false)} aria-label="Close"><X size={18} /></button></div><label className="form-label">Release name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. New payment flow rollout" /></label><label className="form-label">Feature flag<select value={form.flag} onChange={(e) => setForm({ ...form, flag: e.target.value })}><option value="new_payment_flow">new_payment_flow</option><option value="show_demo_button">show_demo_button</option></select></label><label className="form-label">Release notes<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe what this release changes…" /></label><div className="modal-note">This creates a browser-session draft only. It does not modify Flagsmith or deploy code.</div><div className="modal-actions"><button type="button" className="button-secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="button-primary" type="submit">Save local draft</button></div></form></div>}
      <section className="panel-card empty-panel">
        {drafts.length ? <><div className="panel-heading"><div><p className="eyebrow">RELEASE QUEUE</p><h2>Draft releases</h2></div><StatusBadge tone="warning">Local only</StatusBadge></div><div className="draft-list">{drafts.map((draft) => <div className="draft-row" key={draft.id}><div className="draft-icon"><GitPullRequest size={17} /></div><div className="draft-copy"><strong>{draft.name}</strong><span>{draft.flag} · {draft.createdAt}</span>{draft.description && <p>{draft.description}</p>}</div><StatusBadge tone="warning">Draft</StatusBadge></div>)}</div></> : <><div className="empty-illustration"><GitPullRequest size={27} /></div><h2>No releases yet</h2><p>{emptyStateCopy.releases}</p><button className="button-secondary" onClick={() => setShowForm(true)}><Plus size={15} /> Prepare your first draft</button></>}
      </section>
    </>
  )
}
