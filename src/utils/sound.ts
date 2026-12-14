// Subtle Apple VisionOS-inspired tactile micro-sound synthesizer (Web Audio API, 0 KB assets)

let audioCtx: AudioContext | null = null
let soundEnabled = false

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return null
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isSoundEnabled(): boolean {
  return soundEnabled
}

export function setSoundEnabled(next: boolean): void {
  soundEnabled = next
  if (next) {
    playChime()
  }
}

export function playTick(): void {
  if (!soundEnabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(1180, now)
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.028)
  gain.gain.setValueAtTime(0.032, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.034)
}

export function playClick(): void {
  if (!soundEnabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(760, now)
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.048)
  gain.gain.setValueAtTime(0.055, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.056)
}

export function playChime(): void {
  if (!soundEnabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  const now = ctx.currentTime
  const freqs = [587.33, 880] // D5 -> A5 crisp fifth
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    const t0 = now + idx * 0.055
    osc.frequency.setValueAtTime(f, t0)
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.linearRampToValueAtTime(0.045, t0 + 0.014)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t0)
    osc.stop(t0 + 0.24)
  })
}
