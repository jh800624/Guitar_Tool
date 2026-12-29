import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

globalThis.alphaTab = createRequire(import.meta.url)('../public/tab-editor/vendor/alphaTab.min.js')
const E = await import('../public/tab-editor/edit.mjs')
const { convertLegacy } = await import('../public/tab-editor/legacy.mjs')

const beat = (string, fret, more = {}) => ({ duration: 'q', dots: 0, tie: false, tuplet: null, strings: [{ string, fret }], technique: null, effects: [], isRest: false, ...more })
const measure = (beats, more = {}) => ({ timeSig: '4/4', repeatStart: false, repeatEnd: 0, tempoEvents: [], voices: [{ beats }], ...more })
const track = (measures, more = {}) => ({ id: 'x', name: 'Lead', tuning: [64, 59, 55, 50, 45, 40], muted: false, solo: false, measures, ...more })
const doc = (tracks, metadata = {}) => ({ schemaVersion: 2, score: { schemaVersion: 2, metadata: { title: '練習', artist: 'A', key: 'G', bpm: 90, ...metadata }, tracks } })
const convert = saved => E.load(E.serialize(convertLegacy(saved)))
const beatsOf = (score, bar = 0, trackIndex = 0, voice = 0) => score.tracks[trackIndex].staves[0].bars[bar].voices[voice].beats

test('舊譜的曲名、速度、調號、拍號、反覆與音高都保留', () => {
  const score = convert(doc([track([
    measure([beat(1, 3), beat(6, 0)], { repeatStart: true }),
    measure([beat(2, 1)], { timeSig: '3/4', repeatEnd: 3, tempoEvents: [{ beat: 0, bpm: 140 }] }),
  ])]))
  assert.deepEqual([score.title, score.artist, score.tempo], ['練習', 'A', 90])
  assert.deepEqual(beatsOf(score).map(b => b.notes[0].realValue), [67, 40])
  assert.equal(score.tracks[0].staves[0].bars[1].keySignature, 1)
  assert.deepEqual([score.masterBars[0].isRepeatStart, score.masterBars[1].repeatCount, score.masterBars[1].timeSignatureNumerator], [true, 3, 3])
  assert.equal(score.masterBars[1].tempoAutomations[0].value, 140)
})

test('節奏、休止與技巧都轉過來', () => {
  const beats = beatsOf(convert(doc([track([measure([
    beat(1, 5, { duration: '8', dots: 1, technique: 'h' }), beat(1, 7, { duration: '16', technique: 'bend' }),
    beat(1, 5, { duration: '8', tuplet: { actual: 3, normal: 2 }, tie: true }), beat(1, 5, { duration: '8', tuplet: { actual: 3, normal: 2 }, effects: ['palm_mute'] }),
    { duration: '8', tuplet: { actual: 3, normal: 2 }, strings: [], isRest: true }, beat(2, 5, { technique: 'slide_up' }), beat(2, 7, { duration: '8', technique: 'mute' }),
  ])])])))
  const notes = beats.map(b => b.notes[0])
  assert.deepEqual(beats.map(b => [b.duration, b.dots, b.tupletNumerator]), [[8, 1, -1], [16, 0, -1], [8, 0, 3], [8, 0, 3], [8, 0, 3], [4, 0, -1], [8, 0, -1]])
  assert.equal(notes[0].isHammerPullOrigin, true)
  assert.equal(E.bendKind(notes[1]), 'full')
  assert.deepEqual([notes[3].isTieDestination, notes[3].isPalmMute], [true, true])
  assert.equal(beats[4].isRest, true)
  assert.equal(notes[5].slideOutType, 1)
  assert.equal(notes[6].isDead, true)
})

test('多音軌、第二聲部、長度不同的音軌都能轉換', () => {
  const two = measure([beat(1, 0)], { voices: [{ beats: [beat(1, 0)] }, { beats: [beat(6, 3)] }] })
  const score = convert(doc([track([two, measure([beat(1, 1)])]), track([measure([beat(3, 2)])], { name: 'Rhythm', muted: true })]))
  assert.equal(beatsOf(score, 0, 0, 1)[0].notes[0].realValue, 43)
  assert.deepEqual([score.tracks[1].name, score.tracks[1].playbackInfo.isMute, beatsOf(score, 0, 1)[0].notes[0].realValue], ['Rhythm', true, 57])
  assert.equal(score.tracks[1].staves[0].bars.length, 2)
})

test('更早的單軌格式可轉換；空白譜與壞資料不轉', () => {
  const old = convert({ title: 'Lesson', bpm: 100, measures: [{ timeSig: '4/4', beats: [beat(1, 3)] }] })
  assert.equal(old.title, 'Lesson')
  assert.equal(beatsOf(old)[0].notes[0].fret, 3)
  assert.equal(convertLegacy(doc([track([measure([beat(1, 0, { strings: [] })])])])), null)
  for (const bad of [null, {}, { score: {} }]) assert.equal(convertLegacy(bad), null)
})
