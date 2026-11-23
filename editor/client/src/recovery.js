// Local recovery copy of annotation drafts in IndexedDB (survives reloads and network outages).
const DB = 'slide-editor'
const STORE = 'drafts'
let dbp
function db() {
  dbp ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbp
}
async function tx(mode, fn) {
  try {
    const d = await db()
    return await new Promise((resolve, reject) => {
      const t = d.transaction(STORE, mode)
      const r = fn(t.objectStore(STORE))
      t.oncomplete = () => resolve(r?.result)
      t.onerror = () => reject(t.error)
    })
  }
  catch (e) {
    console.warn('IndexedDB unavailable', e)
    return undefined
  }
}
export const recovery = {
  get: key => tx('readonly', s => s.get(key)),
  put: (key, value) => tx('readwrite', s => s.put(value, key)),
  del: key => tx('readwrite', s => s.delete(key)),
}
