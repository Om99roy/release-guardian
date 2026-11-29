import { useState } from 'react'
import { Code2, FileCode2, ShieldAlert, Sparkles } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'

export default function RiskAnalyzer() {
  const [request, setRequest] = useState('Prepare the new payment flow for a controlled release.')
  const [diff, setDiff] = useState('')
  const [prepared, setPrepared] = useState(false)

  function preparePreview(event) {
    event.preventDefault()
    setPrepared(true)
  }

  return (
    <>
      <PageHeader eyebrow="PRE-RELEASE INTELLIGENCE" title="Risk analyzer" description="Describe a change and provide its code diff to prepare the input for Release Guardian's risk-analysis agent." actions={<StatusBadge tone="warning">Agent not connected</StatusBadge>} />
      <div className="risk-intro"><div className="risk-intro-icon"><Sparkles size={20} /></div><div><strong>Human-supervised by design</strong><p>The future agent will identify potential risks and recommend a rollout plan. No code or Flagsmith configuration is changed from this screen today.</p></div></div>
      <div className="risk-layout">
        <form className="panel-card risk-form" onSubmit={preparePreview}>
          <div className="panel-heading"><div><p className="eyebrow">ANALYSIS INPUT</p><h2>Release context</h2></div><Code2 size={18} className="muted-icon" /></div>
          <label className="form-label">What are you releasing?<textarea rows="3" value={request} onChange={(e) => { setRequest(e.target.value); setPrepared(false) }} required /></label>
          <label className="form-label">Code diff or change summary<textarea className="code-textarea" rows="12" value={diff} onChange={(e) => { setDiff(e.target.value); setPrepared(false) }} placeholder={'Paste a Git diff or describe the affected files…\n\nExample:\n+ if flagsmith.has_feature("new_payment_flow"):\n+     process_new_payment()'} /></label>
          <div className="form-hint"><FileCode2 size={14} /> Paste a focused diff or list the files and services affected.</div>
          <button className="button-primary full-button" type="submit"><Sparkles size={16} /> Prepare analysis request</button>
        </form>
        <aside className="panel-card risk-output">
          <div className="panel-heading"><div><p className="eyebrow">ANALYSIS OUTPUT</p><h2>Risk assessment</h2></div><ShieldAlert size={18} className="muted-icon" /></div>
          {prepared ? <div className="preview-result"><StatusBadge tone="info">Input prepared · Preview only</StatusBadge><h3>Ready for agent integration</h3><p>Your request has been captured in the UI. Risk classification, affected-component analysis and rollout recommendations will appear here after the AI endpoint is implemented.</p><div className="preview-facts"><div><span>Release request</span><strong>{request}</strong></div><div><span>Diff provided</span><strong>{diff.trim() ? 'Yes' : 'No — context only'}</strong></div><div><span>Flagsmith write action</span><strong>None</strong></div></div></div> : <div className="output-placeholder"><div className="placeholder-orbit"><Sparkles size={25} /></div><h3>Waiting for release input</h3><p>Submit a release request to prepare an analysis preview. The AI agent is not connected yet.</p></div>}
          <div className="risk-output-foot"><span className="service-indicator offline" /> No AI inference or production action is performed by this preview.</div>
        </aside>
      </div>
    </>
  )
}
