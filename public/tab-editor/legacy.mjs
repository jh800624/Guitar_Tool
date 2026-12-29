// 把舊版 TAB 編輯器存在 localStorage 的譜轉成新格式（只讀，不改舊資料）。
import * as E from './edit.mjs'
const { Beat, Note, Voice, Automation, Tuning } = globalThis.alphaTab.model

export const LEGACY_KEY = 'guitar-tool-tab-v1'
const DURATIONS = { w: 1, h: 2, q: 4, 8: 8, 16: 16 }
const KEYS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6 }
const STANDARD = [64, 59, 55, 50, 45, 40]
const SLIDE_TO_NEXT = 1
const SLIDE_OUT = { slide_up: 3, slide_down: 4 }

const voicesOf = measure => measure.voices ?? [{ beats: measure.beats ?? [] }]
const notesOf = beat => (beat?.isRest ? [] : beat?.strings ?? [])

function addNotes(beat, source, stringCount) {
  const effects = source.effects ?? []
  for (const { string, fret } of notesOf(source)) {
    if (!(string >= 1 && string <= stringCount && fret >= 0 && fret <= E.MAX_FRET)) continue
    const note = new Note()
    note.string = stringCount + 1 - string // 舊版第 1 弦是最細弦，新版相反
    note.fret = fret
    note.isPalmMute = effects.includes('palm_mute')
    note.isLetRing = effects.includes('let_ring')
    note.isDead = source.technique === 'mute' || effects.includes('dead_note')
    note.vibrato = source.technique === 'vibrato' ? 1 : 0
    if (source.technique === 'harmonic') { note.harmonicType = 1; note.harmonicValue = fret }
    if (source.technique === 'bend') E.setBend(note, 'full')
    if (source.technique === 'release') E.setBend(note, 'release')
    beat.addNote(note)
  }
}

/** 擊勾弦、滑音、延音要看同一條弦的下一個音。 */
function linkNotes(sources, beats) {
  sources.forEach((source, i) => {
    for (const note of beats[i].notes) {
      const next = beats[i + 1]?.getNoteOnString(note.string)
      if (next && 'hp'.includes(source.technique || ' ')) note.isHammerPullOrigin = true
      if (source.technique in SLIDE_OUT) note.slideOutType = next ? SLIDE_TO_NEXT : SLIDE_OUT[source.technique]
      if (source.tie && next?.fret === note.fret) next.isTieDestination = true
    }
  })
}

function fillTrack(track, old, key) {
  const [staff] = track.staves
  const tuning = old.tuning ?? STANDARD
  const voiceCount = Math.max(...old.measures.map(measure => voicesOf(measure).length))
  track.name = old.name || track.name
  track.playbackInfo.isMute = Boolean(old.muted)
  track.playbackInfo.isSolo = Boolean(old.solo)
  staff.stringTuning = Tuning.findTuning(tuning) ?? new Tuning('', tuning, false)
  staff.bars.forEach((bar, index) => {
    bar.keySignature = KEYS[key] ?? 0
    const voices = old.measures[index] ? voicesOf(old.measures[index]) : []
    bar.voices = []
    for (let v = 0; v < voiceCount; v++) {
      const sources = (voices[v]?.beats ?? []).filter(beat => DURATIONS[beat.duration])
      const voice = new Voice()
      bar.addVoice(voice)
      const isBlank = !sources.some(source => source.isRest || notesOf(source).length)
      const beats = (isBlank ? [{}] : sources).map(source => {
        const beat = new Beat()
        beat.showDynamics = false
        beat.isEmpty = isBlank
        voice.addBeat(beat)
        if (isBlank) return beat
        beat.duration = DURATIONS[source.duration]
        beat.dots = source.dots || 0
        if (source.tuplet) { beat.tupletNumerator = source.tuplet.actual; beat.tupletDenominator = source.tuplet.normal }
        beat.tap = source.technique === 'tapping'
        addNotes(beat, source, tuning.length)
        return beat
      })
      if (!isBlank) linkNotes(sources, beats)
    }
  })
}

/** 回傳新樂譜；沒有任何音符就回傳 null。 */
export function convertLegacy(saved) {
  const old = saved?.score ?? (saved?.measures && { metadata: saved, tracks: [{ measures: saved.measures }] })
  const tracks = old?.tracks?.filter(track => track.measures?.length) ?? []
  const hasNotes = tracks.some(track => track.measures.some(measure => voicesOf(measure).some(voice => voice.beats.some(beat => notesOf(beat).length))))
  if (!hasNotes) return null
  const { title, artist, key, bpm } = old.metadata
  const longest = tracks.reduce((a, b) => (b.measures.length > a.measures.length ? b : a)).measures
  const score = E.newScore({ title: title || '', tempo: bpm >= 20 && bpm <= 400 ? bpm : 120, bars: longest.length })
  score.artist = artist || ''
  for (const _ of tracks.slice(1)) E.addTrack(score, 'steel')
  longest.forEach((measure, index) => {
    const master = score.masterBars[index]
    const [top, bottom] = (measure.timeSig || '4/4').split('/').map(Number)
    master.timeSignatureNumerator = top
    master.timeSignatureDenominator = bottom
    master.isRepeatStart = Boolean(measure.repeatStart)
    master.repeatCount = measure.repeatEnd || 0
    const change = measure.tempoEvents?.find(event => event.beat === 0)
    if (change) master.tempoAutomations = [Automation.buildTempoAutomation(false, 0, change.bpm, 2)]
  })
  tracks.forEach((track, index) => fillTrack(score.tracks[index], track, key))
  return score
}
