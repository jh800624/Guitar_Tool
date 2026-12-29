// 收下每一段輸入並標上它的時間，錄音才能和節拍器對齊。
class Recorder extends AudioWorkletProcessor {
  process([channels]) {
    if (!channels.length) return true
    // 錄音介面常把吉他放在其中一個聲道，全部相加才不會漏掉
    const mono = new Float32Array(channels[0].length)
    for (const channel of channels) channel.forEach((sample, i) => { mono[i] += sample })
    this.port.postMessage({ frame: currentFrame, mono }, [mono.buffer])
    return true
  }
}
registerProcessor('recorder', Recorder)
