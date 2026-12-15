import { ref, onUnmounted, computed } from 'vue'

// Short original arpeggios, synthesized locally on first play.
const tracks = [
  { title: 'Aurora', cover: './cover.svg', notes: [50,57,64,66,52,59,62,66,47,54,61,64,43,50,57,62] },
  { title: 'Blossom', cover: './blossom.svg', notes: [48,55,60,64,45,52,57,60,41,48,55,60,43,50,55,59] },
  { title: 'Tide', cover: './tide.svg', notes: [51,58,63,67,46,53,58,62,44,51,55,60,48,55,60,67] },
]
export function usePlayer() {
  const index = ref(0)
  const track = computed(() => tracks[index.value])
  const playing = ref(false)
  const elapsed = ref(0)
  const duration = 144
  const volume = ref(68)
  const buffers = new Map<number, AudioBuffer>()
  let context: AudioContext | undefined
  let source: AudioBufferSourceNode | undefined
  let gain: GainNode | undefined
  let start = 0
  let frame = 0

  function pause() {
    cancelAnimationFrame(frame)
    source?.stop()
    source = undefined
    playing.value = false
  }
  function audioLoop(context: AudioContext) {
    const cached = buffers.get(index.value)
    if (cached) return cached
    const rate = context.sampleRate
    const loop = context.createBuffer(1, rate * 12, rate)
    const samples = loop.getChannelData(0)
    track.value.notes.forEach((note, n) => {
      const pitch = 2 * Math.PI * 440 * 2 ** ((note - 69) / 12)
      for (let i = 0; i < rate * 4; i++) {
        const t = i / rate
        const tone = Math.sin(pitch*t) + .22 * Math.sin(pitch*2*t)
        samples[(i + Math.round(n * .75 * rate)) % samples.length] +=
          tone * Math.min(t*9, 1) * Math.exp(-1.55*t) * .2
      }
    })
    buffers.set(index.value, loop)
    return loop
  }
  function play() {
    pause()
    context ??= new AudioContext()
    void context.resume()
    if (!gain) {
      gain = context.createGain()
      gain.connect(context.destination)
    }
    gain.gain.value = volume.value / 100
    source = context.createBufferSource()
    source.buffer = audioLoop(context)
    source.loop = true
    source.connect(gain)
    start = context.currentTime - elapsed.value
    source.start(0, elapsed.value % 12)
    playing.value = true
    let lastVolume = volume.value
    function tick() {
      if (!context || !gain) return
      if (lastVolume !== volume.value) {
        lastVolume = volume.value
        gain.gain.setTargetAtTime(lastVolume / 100, context.currentTime, .02)
      }
      const seconds = context.currentTime - start
      if (seconds >= duration) return change(1)
      if (seconds - elapsed.value >= .1) elapsed.value = seconds
      frame = requestAnimationFrame(tick)
    }
    tick()
  }
  function seek(seconds: number) {
    elapsed.value = seconds
    if (playing.value) play()
  }
  function change(step: number) {
    index.value = (index.value + step + tracks.length) % tracks.length
    seek(0)
  }
  function time(seconds: number) {
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
  }
  onUnmounted(() => { pause(); void context?.close() })
  return { track, index, playing, play, pause, elapsed, time, duration, volume, change, seek }
}
