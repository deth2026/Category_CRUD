const runtimeApiBaseUrl = window.__APP_CONFIG__?.VITE_API_URL || ''
const envApiBaseUrl = import.meta.env.VITE_API_URL || ''
const devApiBaseUrl = import.meta.env.DEV ? 'http://localhost:8000' : ''
const apiBaseUrl = (runtimeApiBaseUrl || envApiBaseUrl || devApiBaseUrl).replace(/\/$/, '')

export async function apiFetch(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      'Accept': 'application/json',
      ...(options.headers || {})
    }
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || `Request failed with status ${response.status}`)
  }

  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error('API returned HTML instead of JSON. Set VITE_API_URL to your backend URL when deploying.')
  }

  return response.json()
}
