// 樂譜資料操作（不碰 DOM，可在 node 測試）。需先有全域 alphaTab。
const { model, importer } = globalThis.alphaTab
const { JsonConverter, Note, Beat, Bar, Voice, MasterBar, Chord, Section, Automation, BendPoint, Tuning } = model

export const MAX_FRET = 24
const NOTE_INDEX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const PERCUSSION_CHANNEL = 9

export const INSTRUMENTS = {
  steel: { label: '木吉他', program: 25, tunings: { '標準 EADGBE': 'E4 B3 G3 D3 A2 E2', 'Drop D': 'E4 B3 G3 D3 A2 D2', '降半音': 'Eb4 Bb3 Gb3 Db3 Ab2 Eb2', DADGAD: 'D4 A3 G3 D3 A2 D2', 'Open G': 'D4 B3 G3 D3 G2 D2', 'Open D': 'D4 A3 F#3 D3 A2 D2' } },
  nylon: { label: '古典吉他', program: 24, tunings: { '標準 EADGBE': 'E4 B3 G3 D3 A2 E2', 'Drop D': 'E4 B3 G3 D3 A2 D2' } },
  electric: { label: '電吉他', program: 27, tunings: { '標準 EADGBE': 'E4 B3 G3 D3 A2 E2', 'Drop D': 'E4 B3 G3 D3 A2 D2', '降半音': 'Eb4 Bb3 Gb3 Db3 Ab2 Eb2', '七弦 BEADGBE': 'E4 B3 G3 D3 A2 E2 B1' } },
  distortion: { label: '電吉他（破音）', program: 30, tunings: { '標準 EADGBE': 'E4 B3 G3 D3 A2 E2', 'Drop D': 'E4 B3 G3 D3 A2 D2', '降半音': 'Eb4 Bb3 Gb3 Db3 Ab2 Eb2', '七弦 BEADGBE': 'E4 B3 G3 D3 A2 E2 B1' } },
  bass: { label: '貝斯', program: 33, tunings: { '四弦 EADG': 'G2 D2 A1 E1', '五弦 BEADG': 'G2 D2 A1 E1 B0', 'Drop D': 'G2 D2 A1 D1' } },
  ukulele: { label: '烏克麗麗', program: 24, tunings: { '標準 GCEA': 'A4 E4 C4 G4', '低音 G': 'A4 E4 C4 G3' } },
}

/** 「E4 B3 …」（由最細弦到最粗弦）轉成 MIDI 音高；格式錯就丟錯誤。 */
export function parseTuning(text) {
  const parts = text.trim().split(/[\s,]+/)
  if (parts.length < 3 || parts.length > 10) throw new Error('調弦要 3 到 10 條弦')
  return parts.map(part => {
    const match = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(part)
    if (!match) throw new Error(`看不懂調弦「${part}」，請用像 E4、F#3、Bb2 的寫法`)
    const accidental = { '#': 1, b: -1, '': 0 }[match[2]]
    return NOTE_INDEX[match[1].toUpperCase()] + accidental + (Number(match[3]) + 1) * 12
  })
}

export const load = json => JsonConverter.jsonToScore(json)

export const forEachNote = (score, visit) => {
  for (const track of score.tracks) for (const staff of track.staves) for (const bar of staff.bars)
    for (const voice of bar.voices) for (const beat of voice.beats) for (const note of beat.notes) visit(note)
}

// 引擎用 id 找游標與播放位置；貼上的內容會帶著原本的 id，所以每次存檔都重編
function renumber(score) {
  const next = { bar: 0, voice: 0, beat: 0, note: 0 }
  for (const track of score.tracks) for (const staff of track.staves) for (const bar of staff.bars) {
    bar.id = next.bar++
    for (const voice of bar.voices) {
      voice.id = next.voice++
      for (const beat of voice.beats) {
        beat.id = next.beat++
        for (const note of beat.notes) note.id = next.note++
      }
    }
  }
}

/** 序列化。音符間的連結大多能由旗標重建，先清掉，避免指向已刪除的音符。 */
export function serialize(score) {
  const live = new Set()
  forEachNote(score, note => live.add(note))
  renumber(score)
  for (const note of live) {
    for (const link of ['slurOrigin', 'slurDestination']) if (!live.has(note[link])) note[link] = null
    if (!note.slurOrigin) note.isSlurDestination = false
    note.hammerPullOrigin = note.hammerPullDestination = note.slideOrigin = note.slideTarget = null
  }
  for (const note of live) {
    // 有圓滑線的音符，載入時只認明確的連結，不會自動重找延音來源
    // 延音來源被刪掉就變回一般音；否則引擎會往前找別的音來接，音高就變了
    if (note.tieOrigin && !live.has(note.tieOrigin)) note.isTieDestination = false
    const hasSlur = note.slurOrigin || note.slurDestination
    if (!hasSlur || !live.has(note.tieOrigin)) note.tieOrigin = null
    if (hasSlur && !note.tieOrigin) note.isTieDestination = false
  }
  for (const note of live) if (note.tieDestination?.tieOrigin !== note) note.tieDestination = null
  return JsonConverter.scoreToJson(score)
}

// 介面沒有力度編輯，自己新增的拍就不印預設的 f
const blank = beat => {
  beat.isEmpty = true
  beat.showDynamics = false
  return beat
}

export function newScore({ title = '', instrument = 'steel', tuning, numerator = 4, denominator = 4, tempo = 100, bars = 8 } = {}) {
  const preset = INSTRUMENTS[instrument]
  const text = tuning ?? Object.values(preset.tunings)[0]
  const pitches = parseTuning(text)
  const tex = `\\tempo ${tempo} . \\track "T" \\staff {score tabs} \\tuning (${text.trim().split(/[\s,]+/).join(' ')}) \\instrument ${preset.program} ${instrument === 'bass' ? '\\clef F4 ' : ''}\\ts ${numerator} ${denominator} ${Array(bars).fill('r.1').join(' | ')}`
  const score = importer.ScoreLoader.loadAlphaTex(tex)
  score.title = title
  const track = score.tracks[0]
  track.name = preset.label
  track.shortName = preset.label.slice(0, 4)
  track.staves[0].stringTuning = Tuning.findTuning(pitches) ?? new Tuning('', pitches, false)
  for (const bar of track.staves[0].bars) for (const beat of bar.voices[0].beats) blank(beat)
  return score
}

// 匯入的鼓軌也會帶一組假調弦，不能只看弦數
export const isFretted = staff => !staff.isPercussion && staff.tuning.length > 1

export const staffAt = (score, cur) => score.tracks[cur.track].staves[cur.staff]
export const voiceAt = (score, cur) => staffAt(score, cur).bars[cur.bar].voices[cur.voice]
export const beatAt = (score, cur) => voiceAt(score, cur).beats[cur.beat]
export const noteAt = (score, cur) => beatAt(score, cur).getNoteOnString(cur.string)

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export function clampCursor(score, cur) {
  const track = clamp(cur.track, 0, score.tracks.length - 1)
  const staff = clamp(cur.staff, 0, score.tracks[track].staves.length - 1)
  const { bars, tuning } = score.tracks[track].staves[staff]
  const bar = clamp(cur.bar, 0, bars.length - 1)
  const voice = bars[bar].voices[cur.voice]?.beats.length ? cur.voice : 0
  const beat = clamp(cur.beat, 0, bars[bar].voices[voice].beats.length - 1)
  return { track, staff, bar, voice, beat, string: clamp(cur.string, 1, Math.max(tuning.length, 1)) }
}

export const applyPen = (beat, pen) => {
  beat.duration = pen.duration
  beat.dots = pen.dots
  beat.tupletNumerator = pen.triplet ? 3 : -1
  beat.tupletDenominator = pen.triplet ? 2 : -1
}

const fillEmpty = (beat, pen) => {
  if (!beat.isEmpty) return
  applyPen(beat, pen)
  beat.isEmpty = false
}

export function setFret(score, cur, fret, pen) {
  if (!Number.isInteger(fret) || fret < 0 || fret > MAX_FRET) throw new Error(`琴格要在 0 到 ${MAX_FRET} 之間`)
  const beat = beatAt(score, cur)
  fillEmpty(beat, pen)
  const existing = beat.getNoteOnString(cur.string)
  const note = existing ?? new Note()
  note.fret = fret
  note.isTieDestination = false
  note.isDead = false
  if (note.harmonicType === 1) note.harmonicValue = fret
  if (existing) return
  note.string = cur.string
  beat.addNote(note)
}

/** 刪音符；沒有音符就刪這一拍；只剩一拍就清成空小節。 */
export function deleteAt(score, cur) {
  const voice = voiceAt(score, cur)
  const beat = beatAt(score, cur)
  const note = beat.getNoteOnString(cur.string)
  if (note) beat.removeNote(note)
  else if (beat.notes.length) return
  else if (voice.beats.length > 1) voice.beats.splice(cur.beat, 1)
  else beat.isEmpty = true
}

export function makeRest(score, cur, pen) {
  const beat = beatAt(score, cur)
  fillEmpty(beat, pen)
  for (const note of [...beat.notes]) beat.removeNote(note)
}

export function setRhythm(score, cur, pen) {
  const beat = beatAt(score, cur)
  if (beat.isEmpty) return
  const { tupletNumerator, tupletDenominator } = beat
  applyPen(beat, pen)
  // 介面只有三連音開關，匯入的五連音等其他連音照原樣保留
  if (pen.triplet || tupletNumerator === 3 || tupletNumerator < 1) return
  beat.tupletNumerator = tupletNumerator
  beat.tupletDenominator = tupletDenominator
}

export const barTicks = (score, cur) => ({
  used: voiceAt(score, cur).beats.reduce((sum, beat) => sum + (beat.isEmpty ? 0 : beat.playbackDuration), 0),
  total: score.masterBars[cur.bar].calculateDuration(),
})

const newRest = pen => {
  const beat = new Beat()
  applyPen(beat, pen)
  beat.showDynamics = false
  return beat
}

const TICKS_PER_WHOLE = 3840
const penTicks = pen => TICKS_PER_WHOLE / pen.duration * (2 - 0.5 ** pen.dots) * (pen.triplet ? 2 / 3 : 1)

/** 在小節尾端補一拍；時值放不下就縮短到放得下。回傳是否有補。 */
export function appendBeat(score, cur, pen) {
  const { used, total } = barTicks(score, cur)
  const remaining = total - used
  let fitted = pen
  if (penTicks(fitted) > remaining) fitted = { ...pen, dots: 0, triplet: false }
  while (penTicks(fitted) > remaining && fitted.duration < 64) fitted = { ...fitted, duration: fitted.duration * 2 }
  if (penTicks(fitted) > remaining) return false
  voiceAt(score, cur).addBeat(newRest(fitted))
  return true
}

export function insertBeat(score, cur, pen) {
  const voice = voiceAt(score, cur)
  const beat = newRest(pen)
  beat.voice = voice
  voice.beats.splice(cur.beat, 0, beat)
}

const emptyBarLike = source => {
  const bar = new Bar()
  bar.clef = source.clef
  bar.clefOttava = source.clefOttava
  bar.keySignature = source.keySignature
  bar.keySignatureType = source.keySignatureType
  bar.staff = source.staff
  for (const _ of source.voices) {
    const voice = new Voice()
    voice.addBeat(blank(new Beat()))
    bar.addVoice(voice)
  }
  return bar
}

export function insertBarAfter(score, index) {
  const source = score.masterBars[index]
  const master = new MasterBar()
  master.score = score
  master.timeSignatureNumerator = source.timeSignatureNumerator
  master.timeSignatureDenominator = source.timeSignatureDenominator
  master.timeSignatureCommon = source.timeSignatureCommon
  master.tripletFeel = source.tripletFeel
  score.masterBars.splice(index + 1, 0, master)
  for (const track of score.tracks) for (const staff of track.staves) staff.bars.splice(index + 1, 0, emptyBarLike(staff.bars[index]))
}

export function deleteBar(score, index) {
  if (score.masterBars.length === 1) throw new Error('至少要留一個小節')
  const [removed] = score.masterBars.splice(index, 1)
  // 第一小節帶著全曲速度，刪掉時交給下一小節
  if (index === 0 && !score.masterBars[0].tempoAutomations.length) score.masterBars[0].tempoAutomations = removed.tempoAutomations
  for (const track of score.tracks) for (const staff of track.staves) staff.bars.splice(index, 1)
}

export function pasteBar(score, cur, clip) {
  const source = staffAt(load(clip.json), clip.cur)
  const target = staffAt(score, cur)
  if (!isFretted(source) || !isFretted(target)) throw new Error('只有吉他類音軌的小節能複製貼上')
  if (source.tuning.length !== target.tuning.length) throw new Error('弦數不同，不能貼到這一軌')
  const bar = target.bars[cur.bar]
  bar.voices = []
  for (const voice of source.bars[clip.cur.bar].voices) {
    bar.addVoice(voice)
    for (const beat of voice.beats) if (beat.chordId && !target.hasChord(beat.chordId)) target.addChord(beat.chordId, source.getChord(beat.chordId))
  }
  // 引擎要求同一軌每小節的聲部數相同
  const voiceCount = Math.max(...target.bars.map(item => item.voices.length))
  for (const item of target.bars) while (item.voices.length < voiceCount) {
    const voice = new Voice()
    voice.addBeat(blank(new Beat()))
    item.addVoice(voice)
  }
}

/** 從這小節改到下一個不同拍號之前。 */
export function setTimeSignature(score, index, numerator, denominator) {
  if (!(numerator >= 1 && numerator <= 32) || ![1, 2, 4, 8, 16, 32].includes(denominator)) throw new Error('拍號不正確')
  const { timeSignatureNumerator: oldTop, timeSignatureDenominator: oldBottom } = score.masterBars[index]
  for (const bar of score.masterBars.slice(index)) {
    if (bar.timeSignatureNumerator !== oldTop || bar.timeSignatureDenominator !== oldBottom) break
    bar.timeSignatureNumerator = numerator
    bar.timeSignatureDenominator = denominator
    bar.timeSignatureCommon = false
  }
}

export function setKeySignature(score, index, key) {
  const old = score.tracks[0].staves[0].bars[index].keySignature
  for (const track of score.tracks) for (const staff of track.staves)
    for (const bar of staff.bars.slice(index)) {
      if (bar.keySignature !== old) break
      bar.keySignature = key
    }
}

export function setTempo(score, bpm) {
  if (!(bpm >= 20 && bpm <= 400)) throw new Error('速度要在 20 到 400 之間')
  const first = score.masterBars[0]
  first.tempoAutomations = [Automation.buildTempoAutomation(false, 0, bpm, 2), ...first.tempoAutomations.filter(a => a.ratioPosition > 0)]
}

export function setChord(score, cur, name) {
  const beat = beatAt(score, cur)
  if (!name) { beat.chordId = null; return }
  const chord = new Chord()
  chord.name = name
  chord.showDiagram = false
  staffAt(score, cur).addChord(name, chord)
  beat.chordId = name
}

export function setSection(score, index, text) {
  if (!text) { score.masterBars[index].section = null; return }
  const section = new Section()
  section.text = text
  score.masterBars[index].section = section
}

export function setTuning(score, cur, text) {
  const pitches = parseTuning(text)
  const staff = staffAt(score, cur)
  if (pitches.length !== staff.tuning.length) throw new Error(`這一軌是 ${staff.tuning.length} 條弦，不同弦數請新增音軌`)
  staff.stringTuning = Tuning.findTuning(pitches) ?? new Tuning('', pitches, false)
}

export function addTrack(score, instrument, tuning) {
  const used = new Set(score.tracks.flatMap(t => [t.playbackInfo.primaryChannel, t.playbackInfo.secondaryChannel]))
  const free = Array.from({ length: 16 }, (_, i) => i).filter(i => i !== PERCUSSION_CHANNEL && !used.has(i))
  if (!free.length) throw new Error('音軌太多，MIDI 頻道已用完')
  const track = newScore({ instrument, tuning, bars: score.masterBars.length }).tracks[0]
  track.playbackInfo.primaryChannel = free[0]
  track.playbackInfo.secondaryChannel = free[1] ?? free[0]
  const reference = score.tracks[0].staves[0].bars
  track.staves[0].bars.forEach((bar, i) => { bar.keySignature = reference[i].keySignature })
  score.addTrack(track)
}

const BENDS = {
  half: [[0, 0], [60, 2]],
  full: [[0, 0], [60, 4]],
  release: [[0, 0], [30, 4], [60, 0]],
  prebend: [[0, 4], [60, 4]],
}

export function setBend(note, kind) {
  note.bendPoints = null
  note.maxBendPoint = null
  note.bendType = 0
  for (const [offset, value] of BENDS[kind] ?? []) note.addBendPoint(new BendPoint(offset, value))
}

export const bendKind = note => {
  if (!note?.hasBend) return ''
  if (note.bendType === 4) return 'release'
  if (note.bendType === 6) return 'prebend'
  return note.bendType === 2 ? (note.maxBendPoint.value <= 2 ? 'half' : 'full') : ''
}

/** 技巧開關：level 決定改音符還是整拍。 */
export const TECHNIQUES = [
  { id: 'hammer', label: 'H/P', title: '擊弦／勾弦到下一音 (H)', key: 'h', level: 'note', prop: 'isHammerPullOrigin', on: true, off: false },
  { id: 'slide', label: '滑音', title: '滑到下一音 (S)', key: 's', level: 'note', prop: 'slideOutType', on: 1, off: 0 },
  { id: 'legatoSlide', label: '連滑', title: '連音滑弦，不重新撥弦', level: 'note', prop: 'slideOutType', on: 2, off: 0 },
  { id: 'slideIn', label: '滑入', title: '從下方滑入', level: 'note', prop: 'slideInType', on: 1, off: 0 },
  { id: 'slideOut', label: '滑出', title: '往下滑出', level: 'note', prop: 'slideOutType', on: 4, off: 0 },
  { id: 'tie', label: '延音', title: '延續前一個音 (L)', key: 'l', level: 'note', prop: 'isTieDestination', on: true, off: false },
  { id: 'vibrato', label: '抖音', title: '抖音 (V)', key: 'v', level: 'note', prop: 'vibrato', on: 1, off: 0 },
  { id: 'palmMute', label: 'P.M.', title: '手掌悶音 (P)', key: 'p', level: 'note', prop: 'isPalmMute', on: true, off: false },
  { id: 'letRing', label: '延響', title: 'let ring (I)', key: 'i', level: 'note', prop: 'isLetRing', on: true, off: false },
  { id: 'dead', label: '悶音 X', title: '悶音 (X)', key: 'x', level: 'note', prop: 'isDead', on: true, off: false },
  { id: 'ghost', label: '輕音 ( )', title: '輕音 (O)', key: 'o', level: 'note', prop: 'isGhost', on: true, off: false },
  { id: 'accent', label: '重音 >', title: '重音 (A)', key: 'a', level: 'note', prop: 'accentuated', on: 1, off: 0 },
  { id: 'staccato', label: '斷奏', title: '斷奏', level: 'note', prop: 'isStaccato', on: true, off: false },
  { id: 'harmonic', label: '自然泛音', title: '自然泛音 (N)', key: 'n', level: 'note', prop: 'harmonicType', on: 1, off: 0 },
  { id: 'pinch', label: '人工泛音 P.H.', title: '撥片泛音', level: 'note', prop: 'harmonicType', on: 3, off: 0 },
  { id: 'tap', label: '點弦', title: '右手點弦 (T)', key: 't', level: 'beat', prop: 'tap', on: true, off: false },
  { id: 'down', label: '下撥', title: '下撥 (D)', key: 'd', level: 'beat', prop: 'pickStroke', on: 2, off: 0 },
  { id: 'up', label: '上撥', title: '上撥 (U)', key: 'u', level: 'beat', prop: 'pickStroke', on: 1, off: 0 },
]

const targetOf = (score, cur, technique) => technique.level === 'beat' ? beatAt(score, cur) : noteAt(score, cur)
export const hasTechnique = (score, cur, technique) => targetOf(score, cur, technique)?.[technique.prop] === technique.on

// 泛音要有音程值才會發出正確音高：自然泛音等於琴格，撥片泛音取高八度
const PINCH_HARMONIC_VALUE = 12

export function toggleTechnique(score, cur, technique) {
  const target = targetOf(score, cur, technique)
  if (!target) throw new Error('先把游標移到一個音符上')
  const turnOn = target[technique.prop] !== technique.on
  target[technique.prop] = turnOn ? technique.on : technique.off
  if (technique.prop === 'harmonicType') target.harmonicValue = !turnOn ? 0 : technique.on === 1 ? target.fret : PINCH_HARMONIC_VALUE
}
