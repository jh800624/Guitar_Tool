// 「錄音轉譜」視窗：預備拍 → 錄音 → 辨識 → 確認後寫進樂譜。
import * as E from './edit.mjs'
import { writeNotes, estimateTempo } from './transcribe.mjs'
import { startRecording, listInputs, decodeFile, analyze, toWav } from './listen.mjs'

const at = globalThis.alphaTab
const dialog = document.getElementById('record-dialog')
const part = name => dialog.querySelector(`[data-part=${name}]`)
const form = dialog.querySelector('form').elements
const DEVICE_KEY = 'record-device'
const CLICK_KEY = 'record-click'

let host = null // { getScore, getJson, getCursor, commit, stopPlayback }
let session = null // 正在錄的那一次
let take = null // { notesAt, tempo, isFile, shift }
let runId = 0 // 關掉視窗或重錄後，舊的辨識結果就不再套用
let preview = null
let audioUrl = null

const show = name => {
  dialog.dataset.step = name
  part('error').hidden = true
  const focus = { count: 'stop', review: 'write' }[name]
  if (focus) part(focus).focus()
}
const fail = error => { console.error(error); show(take ? 'review' : 'failed'); part('error').textContent = error.message; part('error').hidden = false }

function renderPreview(score, track, range) {
  preview ??= new at.AlphaTabApi(part('preview'), {
    core: { fontDirectory: new URL('./vendor/font/', import.meta.url).href, useWorkers: false, enableLazyLoading: false },
    display: { staveProfile: 'ScoreTab', scale: 0.8, resources: { tablatureFont: '13px Inter, sans-serif', staffLineColor: '#c4c4c4', barSeparatorColor: '#888888' } },
    notation: { rhythmMode: 'ShowWithBars', elements: { scoreTitle: false, scoreSubTitle: false, scoreArtist: false, trackNames: false, guitarTuning: false } },
    player: { playerMode: 'Disabled' },
  })
  preview.settings.display.startBar = range.first + 1
  preview.settings.display.barCount = range.count
  preview.updateSettings()
  preview.renderScore(score, [track])
}

const hasNotes = score => { let found = false; E.forEachNote(score, () => { found = true }); return found }

function transcribeInto(draft) {
  const cur = host.getCursor()
  const { tuning, capo } = E.staffAt(draft, cur)
  const tempo = take.isFile ? Number(form.tempo.value) : take.tempo
  if (!(tempo >= 20 && tempo <= 400)) throw new Error('速度要在 20 到 400 之間')
  // 音檔沒有節拍器，把聽到的第一個音當成第一拍
  const heard = take.notesAt(form.sensitivity.value, Math.min(...tuning) + capo, Math.max(...tuning) + capo + E.MAX_FRET)
  const zero = take.isFile && heard.length ? Math.min(...heard.map(note => note.start)) : 0
  if (take.isFile && !hasNotes(draft)) E.setTempo(draft, tempo)
  return writeNotes(draft, cur, heard.map(note => ({ ...note, start: note.start - zero })), { tempo, grid: form.grid.value, single: form.mode.value === 'single', shift: take.shift })
}

function updateReview() {
  part('write').disabled = true
  part('error').hidden = true
  try {
    const draft = E.load(host.getJson())
    const range = transcribeInto(draft)
    renderPreview(E.load(E.serialize(draft)), host.getCursor().track, range)
    part('summary').textContent = `聽到 ${range.notes} 個音，會寫在第 ${range.first + 1} 到 ${range.first + range.count} 小節`
    part('write').disabled = false
  } catch (error) {
    part('summary').textContent = ''
    fail(error)
  }
}

async function process(recording, details) {
  const id = ++runId
  take = null
  show('analyze')
  part('progress').value = 0
  const notesAt = await analyze(recording, ratio => { if (id === runId) part('progress').value = ratio })
  if (id !== runId) return
  take = { ...details, notesAt, shift: 0 }
  URL.revokeObjectURL(audioUrl)
  audioUrl = URL.createObjectURL(toWav(recording))
  part('audio').src = audioUrl
  for (const field of dialog.querySelectorAll('[data-only=file]')) field.hidden = !take.isFile
  if (take.isFile) {
    const { tuning } = E.staffAt(host.getScore(), host.getCursor())
    form.tempo.value = estimateTempo(notesAt('normal', Math.min(...tuning), Math.max(...tuning) + E.MAX_FRET)) ?? host.getScore().tempo
  }
  show('review')
  updateReview()
}

async function fillDevices() {
  const devices = await listInputs()
  form.device.replaceChildren(new Option('系統預設', ''), ...devices.map(device => new Option(device.label, device.deviceId)))
  form.device.value = localStorage.getItem(DEVICE_KEY) ?? ''
  if (form.device.selectedIndex < 0) form.device.value = ''
}

async function record() {
  const id = ++runId
  take = null
  part('audio').pause()
  const score = host.getScore()
  const master = score.masterBars[host.getCursor().bar]
  const beatsPerBar = master.timeSignatureNumerator
  const { tempo } = score
  show('count')
  part('count').textContent = ''
  part('hint').textContent = '準備中，瀏覽器可能會詢問麥克風權限'
  part('level').value = 0
  try {
    const started = await startRecording({
      deviceId: form.device.value || localStorage.getItem(DEVICE_KEY) || undefined,
      secondsPerBeat: 60 / tempo * 4 / master.timeSignatureDenominator,
      beatsPerBar,
      keepClick: form.click.checked,
      onLevel: peak => { part('level').value = Math.max(peak, part('level').value * 0.9) },
      onBeat: beat => {
        const isCountIn = beat < 0
        dialog.dataset.step = isCountIn ? 'count' : 'record'
        part('count').textContent = isCountIn ? beatsPerBar + beat + 1 : beat % beatsPerBar + 1
        part('hint').textContent = isCountIn ? '預備拍' : `錄音中，第 ${Math.floor(beat / beatsPerBar) + 1} 小節`
      },
    })
    if (id !== runId) { started.cancel(); return }
    session = started
    fillDevices()
    const recording = await session.done
    session = null
    if (!recording || id !== runId) return
    await process(recording, { isFile: false, tempo })
  } catch (error) {
    session = null
    if (id !== runId) return
    if (error.cause?.name === 'OverconstrainedError') localStorage.removeItem(DEVICE_KEY)
    fail(error)
  }
}

function open() {
  const cur = host.getCursor()
  if (!E.isFretted(E.staffAt(host.getScore(), cur))) throw new Error('請先切到吉他、貝斯或烏克麗麗音軌')
  host.stopPlayback()
  dialog.showModal()
}

export const openRecorder = () => { open(); return record() }
export async function openAudioFile(file) {
  open()
  try { show('analyze'); await process(await decodeFile(file), { isFile: true }) } catch (error) { fail(error) }
}

export function setUpRecorder(options) {
  host = options
  form.click.checked = localStorage.getItem(CLICK_KEY) !== 'off'
  form.click.onchange = () => localStorage.setItem(CLICK_KEY, form.click.checked ? 'on' : 'off')
  form.device.onchange = () => localStorage.setItem(DEVICE_KEY, form.device.value)
  for (const name of ['grid', 'mode', 'sensitivity', 'tempo']) form[name].onchange = updateReview
  part('earlier').onclick = () => { take = { ...take, shift: take.shift - 1 }; updateReview() }
  part('later').onclick = () => { take = { ...take, shift: take.shift + 1 }; updateReview() }
  part('stop').onclick = () => session?.stop()
  part('again').onclick = record
  part('cancel').onclick = () => dialog.close()
  part('write').onclick = () => {
    try {
      host.commit(draft => { const range = transcribeInto(draft); return { ...host.getCursor(), bar: range.first, beat: 0 } })
      dialog.close()
    } catch (error) { fail(error) }
  }
  dialog.addEventListener('close', () => { runId++; session?.cancel(); session = null; take = null; part('audio').pause() })
}
