// Only used for clearly-labelled interface previews. Not presented as live production telemetry.
export const releaseStages = [
  { name: 'Risk analysis', description: 'AI release analysis is not connected yet.', state: 'planned' },
  { name: 'Human approval', description: 'Approval checkpoint is part of the planned workflow.', state: 'planned' },
  { name: 'Feature flag rollout', description: 'Flagsmith connection is live.', state: 'connected' },
  { name: 'Health monitoring', description: 'Telemetry collector is not connected yet.', state: 'planned' },
]

export const emptyStateCopy = {
  releases: 'No release runs have been recorded yet. Once the release workflow is connected, every rollout will appear here.',
  incidents: 'No incident data is connected yet. Release Guardian will show detected regressions and mitigation history here.',
  activity: 'The audit timeline will appear here as Release Guardian begins recording approvals, flag changes and rollout actions.',
}
