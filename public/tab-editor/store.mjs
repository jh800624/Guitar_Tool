// 樂譜存在這個瀏覽器的 IndexedDB。
// shortcut: 同一份譜在兩個分頁同時編輯時後存的會蓋掉先存的，要多裝置同步時再換成伺服器儲存。
const open = () => new Promise((resolve, reject) => {
  const request = indexedDB.open('tab-editor', 1)
  request.onupgradeneeded = () => request.result.createObjectStore('songs', { keyPath: 'id' })
  request.onsuccess = () => resolve(request.result)
  request.onerror = () => reject(request.error)
})

const run = async (mode, action) => {
  const db = await open()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('songs', mode)
      const request = action(transaction.objectStore('songs'))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onerror = transaction.onabort = () => reject(transaction.error)
    })
  } finally { db.close() }
}

export const putSong = song => run('readwrite', store => store.put(song))
export const getSong = id => run('readonly', store => store.get(id))
export const deleteSong = id => run('readwrite', store => store.delete(id))
export const listSongs = async () => (await run('readonly', store => store.getAll())).toSorted((a, b) => b.updated - a.updated)
