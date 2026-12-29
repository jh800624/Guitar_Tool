import * as E from './edit.mjs'
import { putSong, getSong, deleteSong, listSongs } from './store.mjs'
import { convertLegacy, LEGACY_KEY } from './legacy.mjs'

const at = globalThis.alphaTab
const $ = id => document.getElementById(id)
const UNDO_LIMIT = 50
const DIGIT_WINDOW_MS = 900
const SAVE_DELAY_MS = 400
const MESSAGE_MS = 3500
const START_CURSOR = { track: 0, staff: 0, bar: 0, voice: 0, beat: 0, string: 6 }
const KEYS = { '-7': 'C♭', '-6': 'G♭', '-5': 'D♭', '-4': 'A♭', '-3': 'E♭', '-2': 'B♭', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F♯', 7: 'C♯' }

let song = null // { id, json }
let score = null
let cur = START_CURSOR
let undoStack = []
let redoStack = []
let pen = { duration: 4, dots: 0, triplet: false }
let clip = null
let lastDigit = null
let saveTimer = 0
let messageTimer = 0
let playing = false
let isDirty = false

const api = new at.AlphaTabApi($('notation'), {
  core: { fontDirectory: new URL('vendor/font/', location.href).href, includeNoteBounds: true },
  display: { staveProfile: 'ScoreTab' },
  notation: { rhythmMode: 'ShowWithBars', elements: { scoreTitle: true, trackNames: false } },
  player: { playerMode: 'EnabledSynthesizer', soundFont: new URL('vendor/soundfont/sonivox.sf3', location.href).href, scrollElement: $('scroller'), enableUserInteraction: true },
})

function showMessage(text) {
  $('message').textContent = text
  $('message').hidden = false
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => { $('message').hidden = true }, MESSAGE_MS)
}

const attempt = action => async (...args) => {
  try { return await action(...args) } catch (error) { console.error(error); showMessage(error.message || '操作失敗') }
}

// ---------- 文件狀態 ----------
async function saveNow() {
  clearTimeout(saveTimer)
  saveTimer = 0
  if (!song) return true
  try {
    await putSong({ id: song.id, json: song.json, title: score.title || '未命名樂譜', updated: Date.now() })
    if (saveTimer) return true
    isDirty = false
    $('saved').textContent = '已儲存'
    return true
  } catch (error) {
    console.error(error)
    $('saved').textContent = '沒有存到，請先存成 .gp'
    return false
  }
}

function scheduleSave() {
  isDirty = true
  $('saved').textContent = '儲存中…'
  clearTimeout(saveTimer)
  saveTimer = setTimeout(saveNow, SAVE_DELAY_MS)
}

function render() {
  const tracks = $('all-tracks').checked ? score.tracks.map((_, i) => i) : [cur.track]
  api.renderScore(score, tracks)
}

function show(json, cursor, loaded = E.load(json)) {
  score = loaded
  song = { ...song, json }
  cur = E.clampCursor(score, cursor)
  render()
  refresh()
}

async function openSong(next, json) {
  if (isDirty && !await saveNow() && !confirm('目前的譜沒有存進瀏覽器，離開會失去修改。仍要離開？')) return false
  isDirty = false
  api.stop()
  song = { id: next }
  undoStack = []
  redoStack = []
  lastDigit = null
  show(json, START_CURSOR)
  localStorage.setItem('last-song', next)
  $('scroller').scrollTop = 0
  return true
}

const createSong = async newScore => {
  if (await openSong(crypto.randomUUID(), E.serialize(newScore))) scheduleSave()
}

/** 所有修改都走這裡：在副本上改，成功才換掉目前的樂譜。change 可回傳新游標。 */
function commit(change) {
  const draft = E.load(song.json)
  const nextCursor = change(draft) ?? cur
  const json = E.serialize(draft)
  if (json === song.json) { setCursor(nextCursor); return }
  const loaded = E.load(json) // 先確認讀得回來，再動復原紀錄
  undoStack = [...undoStack, { json: song.json, cur }].slice(-UNDO_LIMIT)
  redoStack = []
  lastDigit = null
  show(json, nextCursor, loaded)
  scheduleSave()
}

function stepHistory(from, to) {
  const entry = from.at(-1)
  if (!entry) return
  const current = { json: song.json, cur }
  const rest = from.slice(0, -1)
  lastDigit = null
  if (to === 'redo') { undoStack = rest; redoStack = [...redoStack, current] } else { redoStack = rest; undoStack = [...undoStack, current] }
  show(entry.json, entry.cur)
  scheduleSave()
}
const undo = () => stepHistory(undoStack, 'redo')
const redo = () => stepHistory(redoStack, 'undo')

// ---------- 游標 ----------
const editable = () => E.isFretted(E.staffAt(score, cur))

function setCursor(next) {
  const trackChanged = next.track !== cur.track
  cur = E.clampCursor(score, next)
  if (trackChanged && !$('all-tracks').checked) render()
  refresh()
}

/** 六線譜那一列的位置：同一拍有五線譜與六線譜兩組座標，六線譜在下面。 */
function tabBounds(beat) {
  const all = api.boundsLookup?.findBeats(beat)
  return all?.length ? all.reduce((low, item) => item.barBounds.visualBounds.y > low.barBounds.visualBounds.y ? item : low) : null
}

const lineY = (bar, string, count) => bar.y + bar.h * (count - string) / (count - 1)

function drawCursor(scroll = true) {
  const box = $('cursor')
  const bounds = score && editable() ? tabBounds(E.beatAt(score, cur)) : null
  box.hidden = !bounds
  if (!bounds) return
  const bar = bounds.barBounds.visualBounds
  const count = E.staffAt(score, cur).tuning.length
  const size = bar.h / (count - 1) + 4
  const offset = $('notation').offsetTop
  const x = bounds.onNotesX
  Object.assign(box.style, { left: `${x - size / 2 - 1}px`, top: `${offset + lineY(bar, cur.string, count) - size / 2}px`, width: `${size + 2}px`, height: `${size}px` })
  if (scroll && !playing) box.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

function moveRight() {
  const beats = E.voiceAt(score, cur).beats
  if (cur.beat + 1 < beats.length) return setCursor({ ...cur, beat: cur.beat + 1 })
  if (editable() && !E.beatAt(score, cur).isEmpty) {
    const { used, total } = E.barTicks(score, cur)
    if (used < total) {
      let appended = false
      commit(draft => { appended = E.appendBeat(draft, cur, pen); return appended ? { ...cur, beat: cur.beat + 1 } : cur })
      if (appended) return
    }
  }
  if (cur.bar + 1 < score.masterBars.length) return setCursor({ ...cur, bar: cur.bar + 1, beat: 0 })
  commit(draft => { E.insertBarAfter(draft, cur.bar); return { ...cur, bar: cur.bar + 1, beat: 0 } })
}

function moveLeft() {
  if (cur.beat > 0) setCursor({ ...cur, beat: cur.beat - 1 })
  else if (cur.bar > 0) setCursor({ ...cur, bar: cur.bar - 1, beat: Infinity })
}

// ---------- 編輯 ----------
const requireStrings = () => { if (!editable()) throw new Error('這一軌沒有弦（例如鼓），只能看和播放') }

function preview() {
  const note = E.noteAt(score, cur)
  if (note && !playing && api.isReadyForPlayback) api.playNote(note)
}

function putFret(fret) {
  requireStrings()
  commit(draft => E.setFret(draft, cur, fret, pen))
  preview()
}

function typeDigit(digit) {
  const place = JSON.stringify(cur)
  const joined = lastDigit?.place === place && Date.now() - lastDigit.time < DIGIT_WINDOW_MS ? lastDigit.value * 10 + digit : digit
  const fret = joined <= E.MAX_FRET ? joined : digit
  putFret(fret)
  lastDigit = { place, value: fret, time: Date.now() }
}

function setPen(change) {
  requireStrings()
  const beat = E.beatAt(score, cur)
  const base = beat.isEmpty ? pen : penOf(beat)
  pen = { ...base, ...change }
  if (beat.isEmpty) refresh()
  else commit(draft => E.setRhythm(draft, cur, pen))
}

const penOf = beat => ({ duration: beat.duration, dots: beat.dots, triplet: beat.tupletNumerator === 3 && beat.tupletDenominator === 2 })
const activePen = () => { const beat = E.beatAt(score, cur); return beat.isEmpty ? pen : penOf(beat) }

function toggleTechnique(technique) {
  requireStrings()
  const wanted = !E.hasTechnique(score, cur, technique)
  commit(draft => E.toggleTechnique(draft, cur, technique))
  // 擊弦、滑音、延音要有相連的音，引擎找不到就會自動取消
  if (wanted && !E.hasTechnique(score, cur, technique)) showMessage(technique.id === 'tie' ? '前面同一條弦沒有音可以延續' : '先輸入同一條弦的下一個音，再回來加這個技巧')
}

const actions = {
  dot: () => setPen({ dots: activePen().dots ? 0 : 1 }),
  triplet: () => setPen({ triplet: !activePen().triplet }),
  rest: () => { requireStrings(); commit(draft => E.makeRest(draft, cur, pen)) },
  delete: () => { requireStrings(); commit(draft => E.deleteAt(draft, cur)) },
  'insert-beat': () => { requireStrings(); commit(draft => E.insertBeat(draft, cur, activePen())) },
  'add-bar': () => commit(draft => { E.insertBarAfter(draft, cur.bar); return { ...cur, bar: cur.bar + 1, beat: 0 } }),
  'delete-bar': () => commit(draft => { E.deleteBar(draft, cur.bar); return { ...cur, beat: 0 } }),
  'copy-bar': () => { clip = { json: song.json, cur }; refresh(); showMessage(`已複製第 ${cur.bar + 1} 小節`) },
  'paste-bar': () => { if (clip) commit(draft => { E.pasteBar(draft, cur, clip); return { ...cur, beat: 0 } }) },
  'repeat-start': () => commit(draft => { const bar = draft.masterBars[cur.bar]; bar.isRepeatStart = !bar.isRepeatStart }),
  'repeat-end': () => commit(draft => { const bar = draft.masterBars[cur.bar]; bar.repeatCount = bar.repeatCount ? 0 : 2 }),
  undo, redo,
  play: () => playPause(),
  stop: () => api.stop(),
  metronome: () => { api.metronomeVolume = api.metronomeVolume ? 0 : 1; refresh() },
  countin: () => { api.countInVolume = api.countInVolume ? 0 : 1; refresh() },
  loop: () => { api.isLooping = !api.isLooping; refresh() },
  print: () => {
    try { api.print() } catch (error) { console.error(error); throw new Error('瀏覽器擋住了列印視窗，請允許這個網頁開啟彈出視窗') }
  },
  'save-midi': () => api.downloadMidi(),
  'save-gp': () => saveGp(),
  open: () => $('file').click(),
  new: () => newSongDialog(),
  'add-track': () => addTrackDialog(),
  'track-settings': () => trackDialog(),
  library: () => libraryDialog(),
}

function playPause() {
  if (!playing && api.playerState === 0 && !api.playbackRange) {
    const start = api.tickCache?.getBeatStart(E.beatAt(score, cur))
    if (start !== undefined) api.tickPosition = start
  }
  api.playPause()
}

function saveGp() {
  const data = new at.exporter.Gp7Exporter().export(score, api.settings)
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' }))
  link.download = `${(score.title || '未命名樂譜').replace(/[/\\:]/g, '-')}.gp`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// ---------- 畫面 ----------
const press = (element, on) => element.setAttribute('aria-pressed', String(Boolean(on)))
const setValue = (id, value) => { if (document.activeElement !== $(id)) $(id).value = value }

function refresh() {
  if (!score) return
  const beat = E.beatAt(score, cur)
  const note = E.noteAt(score, cur)
  const master = score.masterBars[cur.bar]
  const current = activePen()
  const canEdit = editable()
  for (const button of document.querySelectorAll('[data-duration]')) press(button, Number(button.dataset.duration) === current.duration)
  press($('dot'), current.dots)
  press($('triplet'), current.triplet)
  press($('rest'), !beat.isEmpty && beat.isRest)
  for (const technique of E.TECHNIQUES) {
    const button = $(`technique-${technique.id}`)
    press(button, canEdit && E.hasTechnique(score, cur, technique))
    button.disabled = !canEdit || (technique.level === 'note' && !note)
  }
  $('bend').disabled = !canEdit || !note
  $('bend').value = E.bendKind(note)
  press($('repeat-start'), master.isRepeatStart)
  press($('repeat-end'), master.repeatCount)
  press($('metronome'), api.metronomeVolume)
  press($('countin'), api.countInVolume)
  press($('loop'), api.isLooping)
  $('undo').disabled = !undoStack.length
  $('redo').disabled = !redoStack.length
  $('paste-bar').disabled = !clip
  setValue('title', score.title)
  setValue('tempo', score.tempo)
  setValue('chord', beat.chord?.name ?? '')
  setValue('text', beat.text ?? '')
  setValue('section', master.section?.text ?? '')
  setValue('timesig', `${master.timeSignatureNumerator}/${master.timeSignatureDenominator}`)
  $('key').value = E.staffAt(score, cur).bars[cur.bar].keySignature
  $('track').replaceChildren(...score.tracks.map((track, i) => new Option(track.name || `音軌 ${i + 1}`, i, false, i === cur.track)))
  document.title = `${score.title || '未命名樂譜'}｜六線譜編輯器`
  const { used, total } = E.barTicks(score, cur)
  const quarters = ticks => Number((ticks / 960).toFixed(2))
  const fill = used > total ? `，超出 ${quarters(used - total)} 個四分音符` : used && used < total ? `，還差 ${quarters(total - used)} 個四分音符` : ''
  $('status').textContent = `第 ${cur.bar + 1}／${score.masterBars.length} 小節，第 ${cur.beat + 1} 個音${fill}`
  drawFretboard()
  drawCursor()
}

let fretboardShape = ''
function drawFretboard() {
  const board = $('fretboard')
  board.hidden = !editable()
  if (board.hidden) return
  const tuning = [...E.staffAt(score, cur).tuning]
  const shape = tuning.join()
  if (shape !== fretboardShape) {
    fretboardShape = shape
    board.style.gridTemplateColumns = `44px repeat(${E.MAX_FRET + 1}, 1fr)`
    const strings = tuning.flatMap((pitch, row) => {
      const name = document.createElement('span')
      name.textContent = at.model.Tuning.getTextForTuning(pitch, false)
      name.dataset.stringName = tuning.length - row
      return [name, ...Array.from({ length: E.MAX_FRET + 1 }, (_, fret) => {
        const button = document.createElement('button')
        button.textContent = fret
        button.tabIndex = -1
        button.dataset.string = tuning.length - row
        button.dataset.fret = fret
        button.setAttribute('aria-label', `第 ${row + 1} 弦第 ${fret} 格`)
        return button
      })]
    })
    board.replaceChildren(...strings)
  }
  const beat = E.beatAt(score, cur)
  for (const cell of board.querySelectorAll('button')) press(cell, beat.getNoteOnString(Number(cell.dataset.string))?.fret === Number(cell.dataset.fret))
  for (const name of board.querySelectorAll('span')) name.classList.toggle('active-string', Number(name.dataset.stringName) === cur.string)
}

// ---------- 對話框 ----------
const askDialog = dialog => new Promise(resolve => {
  dialog.returnValue = ''
  dialog.addEventListener('close', () => resolve(dialog.returnValue), { once: true })
  dialog.showModal()
})

const parseTimeSignature = text => {
  const match = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(text)
  if (!match) throw new Error('拍號請寫成 4/4、6/8 這種格式')
  return [Number(match[1]), Number(match[2])]
}

const instrumentForm = document.querySelector('#instrument-dialog form')
const fillTunings = () => {
  const { tunings } = E.INSTRUMENTS[instrumentForm.instrument.value]
  instrumentForm.tuning.replaceChildren(...Object.entries(tunings).map(([label, value]) => new Option(label, value)))
}

async function askInstrument(heading, isNew) {
  $('instrument-heading').textContent = heading
  instrumentForm.custom.value = ''
  instrumentForm.title.value = ''
  for (const field of instrumentForm.querySelectorAll('[data-only=new]')) field.hidden = !isNew
  if (await askDialog($('instrument-dialog')) !== 'ok') return null
  return { instrument: instrumentForm.instrument.value, tuning: instrumentForm.custom.value.trim() || instrumentForm.tuning.value }
}

async function newSongDialog() {
  const choice = await askInstrument('新樂譜', true)
  if (!choice) return
  const [numerator, denominator] = parseTimeSignature(instrumentForm.timesig.value)
  const fresh = E.newScore({ ...choice, title: instrumentForm.elements.title.value.trim() })
  E.setTimeSignature(fresh, 0, numerator, denominator)
  E.setTempo(fresh, Number(instrumentForm.tempo.value))
  await createSong(fresh)
}

async function addTrackDialog() {
  const choice = await askInstrument('加音軌', false)
  if (choice) commit(draft => { E.addTrack(draft, choice.instrument, choice.tuning); return { ...cur, track: draft.tracks.length - 1, staff: 0, voice: 0, beat: 0 } })
}

async function trackDialog() {
  const form = document.querySelector('#track-dialog form')
  const fields = form.elements
  const track = score.tracks[cur.track]
  const staff = E.staffAt(score, cur)
  const tuningText = [...staff.tuning].map(pitch => at.model.Tuning.getTextForTuning(pitch, true)).join(' ')
  fields.name.value = track.name
  fields.tuning.value = tuningText
  fields.tuning.disabled = !editable()
  fields.capo.value = staff.capo
  fields.volume.value = track.playbackInfo.volume
  form.querySelector('[value=delete]').disabled = score.tracks.length === 1
  const answer = await askDialog($('track-dialog'))
  if (answer === 'delete') commit(draft => { draft.tracks.splice(cur.track, 1); return { ...cur, track: 0, staff: 0, voice: 0 } })
  if (answer !== 'ok') return
  commit(draft => {
    const target = draft.tracks[cur.track]
    target.name = fields.name.value.trim()
    target.playbackInfo.volume = Number(fields.volume.value)
    E.staffAt(draft, cur).capo = Math.min(Math.max(Number(fields.capo.value) || 0, 0), 12)
    if (fields.tuning.value.trim() !== tuningText) E.setTuning(draft, cur, fields.tuning.value)
  })
}

async function libraryDialog() {
  if (saveTimer) await saveNow()
  const songs = await listSongs()
  $('songs').replaceChildren(...songs.map(item => {
    const row = document.createElement('li')
    const openButton = document.createElement('button')
    openButton.className = 'open-song'
    openButton.textContent = `${item.title}（${new Date(item.updated).toLocaleString('zh-TW', { dateStyle: 'short', timeStyle: 'short' })}）`
    openButton.onclick = attempt(async () => { $('library-dialog').close(); await openSong(item.id, item.json) })
    const remove = document.createElement('button')
    remove.className = 'danger'
    remove.textContent = '刪除'
    remove.disabled = item.id === song.id
    remove.title = remove.disabled ? '這是目前開著的譜' : ''
    remove.onclick = attempt(async () => {
      if (!confirm(`刪除「${item.title}」？刪掉後無法復原。`)) return
      await deleteSong(item.id)
      row.remove()
    })
    row.append(openButton, remove)
    return row
  }))
  if (!$('library-dialog').open) $('library-dialog').showModal()
}

async function importFile(file) {
  let imported
  try {
    imported = at.importer.ScoreLoader.loadScoreFromBytes(new Uint8Array(await file.arrayBuffer()), api.settings)
  } catch (error) {
    console.error(error)
    throw new Error(`打不開「${file.name}」，請確認是 Guitar Pro 或 MusicXML 檔`)
  }
  if (!imported.title) imported.title = file.name.replace(/\.[^.]+$/, '')
  await createSong(imported)
}

// ---------- 事件 ----------
for (const technique of E.TECHNIQUES) {
  const button = document.createElement('button')
  button.id = `technique-${technique.id}`
  button.textContent = technique.label
  button.title = technique.title
  button.onclick = attempt(() => toggleTechnique(technique))
  $('techniques').append(button)
}
$('key').append(...Object.entries(KEYS).sort((a, b) => a[0] - b[0]).map(([value, label]) => new Option(`${label} 大調`, value)))
instrumentForm.instrument.append(...Object.entries(E.INSTRUMENTS).map(([id, { label }]) => new Option(label, id)))
instrumentForm.instrument.onchange = fillTunings
fillTunings()

for (const [id, action] of Object.entries(actions)) $(id).onclick = attempt(action)
for (const button of document.querySelectorAll('[data-duration]')) button.onclick = attempt(() => setPen({ duration: Number(button.dataset.duration) }))
// 滑鼠點工具列後把焦點還給樂譜，快速鍵才不會按到按鈕
document.querySelector('header').addEventListener('pointerup', event => { if (event.target.closest('button')) setTimeout(() => event.target.closest('button').blur()) })

/** 欄位改值才寫入；失敗就還原成目前的值。 */
const bindField = (id, apply) => {
  $(id).addEventListener('change', attempt(() => {
    const value = $(id).value.trim()
    $(id).blur()
    try { commit(draft => apply(draft, value)) } finally { refresh() }
  }))
}
bindField('title', (draft, value) => { draft.title = value })
bindField('tempo', (draft, value) => E.setTempo(draft, Number(value)))
bindField('chord', (draft, value) => E.setChord(draft, cur, value))
bindField('text', (draft, value) => { E.beatAt(draft, cur).text = value || null })
bindField('section', (draft, value) => E.setSection(draft, cur.bar, value))
bindField('timesig', (draft, value) => E.setTimeSignature(draft, cur.bar, ...parseTimeSignature(value)))
bindField('key', (draft, value) => E.setKeySignature(draft, cur.bar, Number(value)))
bindField('bend', (draft, value) => E.setBend(E.noteAt(draft, cur), value))
$('speed').onchange = () => { api.playbackSpeed = Number($('speed').value); $('speed').blur() }
$('track').onchange = () => { setCursor({ ...cur, track: Number($('track').value), staff: 0, voice: 0, beat: 0 }); $('track').blur() }
$('all-tracks').onchange = () => { render(); $('all-tracks').blur() }
$('view').onchange = () => {
  api.settings.display.staveProfile = $('view').value === 'tab' ? at.StaveProfile.Tab : at.StaveProfile.ScoreTab
  api.updateSettings()
  api.render()
  $('view').blur()
}
$('file').onchange = attempt(async () => {
  const [file] = $('file').files
  $('file').value = ''
  if (file) await importFile(file)
})
document.addEventListener('dragover', event => event.preventDefault())
document.addEventListener('drop', attempt(async event => {
  event.preventDefault()
  if (event.dataTransfer.files[0]) await importFile(event.dataTransfer.files[0])
}))

$('fretboard').addEventListener('click', attempt(event => {
  const cell = event.target.closest('button')
  if (!cell) return
  cell.blur()
  cur = { ...cur, string: Number(cell.dataset.string) }
  if (E.noteAt(score, cur)?.fret === Number(cell.dataset.fret)) actions.delete()
  else putFret(Number(cell.dataset.fret))
}))

$('notation').addEventListener('mousedown', event => {
  if (event.button !== 0 || !api.boundsLookup) return
  const origin = $('notation').getBoundingClientRect()
  const x = event.clientX - origin.left
  const y = event.clientY - origin.top
  const beat = api.boundsLookup.getBeatAtPos(x, y)
  if (!beat) return
  document.activeElement?.blur()
  const { voice } = beat
  const { staff } = voice.bar
  const next = { track: staff.track.index, staff: staff.index, bar: voice.bar.index, voice: voice.index, beat: beat.index, string: cur.string }
  const count = staff.tuning.length
  const bounds = tabBounds(beat)
  if (E.isFretted(staff) && bounds) {
    const bar = bounds.barBounds.visualBounds
    const gap = bar.h / (count - 1)
    const clicked = api.boundsLookup.getNoteAtPos(beat, x, y)
    if (y >= bar.y - gap) next.string = count - Math.round((y - bar.y) / gap)
    else if (clicked) next.string = clicked.string
  }
  setCursor(next)
})

const isTyping = target => target.closest('input:not([type=checkbox]), select, textarea')
const techniqueKeys = new Map(E.TECHNIQUES.filter(t => t.key).map(t => [t.key, t]))
const moves = {
  ArrowRight: moveRight,
  ArrowLeft: moveLeft,
  ArrowUp: () => setCursor({ ...cur, string: cur.string + 1 }),
  ArrowDown: () => setCursor({ ...cur, string: cur.string - 1 }),
  Home: () => setCursor({ ...cur, beat: 0 }),
  End: () => setCursor({ ...cur, beat: Infinity }),
  Delete: actions.delete,
  Backspace: actions.delete,
  Insert: actions['insert-beat'],
  ',': actions['insert-beat'],
  '.': actions.dot,
  '/': actions.triplet,
  r: actions.rest,
  '+': () => setPen({ duration: Math.min(activePen().duration * 2, 64) }),
  '=': () => setPen({ duration: Math.min(activePen().duration * 2, 64) }),
  '-': () => setPen({ duration: Math.max(activePen().duration / 2, 1) }),
  ' ': actions.play,
}
const commands = { z: undo, y: redo, c: actions['copy-bar'], v: actions['paste-bar'], s: actions['save-gp'] }

document.addEventListener('keydown', attempt(event => {
  if (!score || document.querySelector('dialog[open]') || isTyping(event.target)) return
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
  if (event.metaKey || event.ctrlKey) {
    const command = key === 'z' && event.shiftKey ? redo : commands[key]
    if (!command) return
    event.preventDefault()
    return command()
  }
  if (event.altKey || (event.target.closest('button') && (key === ' ' || key === 'Enter'))) return
  if (/^\d$/.test(key)) { event.preventDefault(); return typeDigit(Number(key)) }
  const action = moves[key] ?? (techniqueKeys.has(key) && (() => toggleTechnique(techniqueKeys.get(key))))
  if (!action) return
  event.preventDefault()
  return action()
}))

api.postRenderFinished.on(() => drawCursor())
api.playerReady.on(() => { $('play').disabled = false })
api.playerStateChanged.on(({ state }) => { playing = state === 1; document.body.classList.toggle('playing', playing); $('play').textContent = playing ? '暫停' : '播放' })
api.error.on(error => { console.error(error); showMessage(`樂譜引擎錯誤：${error.message}`) })
document.addEventListener('visibilitychange', () => { if (document.hidden && saveTimer) saveNow() })

window.addEventListener('beforeunload', event => { if (isDirty) event.preventDefault() })

/** 舊版編輯器的譜只搬一次；舊資料留在原處當備份。 */
async function importLegacy() {
  const raw = localStorage.getItem(LEGACY_KEY)
  if (!raw || localStorage.getItem('legacy-tab-imported')) return
  try {
    const old = convertLegacy(JSON.parse(raw))
    if (old) {
      const id = crypto.randomUUID()
      const title = old.title || '舊版樂譜'
      await putSong({ id, json: E.serialize(old), title, updated: Date.now() })
      if (!localStorage.getItem('last-song')) localStorage.setItem('last-song', id)
      showMessage(`舊版編輯器的「${title}」已放進「我的樂譜」`)
    }
    localStorage.setItem('legacy-tab-imported', '1')
  } catch (error) {
    console.error(error)
    showMessage('舊版編輯器的譜轉換失敗，舊資料仍保留在瀏覽器裡')
  }
}

async function start() {
  await importLegacy()
  const last = localStorage.getItem('last-song')
  const saved = last ? await getSong(last) : null
  if (saved) { await openSong(saved.id, saved.json); $('saved').textContent = '已儲存' } else await createSong(E.newScore())
}
attempt(start)()
