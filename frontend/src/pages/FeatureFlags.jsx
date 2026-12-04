import { useOutletContext } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, CircleHelp, Flag, RefreshCw, Search } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatusBadge from '../components/common/StatusBadge'

export default function FeatureFlags() {
  const { snapshot, refresh, refreshing, connectionError } = useOutletContext()
  const [query, setQuery] = useState('')
  const features = snapshot?.features || []
  const filtered = useMemo(() => features.filter((feature) => `${feature.name} ${feature.description || ''}`.toLowerCase().includes(query.toLowerCase())), [features, query])

  return (
    <>
      <PageHeader eyebrow="FLAGSMITH INTEGRATION" title="Feature flags" description="Inspect the flags in your Release Guardians project and compare project defaults with effective Development SDK evaluations." actions={<button className="button-secondary" onClick={refresh} disabled={refreshing}><RefreshCw size={15} className={refreshing ? 'spin' : ''} /> Refresh inventory</button>} />
      <div className="info-callout"><CircleHelp size={17} /><p><strong>Two states, two sources.</strong> “Default” comes from the project feature definition. “Effective state” comes from the Python SDK evaluation for the configured Development environment.</p></div>
      <section className="panel-card table-panel">
        <div className="table-toolbar"><div><p className="eyebrow">PROJECT INVENTORY</p><h2>{snapshot?.project?.name || 'Release Guardians'} <span className="count-chip">{features.length} flags</span></h2></div><label className="search-field"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search feature flags…" /></label></div>
        {!snapshot && <div className="inline-empty"><CircleHelp size={20} /><span>{connectionError || 'Waiting for the Flagsmith API…'}</span></div>}
        {snapshot && filtered.length === 0 && <div className="inline-empty"><Flag size={20} /><span>No feature flags match this search.</span></div>}
        {filtered.length > 0 && <div className="table-wrap"><table className="data-table"><thead><tr><th>FEATURE</th><th>TYPE</th><th>DEFAULT</th><th>DEVELOPMENT SDK</th><th>DESCRIPTION</th><th>ID</th></tr></thead><tbody>{filtered.map((feature) => <tr key={feature.id}><td><div className="table-feature"><span className="table-feature-icon"><Flag size={15} /></span><strong>{feature.name}</strong></div></td><td><span className="type-chip">{feature.type}</span></td><td><StatusBadge tone={feature.default_enabled ? 'success' : 'neutral'}>{feature.default_enabled ? 'On' : 'Off'}</StatusBadge></td><td><StatusBadge tone={feature.evaluatedEnabled === true ? 'success' : feature.evaluatedEnabled === false ? 'danger' : 'warning'} dot>{feature.evaluatedEnabled === true ? 'Enabled' : feature.evaluatedEnabled === false ? 'Disabled' : 'Not evaluated'}</StatusBadge></td><td className="description-cell">{feature.description || '—'}</td><td className="id-cell">{feature.id}</td></tr>)}</tbody></table></div>}
        <div className="table-footer"><span>Environment: <strong>Development</strong></span><span>Project ID: <strong>{snapshot?.project?.id ?? '—'}</strong></span><span className="live-source"><span className="service-indicator online" /> Live API data</span></div>
      </section>
      <section className="panel-card feature-detail-grid">
        <div><p className="eyebrow">INTEGRATION NOTES</p><h2>What Release Guardian can read today</h2><p className="panel-subtitle">The current backend supports project retrieval, feature inventory and SDK evaluation. Configuration changes will be added behind an approval workflow.</p></div>
        <div className="capability-list"><div><Check size={15} /><span>Project metadata retrieval</span></div><div><Check size={15} /><span>Feature definitions and descriptions</span></div><div><Check size={15} /><span>Effective SDK flag evaluation</span></div><div className="capability-pending"><ArrowUpRight size={15} /><span>Approved feature updates — planned</span></div></div>
      </section>
    </>
  )
}
