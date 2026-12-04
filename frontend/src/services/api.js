const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { Accept: 'application/json', ...options.headers },
    ...options,
  })

  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = await response.json()
      message = body.detail || body.message || message
    } catch {
      // Keep the HTTP status message when the response is not JSON.
    }
    throw new Error(message)
  }

  return response.json()
}

export async function getProjects() {
  return request('/flagsmith/projects')
}

export async function getFeatures() {
  return request('/flagsmith/features')
}

export async function getEvaluatedFlags() {
  return request('/flags')
}

export async function getBackendHealth() {
  return request('/health')
}

export async function getFlagsmithSnapshot() {
  const [projectResult, featureResult, evaluationResult] = await Promise.all([
    getProjects(),
    getFeatures(),
    getEvaluatedFlags(),
  ])

  const projects = projectResult.projects || []
  const features = featureResult.features || []
  const evaluatedFlags = evaluationResult.flags || {}

  return {
    project: projects[0] || null,
    features: features.map((feature) => ({
      ...feature,
      evaluatedEnabled: typeof evaluatedFlags[feature.name] === 'boolean'
        ? evaluatedFlags[feature.name]
        : null,
    })),
    evaluatedFlags,
  }
}
