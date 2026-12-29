// 把「幾秒時出現哪個音」變成六線譜：對拍、切時值、分配弦與琴格。不碰 DOM，可在 node 測試。
import * as E from './edit.mjs'
const { Beat, Note } = globalThis.alphaTab.model

const QUARTER = 960
export const GRIDS = { 8: QUARTER / 2, 16: QUARTER / 4, triplet: QUARTER / 3 }
const STRUM_SECONDS = 0.05 // 刷弦時各弦相差的時間，視為同時
const MAX_NUDGE_SECONDS = 0.06 // 錄音延遲沒扣乾淨時，最多再自動校正這麼多
const NUDGE_STEP_SECONDS = 0.005
const OVERTONES = new Set([12, 19, 24, 28, 31, 36])
const OVERTONE_RATIO = 0.3 // 真的彈八度時高音也常只有低音的四成，不能設太高
// 餘響、碰弦與泛音造成的假音：比旁邊的主音小聲，而且短很多
const GHOST = { amplitude: 0.75, duration: 0.65 }
const MAX_SPAN = 4
const MAX_SHAPES = 12
const FRET_COST = 0.1 // 同樣好按時偏好低把位
const STRETCH_COST = 0.5 // 用到第五格要伸展

const strongest = notes => notes.reduce((best, note) => (note.amplitude > best.amplitude ? note : best))

/** 幾乎同時的音併成一組；去掉重複音與泛音造成的假音。 */
export function groupNotes(notes, { single = false } = {}) {
  const groups = []
  for (const note of notes.toSorted((a, b) => a.start - b.start)) {
    const last = groups.at(-1)
    if (last && note.start - last[0].start <= STRUM_SECONDS) last.push(note)
    else groups.push([note])
  }
  return groups.map(group => {
    if (single) return [strongest(group)]
    const unique = [...new Set(group.map(note => note.pitch))].map(pitch => strongest(group.filter(note => note.pitch === pitch)))
    return unique.filter(note => !unique.some(low => OVERTONES.has(note.pitch - low.pitch) && note.amplitude < low.amplitude * OVERTONE_RATIO))
  })
}

/** 去掉假音：和弦內跟最強的音比；單獨出現的跟前後的音比。 */
export function dropGhosts(groups) {
  const isGhost = (note, lead) => note.amplitude < lead.amplitude * GHOST.amplitude && note.duration < lead.duration * GHOST.duration
  const leads = groups.map(strongest)
  return groups.filter((_, i) => ![leads[i - 1], leads[i + 1]].some(lead => lead && isGhost(leads[i], lead)))
    .map(group => group.filter(note => !isGhost(note, strongest(group))))
}

const onsetOf = group => group.reduce((sum, note) => sum + note.start, 0) / group.length

/** 找出讓所有音最貼近格線的小幅平移（秒）。 */
export function findNudge(groups, stepSeconds) {
  const limit = Math.min(MAX_NUDGE_SECONDS, stepSeconds * 0.45)
  const errorAt = shift => groups.reduce((sum, group) => {
    const position = (onsetOf(group) - shift) / stepSeconds
    return sum + strongest(group).amplitude * (position - Math.round(position)) ** 2
  }, 0)
  let best = { shift: 0, error: errorAt(0) }
  for (let shift = -limit; shift <= limit; shift += NUDGE_STEP_SECONDS) {
    const error = errorAt(shift)
    if (error < best.error) best = { shift, error }
  }
  return best.shift
}

/** 對到格線，回傳 [{ tick, end, notes }]，依時間排序且不重疊。 */
export function quantize(notes, { tempo, grid = 16, single = false, shift = 0, barTicks }) {
  const step = GRIDS[grid]
  const ticksPerSecond = tempo * QUARTER / 60
  const groups = dropGhosts(groupNotes(notes, { single }))
  const nudge = findNudge(groups, step / ticksPerSecond)
  const snap = seconds => Math.round((seconds - nudge) * ticksPerSecond / step) * step + shift * step
  const byTick = new Map()
  for (const group of groups) {
    const tick = snap(onsetOf(group))
    if (tick < 0) continue
    const together = [...(byTick.get(tick) ?? []), ...group]
    byTick.set(tick, groupNotes(together.map(note => ({ ...note, start: 0, end: note.end ?? note.start + note.duration })), { single })[0])
  }
  const events = [...byTick].sort((a, b) => a[0] - b[0])
  return events.map(([tick, group], i) => {
    const next = events[i + 1]?.[0] ?? Math.ceil((tick + 1) / barTicks) * barTicks
    const released = Math.max(tick + step, ...group.map(note => snap(note.end)))
    // 吉他音會自然衰減：延到整拍，剩不到一拍就接到下一個音，不寫零碎的休止
    const rounded = Math.ceil(released / QUARTER) * QUARTER
    return { tick, end: next - rounded < QUARTER ? next : rounded, notes: group }
  })
}

const VALUES = [1, 2, 4, 8, 16].flatMap(duration => {
  const ticks = QUARTER * 4 / duration
  return [...(duration > 1 && duration < 16 ? [{ ticks: ticks * 1.5, pen: { duration, dots: 1, triplet: false } }] : []), { ticks, pen: { duration, dots: 0, triplet: false } }]
}).sort((a, b) => b.ticks - a.ticks)
const WHOLE_BEATS = VALUES.filter(value => value.ticks % QUARTER === 0)
const TRIPLETS = [{ ticks: 640, pen: { duration: 4, dots: 0, triplet: true } }, { ticks: 320, pen: { duration: 8, dots: 0, triplet: true } }]

/** 把一段長度切成看得懂的時值：不從拍子中間跨過下一拍，常見的八分切分音除外。 */
export function splitDuration(start, length, beatTicks, grid) {
  const parts = []
  let at = start
  const end = start + length
  while (at < end) {
    const inBeat = at % beatTicks
    const left = end - at
    const toBeat = beatTicks - inBeat
    const isSyncopated = inBeat === beatTicks / 2 && left >= beatTicks
    const room = inBeat === 0 ? left : isSyncopated ? beatTicks : Math.min(left, toBeat)
    const values = grid !== 'triplet' ? VALUES : inBeat % QUARTER || room < QUARTER ? TRIPLETS : WHOLE_BEATS
    const value = values.find(item => item.ticks <= room)
    if (!value) throw new Error('這個拍號不能用這種最短音符，請換一種')
    parts.push(value)
    at += value.ticks
  }
  return parts
}

/** 一組音在指板上的所有按法。strings[i] 是第 i 條弦（由細到粗）的空弦音高。 */
function shapesFor(notes, strings) {
  let shapes = []
  const place = (index, used, frets) => {
    if (index === notes.length) { shapes.push(frets); return }
    strings.forEach((open, string) => {
      const fret = notes[index].pitch - open
      if (used.has(string) || fret < 0 || fret > E.MAX_FRET) return
      const pressed = [...frets, { string, fret }].filter(item => item.fret > 0).map(item => item.fret)
      if (pressed.length && Math.max(...pressed) - Math.min(...pressed) > MAX_SPAN) return
      place(index + 1, new Set([...used, string]), [...frets, { string, fret }])
    })
  }
  place(0, new Set(), [])
  return shapes.map(frets => ({ frets, cost: frets.reduce((sum, { fret }) => sum + fret, 0) / frets.length * FRET_COST }))
    .sort((a, b) => a.cost - b.cost).slice(0, MAX_SHAPES)
}

/** 這個按法食指可以放在哪些格。全是空弦時手不用動，回傳空陣列。 */
function handsFor(frets) {
  const pressed = frets.map(item => item.fret).filter(fret => fret > 0)
  if (!pressed.length) return []
  const [low, high] = [Math.min(...pressed), Math.max(...pressed)]
  return Array.from({ length: low }, (_, i) => i + 1).filter(hand => high - hand <= MAX_SPAN)
    .map(hand => ({ hand, cost: high - hand === MAX_SPAN ? STRETCH_COST : 0 }))
}

/** 選弦與琴格：整段一起看，讓左手移動最少。按不出來的和弦會先丟掉最弱的音。 */
export function chooseFrets(groups, strings) {
  let paths = [{ cost: 0, hand: null, trail: null }]
  for (const group of groups) {
    let notes = group.toSorted((a, b) => b.amplitude - a.amplitude).slice(0, strings.length)
    let shapes = shapesFor(notes, strings)
    while (!shapes.length && notes.length > 1) { notes = notes.slice(0, -1); shapes = shapesFor(notes, strings) }
    if (!shapes.length) shapes = [{ frets: [], cost: 0 }]
    paths = shapes.flatMap(({ frets, cost }) => {
      const extend = (path, hand, extra) => ({ cost: path.cost + cost + extra, hand, trail: { frets, previous: path.trail } })
      const hands = handsFor(frets)
      if (!hands.length) return paths.map(path => extend(path, path.hand, 0))
      return hands.map(({ hand, cost: stretch }) => {
        const moveFrom = path => path.cost + (path.hand === null ? 0 : Math.abs(hand - path.hand))
        const from = paths.reduce((best, path) => (moveFrom(path) < moveFrom(best) ? path : best))
        return extend(from, hand, stretch + moveFrom(from) - from.cost)
      })
    })
  }
  const result = []
  for (let step = paths.reduce((a, b) => (b.cost < a.cost ? b : a)).trail; step; step = step.previous) result.unshift(step.frets)
  return result
}

const barInfo = master => ({ ticks: master.calculateDuration(), beat: master.timeSignatureDenominator === 8 && master.timeSignatureNumerator % 3 === 0 ? QUARTER * 1.5 : QUARTER * 4 / master.timeSignatureDenominator })
const isBlankBar = bar => bar.voices.every(voice => voice.beats.every(beat => beat.isEmpty))
const sameMeter = (a, b) => a.timeSignatureNumerator === b.timeSignatureNumerator && a.timeSignatureDenominator === b.timeSignatureDenominator

/** 寫進樂譜：從游標小節開始填空白小節，遇到有內容的小節就插入新小節，不覆蓋。回傳寫入的範圍。 */
export function writeNotes(score, cur, notes, options) {
  const staff = E.staffAt(score, cur)
  if (!E.isFretted(staff)) throw new Error('請先切到吉他、貝斯或烏克麗麗音軌')
  const strings = [...staff.tuning].map(pitch => pitch + staff.capo)
  const [lowest, highest] = [Math.min(...strings), Math.max(...strings) + E.MAX_FRET]
  const meter = score.masterBars[cur.bar]
  const { ticks: barTicks, beat: beatTicks } = barInfo(meter)
  const events = quantize(notes.filter(note => note.pitch >= lowest && note.pitch <= highest), { ...options, barTicks })
  if (!events.length) throw new Error('沒有聽到這把樂器音域內的音')
  const frets = chooseFrets(events.map(event => event.notes), strings)
  const first = isBlankBar(staff.bars[cur.bar]) ? cur.bar : cur.bar + 1
  const barCount = Math.ceil(events.at(-1).end / barTicks)

  const pieces = Array.from({ length: barCount }, () => [])
  const put = (start, end, shape) => {
    for (let at = start; at < end;) {
      const bar = Math.floor(at / barTicks)
      const stop = Math.min(end, (bar + 1) * barTicks)
      for (const { ticks, pen } of splitDuration(at - bar * barTicks, stop - at, beatTicks, options.grid)) {
        pieces[bar].push({ pen, shape, isTied: at > start })
        at += ticks
      }
    }
  }
  let filled = 0
  events.forEach((event, i) => {
    put(filled, event.tick, [])
    put(event.tick, event.end, frets[i])
    filled = event.end
  })
  put(filled, barCount * barTicks, [])

  pieces.forEach((items, i) => {
    const index = first + i
    const isFree = index < score.masterBars.length && isBlankBar(staff.bars[index]) && sameMeter(score.masterBars[index], meter)
    if (!isFree) E.insertBarAfter(score, index - 1)
    const [voice] = staff.bars[index].voices
    voice.beats = []
    for (const { pen, shape, isTied } of items) {
      const beat = new Beat()
      E.applyPen(beat, pen)
      beat.showDynamics = false
      voice.addBeat(beat)
      for (const { string, fret } of shape) {
        const note = new Note()
        note.string = strings.length - string
        note.fret = fret
        note.isTieDestination = isTied
        beat.addNote(note)
      }
    }
  })
  return { first, count: barCount, notes: frets.reduce((sum, shape) => sum + shape.length, 0) }
}

/** 沒有節拍器的音檔：猜速度。倍速與半速聽起來一樣合理，所以偏好 70 到 160。 */
export function estimateTempo(notes) {
  const onsets = groupNotes(notes).map(onsetOf)
  if (onsets.length < 4) return null
  let best = { tempo: null, score: -Infinity }
  for (let tempo = 60; tempo <= 200; tempo += 0.5) {
    const strength = [1, 2, 4].reduce((sum, division, i) => {
      const period = 60 / tempo / division
      const angles = onsets.map(time => (time - onsets[0]) / period * 2 * Math.PI)
      const x = angles.reduce((total, angle) => total + Math.cos(angle), 0)
      const y = angles.reduce((total, angle) => total + Math.sin(angle), 0)
      return sum + Math.hypot(x, y) / onsets.length * [0.4, 0.8, 0.5][i]
    }, 0)
    const score = strength - Math.log2(tempo / 100) ** 2
    if (score > best.score) best = { tempo, score }
  }
  return Math.round(best.tempo)
}
