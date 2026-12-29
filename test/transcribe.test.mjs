import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

globalThis.alphaTab = createRequire(import.meta.url)('../public/tab-editor/vendor/alphaTab.min.js')
const E = await import('../public/tab-editor/edit.mjs')
const T = await import('../public/tab-editor/transcribe.mjs')

const START = { track: 0, staff: 0, bar: 0, voice: 0, beat: 0, string: 6 }
const STANDARD = [64, 59, 55, 50, 45, 40]
const heard = (start, pitch, duration = 0.4, amplitude = 0.7) => ({ start, duration, pitch, amplitude })
/** 120 BPM：一拍 0.5 秒 */
const write = (notes, options = {}, setup = {}, cur = START) => {
  const score = E.newScore({ bars: 4, tempo: 120, ...setup })
  const result = T.writeNotes(score, cur, notes, { tempo: 120, ...options })
  return { score: E.load(E.serialize(score)), result }
}
const beatsOf = (score, bar = 0) => score.tracks[0].staves[0].bars[bar].voices[0].beats
const shown = (score, bar) => beatsOf(score, bar).map(beat => `${beat.notes.map(note => `${note.isTieDestination ? '~' : ''}${note.realValue}`).join('+') || 'r'}/${beat.duration}${beat.dots ? '.' : ''}${beat.tupletNumerator === 3 ? 't' : ''}`)
const isFull = (score, bar) => { const { used, total } = E.barTicks(score, { ...START, bar }); return used === total }

test('有點搶拍拖拍的四分音符對到正確的拍', () => {
  const { score } = write([heard(0.02, 60), heard(0.47, 62), heard(1.04, 64), heard(1.49, 65)])
  assert.deepEqual(shown(score, 0), ['60/4', '62/4', '64/4', '65/4'])
})

test('整體慢 50 毫秒的錄音延遲會自動校正', () => {
  const late = [0, 0.125, 0.25, 0.375, 0.5, 0.75, 1, 1.5].map((time, i) => heard(time + 0.05, 60 + i, 0.1))
  assert.deepEqual(shown(write(late).score, 0), ['60/16', '61/16', '62/16', '63/16', '64/8', '65/8', '66/4', '67/4'])
})

test('長音跨小節會用延音線接起來，每小節剛好填滿', () => {
  const { score } = write([heard(1.5, 60, 1.5), heard(3, 62, 1)])
  assert.deepEqual([shown(score, 0), shown(score, 1)], [['r/2.', '60/4'], ['~60/2', '62/2']])
})

test('八分切分音寫成四分音符，不拆成碎片', () => {
  const { score } = write([heard(0, 60, 0.2), heard(0.25, 62, 0.5), heard(0.75, 64, 0.2), heard(1, 65, 1)])
  assert.deepEqual(shown(score, 0), ['60/8', '62/4', '64/8', '65/2'])
})

test('三連音格線、停頓後的休止', () => {
  const third = 0.5 / 3
  const { score } = write([heard(0, 60, 0.15), heard(third, 62, 0.15), heard(third * 2, 64, 0.15), heard(0.5, 65, 0.4), heard(2, 67, 0.4)], { grid: 'triplet' })
  assert.deepEqual(shown(score, 0), ['60/8t', '62/8t', '64/8t', '65/4', 'r/2'])
})

test('隨機節奏在各種拍號與格線下都剛好填滿小節', () => {
  let seed = 7
  const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647 }
  for (const [numerator, denominator] of [[4, 4], [3, 4], [6, 8], [5, 4], [7, 8]]) for (const grid of [8, 16, 'triplet']) {
    if (grid === 'triplet' && denominator === 8) continue
    const notes = Array.from({ length: 40 }, () => heard(random() * 12, 45 + Math.floor(random() * 30), random()))
    const { score, result } = write(notes, { grid }, { numerator, denominator })
    for (let bar = 0; bar < result.count; bar++) assert.ok(isFull(score, bar), `${numerator}/${denominator} ${grid} 第 ${bar + 1} 小節`)
  }
})

test('刷和弦合成一拍，泛音假音會濾掉，單音模式只留最強的音', () => {
  const chord = [heard(0, 40), heard(0.01, 47), heard(0.02, 52), heard(0.03, 56), heard(0.035, 59), heard(0.04, 64), heard(0.01, 88, 0.2, 0.2)]
  assert.deepEqual(shown(write(chord).score, 0)[0].split('/')[0].split('+').map(Number).sort((a, b) => a - b), [40, 47, 52, 56, 59, 64])
  assert.deepEqual(shown(write([heard(0, 52, 0.4, 0.8), heard(0, 60, 0.4, 0.5)], { single: true }).score, 0)[0], '52/4')
})

test('真的八度音會留下；前一個音的餘響與換和弦的雜音會去掉；重彈同一組和弦不受影響', () => {
  assert.equal(shown(write([heard(0, 48, 1, 0.8), heard(0, 60, 1, 0.4)]).score, 0)[0].split('/')[0], '48+60')
  const ringing = [heard(0, 52, 0.34, 0.8), heard(0.5, 55, 0.34, 0.8), heard(0.5, 52, 0.2, 0.55), heard(0.85, 43, 0.08, 0.3), heard(1, 47, 1, 0.8)]
  assert.deepEqual(shown(write(ringing).score, 0), ['52/4', '55/4', '47/2'])
  const again = [0, 1].flatMap(time => [heard(time, 52, 0.7, 0.8), heard(time, 57, 0.7, 0.5)])
  assert.deepEqual(shown(write(again).score, 0), ['52+57/2', '52+57/2'])
})

test('開放 E 和弦按在低把位，音階不亂跳把位', () => {
  const [chord] = T.chooseFrets([[40, 47, 52, 56, 59, 64].map(pitch => heard(0, pitch))], STANDARD)
  assert.deepEqual(chord.toSorted((a, b) => a.string - b.string).map(item => item.fret), [0, 0, 1, 2, 2, 0])
  const high = T.chooseFrets([69, 71, 72, 74, 76, 74, 72, 71].map(pitch => [heard(0, pitch)]), STANDARD).map(([item]) => item.fret)
  assert.ok(Math.max(...high) - Math.min(...high) <= 5, high.join())
})

test('不覆蓋已有內容，空白小節不夠就新增', () => {
  const score = E.newScore({ bars: 2, tempo: 120 })
  E.setFret(score, START, 3, { duration: 1, dots: 0, triplet: false })
  E.setFret(score, { ...START, bar: 1 }, 5, { duration: 1, dots: 0, triplet: false })
  const result = T.writeNotes(score, START, [heard(0, 60), heard(2.5, 62)], { tempo: 120 })
  const saved = E.load(E.serialize(score))
  assert.deepEqual([result.first, result.count, saved.masterBars.length], [1, 2, 4])
  assert.deepEqual([shown(saved, 0), shown(saved, 3)], [['67/1'], ['69/1']])
})

test('移調夾會算進琴格；整體平移一格；預備拍期間的音不寫', () => {
  const score = E.newScore({ bars: 1, tempo: 120 })
  score.tracks[0].staves[0].capo = 2
  T.writeNotes(score, START, [heard(-0.6, 60), heard(0, 66)], { tempo: 120, shift: 1 })
  assert.deepEqual(shown(E.load(E.serialize(score)), 0).slice(0, 2), ['r/16', '66/8.'])
  assert.equal(score.tracks[0].staves[0].bars[0].voices[0].beats[1].notes[0].fret, 0)
})

test('沒有聽到音會說明；速度估計接近實際', () => {
  assert.throws(() => write([heard(0, 100)]), /沒有聽到/)
  const steps = [0, 1, 2, 2.5, 3, 4, 5, 5.5, 6, 6.5, 7, 8]
  for (const tempo of [84, 100, 132]) assert.ok(Math.abs(T.estimateTempo(steps.map(beat => heard(1 + beat * 60 / tempo, 60))) - tempo) <= 2)
})
