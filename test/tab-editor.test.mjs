// 執行：npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

globalThis.alphaTab = createRequire(import.meta.url)('../public/tab-editor/vendor/alphaTab.min.js')
const E = await import('../public/tab-editor/edit.mjs')

const PEN = { duration: 4, dots: 0, triplet: false }
const at = (over = {}) => ({ track: 0, staff: 0, bar: 0, voice: 0, beat: 0, string: 6, ...over })
const reload = score => E.load(E.serialize(score))
const technique = id => E.TECHNIQUES.find(t => t.id === id)
const riff = (frets, string = 6) => frets.reduce((score, fret, beat) => {
  if (beat) E.appendBeat(score, at(), PEN)
  E.setFret(score, at({ beat, string }), fret, PEN)
  return reload(score)
}, E.newScore({ bars: 2 }))

test('輸入琴格後五線譜音高同步，存檔再讀回一致', () => {
  const score = riff([3])
  assert.equal(E.noteAt(score, at()).realValue, 67)
  assert.equal(E.serialize(reload(score)), E.serialize(score))
})

test('各樂器與預設調弦都能建立並讀回', () => {
  for (const [instrument, { tunings }] of Object.entries(E.INSTRUMENTS)) for (const tuning of Object.values(tunings)) {
    const score = reload(E.newScore({ instrument, tuning }))
    assert.deepEqual([...score.tracks[0].staves[0].tuning], E.parseTuning(tuning))
  }
})

test('錯誤調弦與超出範圍的琴格會被擋下', () => {
  assert.throws(() => E.parseTuning('E4 H3 G3'))
  assert.throws(() => E.setFret(E.newScore(), at(), 25, PEN))
})

test('補拍只補到小節滿，放不下就縮短時值', () => {
  let score = riff([0, 1, 2])
  score = reload((E.setRhythm(score, at({ beat: 2 }), { ...PEN, dots: 1 }), score))
  assert.equal(E.appendBeat(score, at(), PEN), true)
  score = reload(score)
  assert.equal(E.beatAt(score, at({ beat: 3 })).duration, 8)
  assert.deepEqual(E.barTicks(score, at()), { used: 3840, total: 3840 })
  assert.equal(E.appendBeat(score, at(), PEN), false)
})

test('刪掉擊弦、滑音、延音的對象後仍能存讀', () => {
  for (const id of ['hammer', 'slide', 'legatoSlide']) {
    const score = riff([5, 7])
    E.toggleTechnique(score, at(), technique(id))
    const linked = reload(score)
    assert.equal(E.hasTechnique(linked, at(), technique(id)), true, id)
    E.deleteAt(linked, at({ beat: 1 }))
    assert.equal(E.hasTechnique(reload(linked), at(), technique(id)), false, id)
  }
  const score = riff([5, 7])
  E.toggleTechnique(score, at({ beat: 1 }), technique('tie'))
  const tied = reload(score)
  assert.equal(E.noteAt(tied, at({ beat: 1 })).fret, 5)
  E.deleteAt(tied, at())
  assert.equal(E.noteAt(reload(tied), at({ beat: 1 })).isTieDestination, false)
})

test('所有技巧與推弦可開、可關，且能經 Guitar Pro 檔往返', () => {
  const { exporter, importer } = globalThis.alphaTab
  const roundTrip = score => importer.ScoreLoader.loadScoreFromBytes(new exporter.Gp7Exporter().export(score))
  for (const t of E.TECHNIQUES) {
    const beat = t.id === 'tie' ? 1 : 0
    const score = riff([12, 14])
    E.toggleTechnique(score, at({ beat }), t)
    const on = reload(score)
    assert.equal(E.hasTechnique(on, at({ beat }), t), true, t.id)
    assert.equal(E.hasTechnique(roundTrip(on), at({ beat }), t), true, `${t.id} GP`)
    E.toggleTechnique(on, at({ beat }), t)
    assert.equal(E.hasTechnique(reload(on), at({ beat }), t), false, t.id)
  }
  for (const kind of ['half', 'full', 'release', 'prebend', '']) {
    const score = riff([12])
    E.setBend(E.noteAt(score, at()), kind)
    assert.equal(E.bendKind(E.noteAt(reload(score), at())), kind)
    assert.equal(E.bendKind(E.noteAt(roundTrip(reload(score)), at())), kind, `${kind} GP`)
  }
})

test('自然泛音第 12 格比空弦高八度，換格後音高跟著變', () => {
  const score = riff([12])
  E.toggleTechnique(score, at(), technique('harmonic'))
  assert.equal(E.noteAt(reload(score), at()).realValue, 76)
  E.setFret(score, at(), 7, PEN)
  assert.equal(E.noteAt(reload(score), at()).realValue, 83)
})

test('小節插入、刪除、貼上保留速度與拍號，多次貼上不會串到別的音', () => {
  let score = riff([5, 7])
  E.toggleTechnique(score, at(), technique('hammer'))
  E.setTempo(score, 90)
  E.setTimeSignature(score, 0, 3, 4)
  E.setChord(score, at(), 'Am7')
  score = reload(score)
  const clip = { json: E.serialize(score), cur: at() }
  E.pasteBar(score, at({ bar: 1 }), clip)
  E.insertBarAfter(score, 0)
  score = reload(score)
  E.pasteBar(score, at({ bar: 1 }), clip)
  score = reload(score)
  assert.equal(score.masterBars.length, 3)
  for (const bar of [0, 1, 2]) {
    assert.equal(E.noteAt(score, at({ bar })).hammerPullDestination.beat.voice.bar.index, bar)
    assert.equal(E.beatAt(score, at({ bar })).chord.name, 'Am7')
    assert.equal(score.masterBars[bar].timeSignatureNumerator, 3)
  }
  const ids = score.tracks[0].staves[0].bars.flatMap(bar => bar.voices[0].beats.map(beat => beat.id))
  assert.equal(new Set(ids).size, ids.length)
  E.deleteBar(score, 0)
  assert.equal(reload(score).tempo, 90)
})

test('加音軌不會共用 MIDI 頻道，小節數一致', () => {
  const score = riff([3])
  E.addTrack(score, 'bass')
  const next = reload(score)
  assert.equal(next.tracks.length, 2)
  assert.equal(next.tracks[1].staves[0].bars.length, 2)
  assert.notEqual(next.tracks[0].playbackInfo.primaryChannel, next.tracks[1].playbackInfo.primaryChannel)
})

test('貝斯用低音譜號，鼓軌不算有弦樂器', () => {
  assert.equal(E.newScore({ instrument: 'bass' }).tracks[0].staves[0].bars[0].clef, globalThis.alphaTab.model.Clef.F4)
  assert.equal(E.isFretted(E.newScore().tracks[0].staves[0]), true)
  const drums = globalThis.alphaTab.importer.ScoreLoader.loadAlphaTex('\\track \\instrument percussion \\articulation defaults "Kick (hit)".4')
  const imported = globalThis.alphaTab.importer.ScoreLoader.loadScoreFromBytes(new globalThis.alphaTab.exporter.Gp7Exporter().export(drums))
  assert.equal(E.isFretted(imported.tracks[0].staves[0]), false)
})

const tex = source => reload(globalThis.alphaTab.importer.ScoreLoader.loadAlphaTex(source))
const TWO_VOICES = '\\voice 3.3.1 | 5.3.1 | 7.3.1 \\voice 0.6.1 | 0.6.1 | 0.6.1'

test('不同聲部數的小節可以互貼，貼完每小節聲部數一致', () => {
  const single = () => E.newScore({ bars: 3 })
  const multi = () => tex(TWO_VOICES)
  for (const [from, to] of [[multi, single], [single, multi]]) for (const bar of [0, 1, 2]) {
    const target = to()
    E.pasteBar(target, at({ bar }), { json: E.serialize(from()), cur: at() })
    const { bars } = reload(target).tracks[0].staves[0]
    assert.equal(new Set(bars.map(b => b.voices.length)).size, 1)
  }
})

test('刪掉延音來源或它的小節，後面的音維持原音高', () => {
  const tied = () => {
    const score = riff([5, 7, 0])
    E.toggleTechnique(score, at({ beat: 2 }), technique('tie'))
    return reload(score)
  }
  for (const remove of [E.deleteAt, (s, c) => E.makeRest(s, c, PEN)]) {
    const score = tied()
    assert.equal(E.noteAt(score, at({ beat: 2 })).fret, 7)
    remove(score, at({ beat: 1 }))
    const after = E.noteAt(reload(score), at({ beat: 2 }))
    assert.deepEqual([after.fret, after.isTieDestination], [7, false])
  }
  const across = tex('5.1.1 | 7.1.1 | -.1.1')
  E.deleteBar(across, 1)
  assert.equal(E.noteAt(reload(across), at({ bar: 1 })).fret, 7)
})

test('鼓和有弦樂器的小節不能互貼', () => {
  const clip = { json: E.serialize(tex('\\track \\instrument percussion \\articulation defaults "Kick (hit)".4')), cur: at() }
  assert.throws(() => E.pasteBar(E.newScore(), at(), clip))
})

test('改時值不會弄丟五連音', () => {
  const score = tex('3.3.8{tu 5} 3.3.8{tu 5} 3.3.8{tu 5} 3.3.8{tu 5} 3.3.8{tu 5}')
  E.setRhythm(score, at(), { duration: 16, dots: 0, triplet: false })
  assert.deepEqual([E.beatAt(score, at()).duration, E.beatAt(score, at()).tupletNumerator], [16, 5])
})
