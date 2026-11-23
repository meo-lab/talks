export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error ?? `HTTP ${status}`)
    this.status = status
    this.body = body ?? {}
  }
}

export async function api(path, { method = 'GET', body, signal } = {}) {
  let res
  try {
    res = await fetch(`/api${path}`, {
      method,
      signal,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      credentials: 'same-origin',
    })
  }
  catch (e) {
    const err = new ApiError(0, { error: 'Server not reachable' })
    err.offline = true
    throw err
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}

const bgCache = new Map()
// Background PNG as a data URL (Excalidraw image files need data URLs).
export function loadImageDataUrl(url) {
  if (!bgCache.has(url)) {
    bgCache.set(url, fetch(url, { credentials: 'same-origin' }).then((r) => {
      if (!r.ok) throw new Error(`Image ${url}: HTTP ${r.status}`)
      return r.blob()
    }).then(blob => new Promise((resolve, reject) => {
      const fr = new FileReader()
      fr.onload = () => resolve(fr.result)
      fr.onerror = reject
      fr.readAsDataURL(blob)
    })).catch((e) => { bgCache.delete(url); throw e }))
  }
  return bgCache.get(url)
}
