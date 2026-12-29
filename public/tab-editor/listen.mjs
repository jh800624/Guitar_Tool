// 錄音（含預備拍）與音高辨識。聲音只在這台裝置上處理，不會上傳。
const MODEL_RATE = 22050
const LEAD_SECONDS = 0.3 // 按下後到第一聲節拍的準備時間
const PREROLL_SECONDS = 0.2 // 多留一點，搶拍的第一個音才不會被切掉
const CLICK_SECONDS = 0.03
// 高於吉他第 24 格，漏進麥克風也會被當成音域外濾掉
const CLICK_HZ = { accent: 3000, normal: 2200 }
const LOOKAHEAD_SECONDS = 0.3
const TICK_MS = 60
export const MAX_RECORD_SECONDS = 300
// 三段靈敏度：[起音門檻, 持續門檻]，越低聽到越多音，也越容易有假音
const SENSITIVITY = { low: [0.75, 0.45], normal: [0.65, 0.4], high: [0.5, 0.3] }
const MIN_NOTE_FRAMES = 6 // 約 70 毫秒
const A4_HZ = 440

const midiToHz = midi => A4_HZ * 2 ** ((midi - 69) / 12)

const MIC_ERRORS = {
  NotAllowedError: '沒有麥克風權限。請在網址列允許使用麥克風後再試一次',
  NotFoundError: '找不到麥克風或錄音介面',
  NotReadableError: '麥克風被其他程式占用，請先關掉再試一次',
  OverconstrainedError: '找不到上次使用的輸入裝置，請重新選擇',
}

async function openInput(deviceId) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('這個瀏覽器不能錄音')
  // 通話用的降噪會把吉他尾音吃掉，全部關閉
  const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false, ...(deviceId && { deviceId: { exact: deviceId } }) }
  try { return await navigator.mediaDevices.getUserMedia({ audio }) } catch (error) {
    throw new Error(MIC_ERRORS[error.name] ?? `無法錄音：${error.message}`, { cause: error })
  }
}

export const listInputs = async () => (await navigator.mediaDevices?.enumerateDevices() ?? []).filter(device => device.kind === 'audioinput' && device.label)

function click(context, time, isAccent) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.frequency.value = isAccent ? CLICK_HZ.accent : CLICK_HZ.normal
  gain.gain.setValueAtTime(isAccent ? 0.5 : 0.3, time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + CLICK_SECONDS)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(time)
  oscillator.stop(time + CLICK_SECONDS)
}

/**
 * 預備一小節後開始錄。onBeat(拍數) 在預備拍時是負數，-1 是最後一拍，0 是正式第一拍。
 * 回傳 { stop, cancel, done }；done 得到 { samples, sampleRate, origin }，origin 是第一拍在錄音裡的秒數。
 */
export async function startRecording({ deviceId, secondsPerBeat, beatsPerBar, keepClick, onBeat, onLevel }) {
  const context = new AudioContext()
  let stream
  const close = () => { stream?.getTracks().forEach(track => track.stop()); if (context.state !== 'closed') context.close() }
  try {
    stream = await openInput(deviceId)
    await context.audioWorklet.addModule(new URL('./recorder-worklet.mjs', import.meta.url))
    await context.resume()
  } catch (error) { close(); throw error }

  const node = new AudioWorkletNode(context, 'recorder', { numberOfOutputs: 0 })
  const chunks = []
  node.port.onmessage = ({ data }) => {
    chunks.push(data)
    onLevel(data.mono.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0))
  }
  context.createMediaStreamSource(stream).connect(node)

  const first = context.currentTime + LEAD_SECONDS
  const downbeat = first + beatsPerBar * secondsPerBeat
  const outputDelay = context.outputLatency || context.baseLatency || 0
  const inputDelay = stream.getAudioTracks()[0].getSettings().latency || 0
  let scheduled = 0
  let shown = null
  let settle
  const done = new Promise((resolve, reject) => { settle = { resolve, reject } })

  const timer = setInterval(() => {
    while (first + scheduled * secondsPerBeat < context.currentTime + LOOKAHEAD_SECONDS && (keepClick || scheduled < beatsPerBar)) {
      click(context, first + scheduled * secondsPerBeat, scheduled % beatsPerBar === 0)
      scheduled++
    }
    const beat = Math.floor((context.currentTime - outputDelay - first) / secondsPerBeat) - beatsPerBar
    if (beat !== shown && beat >= -beatsPerBar) { shown = beat; onBeat(beat) }
    if (context.currentTime - downbeat > MAX_RECORD_SECONDS) stop()
  }, TICK_MS)

  function finish(settleWith) { clearInterval(timer); node.port.onmessage = null; close(); settleWith() }
  function stop() {
    const { sampleRate } = context
    // 人是跟著「聽到的」節拍彈，所以聲音會晚一個輸出延遲加輸入延遲
    const zero = Math.round((downbeat + outputDelay + inputDelay - PREROLL_SECONDS) * sampleRate)
    const end = chunks.length ? chunks.at(-1).frame + chunks.at(-1).mono.length : 0
    const samples = new Float32Array(Math.max(end - zero, 0))
    for (const { frame, mono } of chunks) {
      const at = frame - zero
      if (at >= 0) samples.set(mono, at)
      else if (at + mono.length > 0) samples.set(mono.subarray(-at), 0)
    }
    finish(() => settle.resolve({ samples, sampleRate, origin: PREROLL_SECONDS }))
  }
  stream.getAudioTracks()[0].addEventListener('ended', () => finish(() => settle.reject(new Error('輸入裝置中斷了，請重新錄一次'))))
  return { stop, cancel: () => finish(() => settle.resolve(null)), done }
}

export async function decodeFile(file) {
  const context = new OfflineAudioContext(1, 1, MODEL_RATE)
  let buffer
  try { buffer = await context.decodeAudioData(await file.arrayBuffer()) } catch (error) {
    throw new Error(`讀不懂「${file.name}」，請用 mp3、wav 或 m4a`, { cause: error })
  }
  if (buffer.duration > MAX_RECORD_SECONDS) throw new Error(`音檔太長，請剪到 ${MAX_RECORD_SECONDS / 60} 分鐘以內`)
  const samples = new Float32Array(buffer.length)
  for (let c = 0; c < buffer.numberOfChannels; c++) buffer.getChannelData(c).forEach((sample, i) => { samples[i] += sample / buffer.numberOfChannels })
  return { samples, sampleRate: buffer.sampleRate, origin: 0 }
}

async function toModelInput({ samples, sampleRate }) {
  const peak = samples.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0)
  if (peak < 0.003) throw new Error('幾乎沒有聲音，請檢查輸入裝置和音量')
  const context = new OfflineAudioContext(1, Math.ceil(samples.length / sampleRate * MODEL_RATE), MODEL_RATE)
  const buffer = context.createBuffer(1, samples.length, sampleRate)
  buffer.copyToChannel(samples, 0)
  const source = context.createBufferSource()
  const gain = context.createGain()
  source.buffer = buffer
  gain.gain.value = 0.9 / peak
  source.connect(gain).connect(context.destination)
  source.start()
  return context.startRendering()
}

let engine = null
const loadEngine = () => {
  engine ??= import('./vendor/basic-pitch/basic-pitch.mjs').then(library => ({ library, model: new library.BasicPitch(new URL('./vendor/basic-pitch/model.json', import.meta.url).href) }))
  return engine.catch(error => { engine = null; throw new Error('音高辨識模型載入失敗，請檢查網路後再試', { cause: error }) })
}

/** 回傳 notesAt(靈敏度, 最低音, 最高音)：模型只跑一次，之後換設定不用重算。時間以第一拍為 0 秒。 */
export async function analyze(recording, onProgress) {
  const [{ library, model }, input] = await Promise.all([loadEngine(), toModelInput(recording)])
  const frames = []
  const onsets = []
  await model.evaluateModel(input, (f, o) => { frames.push(...f); onsets.push(...o) }, onProgress)
  return (sensitivity, lowest, highest) => {
    const [onset, frame] = SENSITIVITY[sensitivity]
    const copy = rows => rows.map(row => [...row]) // 函式庫會改到傳入的資料
    const events = library.outputToNotesPoly(copy(frames), copy(onsets), onset, frame, MIN_NOTE_FRAMES, true, midiToHz(highest + 0.5), midiToHz(lowest - 0.5))
    return library.noteFramesToTime(events).map(note => ({ start: note.startTimeSeconds - recording.origin, duration: note.durationSeconds, pitch: note.pitchMidi, amplitude: note.amplitude }))
  }
}

/** 給播放器用的 WAV。 */
export function toWav({ samples, sampleRate }) {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const text = (at, value) => [...value].forEach((letter, i) => view.setUint8(at + i, letter.charCodeAt(0)))
  text(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true)
  text(36, 'data'); view.setUint32(40, samples.length * 2, true)
  samples.forEach((sample, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 0x7fff, true))
  return new Blob([view], { type: 'audio/wav' })
}
