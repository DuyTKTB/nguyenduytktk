import React, { useEffect, useRef, useState } from 'react'

interface PortraitParticle3DProps {
  src?: string
  introReady?: boolean
  interactive?: boolean
  docked?: boolean
  density?: 'hero' | 'compact'
  className?: string
  ariaLabel?: string
}

interface ParticleCloud {
  count: number
  // Rest positions in normalized 3D space [-1, 1]
  baseX: Float32Array
  baseY: Float32Array
  baseZ: Float32Array
  // Current animated positions
  posX: Float32Array
  posY: Float32Array
  posZ: Float32Array
  // Per-particle velocities for elastic spring physics
  velX: Float32Array
  velY: Float32Array
  velZ: Float32Array
  // Visual attributes
  size: Float32Array
  brightness: Float32Array
  alpha: Float32Array
  phase: Float32Array
  isAmbient: Uint8Array
}

const VERT_SHADER = `
  attribute vec3 aPosition;
  attribute float aSize;
  attribute float aBrightness;
  attribute float aAlpha;
  attribute float aPhase;
  attribute float aAmbient;

  uniform float uDpr;
  uniform float uScale;
  uniform float uPointScale;
  uniform float uRotY;
  uniform float uRotX;
  uniform float uFov;
  uniform float uCameraZ;
  uniform float uAspect;
  uniform float uTime;
  uniform vec2 uMouseLocal;
  uniform float uMouseActive;

  varying float vBrightness;
  varying float vAlpha;
  varying float vDepth;

  void main() {
    // 3D rotation around Y (yaw) then X (pitch)
    float cy = cos(uRotY);
    float sy = sin(uRotY);
    float cx = cos(uRotX);
    float sx = sin(uRotX);

    vec3 p = aPosition;

    // GPU-driven holographic breathing wave & ambient 3D stardust drift (0% JS CPU cost!)
    if (aAmbient > 0.5) {
      p.x += sin(uTime * 0.45 + aPhase) * 0.055;
      p.y = mod(p.y + uTime * 0.045 + 0.96, 1.92) - 0.96;
      p.z += cos(uTime * 0.38 + aPhase) * 0.07;
    } else {
      p.z += sin(uTime * 1.45 + p.y * 3.4 + aPhase * 0.35) * 0.0085;
      p.x += cos(uTime * 0.95 + aPhase) * 0.0022;
    }

    // Yaw
    float x1 = p.x * cy - p.z * sy;
    float z1 = p.x * sy + p.z * cy;
    // Pitch
    float y2 = p.y * cx - z1 * sx;
    float z2 = p.y * sx + z1 * cx;

    float depth = uCameraZ - z2;
    float perspective = uFov / max(0.65, depth);

    vec2 projected = vec2(x1 * perspective / uAspect, y2 * perspective) * uScale;
    gl_Position = vec4(projected, clamp(-z2 * 0.25, -0.95, 0.95), 1.0);

    // Subtle light-field boost around cursor
    float cursorDist = length(projected - uMouseLocal);
    float cursorGlow = uMouseActive * smoothstep(0.42, 0.0, cursorDist) * 0.38;

    // Depth-attenuated particle diameter
    float depthFactor = clamp((z2 + 0.55) / 1.1, 0.0, 1.0);
    gl_PointSize = max(
      1.1,
      aSize * perspective * uDpr * uPointScale * (0.76 + depthFactor * 0.42 + cursorGlow * 0.35)
    );

    vBrightness = min(1.35, aBrightness * (0.74 + depthFactor * 0.38) + cursorGlow);
    vAlpha = min(1.0, aAlpha * (0.74 + depthFactor * 0.32) + cursorGlow * 0.25);
    vDepth = depthFactor;
  }
`

const FRAG_SHADER = `
  precision mediump float;

  varying float vBrightness;
  varying float vAlpha;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp luminous core + delicate silver halo for unmistakable 3D dot texture
    float core = smoothstep(0.46, 0.08, d);
    float sparkle = smoothstep(0.24, 0.0, d) * 0.45;
    float shape = clamp(core + sparkle, 0.0, 1.0);

    // Monochrome platinum-white palette with subtle cool-silver shadow tint
    vec3 coolSilver = vec3(0.74, 0.77, 0.83);
    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 color = mix(coolSilver, pureWhite, clamp(vBrightness * 0.95 + vDepth * 0.18, 0.0, 1.0));
    color *= clamp(0.42 + vBrightness * 0.72, 0.0, 1.18);

    float finalAlpha = clamp(shape * vAlpha, 0.0, 1.0);
    gl_FragColor = vec4(color * finalAlpha, finalAlpha);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function buildPortraitCloud(img: HTMLImageElement, density: 'hero' | 'compact'): ParticleCloud {
  // Clean LiDAR lattice resolution so individual 3D dots & curved depth rows read unmistakably
  const grid = density === 'hero' ? 136 : 96
  const offscreen = document.createElement('canvas')
  offscreen.width = grid
  offscreen.height = grid
  const ctx = offscreen.getContext('2d', { willReadFrequently: true })
  if (!ctx) {
    return {
      count: 0,
      baseX: new Float32Array(0),
      baseY: new Float32Array(0),
      baseZ: new Float32Array(0),
      posX: new Float32Array(0),
      posY: new Float32Array(0),
      posZ: new Float32Array(0),
      velX: new Float32Array(0),
      velY: new Float32Array(0),
      velZ: new Float32Array(0),
      size: new Float32Array(0),
      brightness: new Float32Array(0),
      alpha: new Float32Array(0),
      phase: new Float32Array(0),
      isAmbient: new Uint8Array(0),
    }
  }

  // Fit portrait cleanly with bottom alignment matching object-contain object-bottom
  const iw = img.naturalWidth || img.width || 1
  const ih = img.naturalHeight || img.height || 1
  const scale = Math.min(grid / iw, grid / ih)
  const dw = iw * scale
  const dh = ih * scale
  const dx = (grid - dw) * 0.5
  const dy = grid - dh

  ctx.clearRect(0, 0, grid, grid)
  ctx.drawImage(img, dx, dy, dw, dh)

  const { data } = ctx.getImageData(0, 0, grid, grid)

  // Precompute luminance and alpha grids for Sobel edge relief
  const lumGrid = new Float32Array(grid * grid)
  const alphaGrid = new Float32Array(grid * grid)
  for (let i = 0; i < grid * grid; i++) {
    const o = i * 4
    alphaGrid[i] = data[o + 3] / 255
    lumGrid[i] = (0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2]) / 255
  }

  // Deterministic pseudo-random generator for clean organic micro-jitter
  let seed = 133791
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }

  const bx: number[] = []
  const by: number[] = []
  const bz: number[] = []
  const sz: number[] = []
  const br: number[] = []
  const al: number[] = []
  const ph: number[] = []
  const amb: number[] = []

  const cellSize = 2 / grid

  for (let gy = 1; gy < grid - 1; gy++) {
    const ny = gy / (grid - 1) // 0 top -> 1 bottom
    for (let gx = 1; gx < grid - 1; gx++) {
      const idx = gy * grid + gx
      const a = alphaGrid[idx]
      if (a < 0.16) continue

      const nx = gx / (grid - 1) // 0 left -> 1 right
      const lum = lumGrid[idx]

      // Bottom editorial dissolve: smoothly thin & fade particles below y = 0.77
      let bottomFade = 1
      if (ny > 0.77) {
        const t = (ny - 0.77) / 0.23
        bottomFade = Math.max(0, 1 - t * t * 1.05)
        if (rand() > 0.22 + bottomFade * 0.78) continue
      }

      // 3x3 Sobel gradient on luminance (captures shirt folds, collar, glasses frame, lips, buttons)
      const tl = lumGrid[idx - grid - 1]
      const tc = lumGrid[idx - grid]
      const tr = lumGrid[idx - grid + 1]
      const ml = lumGrid[idx - 1]
      const mr = lumGrid[idx + 1]
      const bl = lumGrid[idx + grid - 1]
      const bc = lumGrid[idx + grid]
      const brg = lumGrid[idx + grid + 1]

      const gxLum = -tl - 2 * ml - bl + tr + 2 * mr + brg
      const gyLum = -tl - 2 * tc - tr + bl + 2 * bc + brg
      const lumEdge = Math.min(1, Math.hypot(gxLum, gyLum) * 1.45)

      // Alpha silhouette edge (gives rim-lit LiDAR contour)
      const aGx =
        -alphaGrid[idx - grid - 1] -
        2 * alphaGrid[idx - 1] -
        alphaGrid[idx + grid - 1] +
        alphaGrid[idx - grid + 1] +
        2 * alphaGrid[idx + 1] +
        alphaGrid[idx + grid + 1]
      const aGy =
        -alphaGrid[idx - grid - 1] -
        2 * alphaGrid[idx - grid] -
        alphaGrid[idx - grid + 1] +
        alphaGrid[idx + grid - 1] +
        2 * alphaGrid[idx + grid] +
        alphaGrid[idx + grid + 1]
      const rimEdge = Math.min(1, Math.hypot(aGx, aGy) * 0.42)

      // Minimal micro-jitter preserves clean 3D LiDAR scan rows so facial topography bends visibly in 3D
      const jitterX = (rand() - 0.5) * cellSize * 0.14
      const jitterY = (rand() - 0.5) * cellSize * 0.14

      // Map to WebGL coords: x in [-0.94, 0.94], y in [-0.96, 0.94] (+Y up)
      const px = (nx - 0.5) * 1.88 + jitterX
      const py = (0.5 - ny) * 1.9 + jitterY

      // Sculpted volumetric 3D depth Z (clear 3D topography for face, shoulders & crossed arms):
      // 1) Head ellipsoid bulge (face/nose/sunglasses forward, ears/hair curving back)
      const headDx = (nx - 0.49) / 0.165
      const headDy = (ny - 0.21) / 0.17
      const headDist2 = headDx * headDx + headDy * headDy
      const headDepth = headDist2 < 1.25 ? Math.max(0, 1 - headDist2 * 0.8) * 0.34 : 0

      // 2) Torso cylinder curvature + crossed forearms protruding forward
      const torsoDx = (nx - 0.505) / 0.32
      const torsoBand = ny > 0.33 ? Math.min(1, (ny - 0.33) / 0.12) : 0
      const torsoDepth = torsoBand * Math.max(0, 1 - torsoDx * torsoDx * 0.92) * 0.27

      const armDx = (nx - 0.48) / 0.24
      const armDy = (ny - 0.72) / 0.12
      const armDist2 = armDx * armDx + armDy * armDy
      const armBulge = armDist2 < 1.0 ? (1 - armDist2) * 0.18 : 0

      // 3) Luminance + edge micro-relief (bright cheeks, nose, forearms & white buttons pop forward)
      const microRelief = (lum - 0.32) * 0.21 + lumEdge * 0.065 + (rand() - 0.5) * 0.018
      // Extra gentle scatter at bottom fade
      const fadeDropZ = ny > 0.77 ? (rand() - 0.5) * (1 - bottomFade) * 0.26 : 0

      const pz = headDepth + torsoDepth + armBulge + microRelief - 0.18 + fadeDropZ

      // High-contrast Apple Studio Monochrome Chiaroscuro:
      // - Face, arms, buttons & rim lights: bright crisp pure-white dots
      // - Sunglasses lenses: ultra-dark subtle dots so the iconic shades contrast sharply against the bright face
      // - Black shirt: sleek dark-silver structured dot mesh with bright silver fold edges
      const isFaceZone = ny > 0.10 && ny < 0.35 && nx > 0.35 && nx < 0.64
      const isSunglassesZone = isFaceZone && ny > 0.165 && ny < 0.255 && nx > 0.37 && nx < 0.61
      const isDarkLens = isSunglassesZone && lum < 0.22

      let intensity: number
      let dotSize: number
      let dotAlpha: number
      const baseScale = density === 'hero' ? 1.0 : 0.92

      if (isDarkLens) {
        // Keep sunglasses lenses deeply dark; let specular rim/frame edges glint cleanly
        intensity = 0.08 + lumEdge * 0.62
        dotSize = (0.95 + lumEdge * 1.9) * baseScale
        dotAlpha = Math.min(1, a * (0.12 + lumEdge * 0.68) * bottomFade)
      } else if (isFaceZone && lum > 0.28) {
        // High-clarity sculpted face skin (forehead, cheeks, nose bridge, lips, chin)
        const skinCurve = Math.pow(Math.min(1, lum * 1.08), 0.72)
        intensity = Math.min(1, 0.38 + skinCurve * 0.62 + lumEdge * 0.24)
        dotSize = (1.65 + skinCurve * 2.35 + lumEdge * 0.45) * baseScale
        dotAlpha = Math.min(1, a * (0.58 + skinCurve * 0.42) * bottomFade)
      } else {
        // Hair, collar, black shirt, crossed forearms, white buttons & bright studio rim lights
        const shapedLum = Math.pow(lum, 0.85)
        intensity = Math.min(1, 0.16 + shapedLum * 0.84 + lumEdge * 0.42 + rimEdge * 0.38)
        dotSize = (1.28 + shapedLum * 2.45 + lumEdge * 0.75 + rimEdge * 0.7) * baseScale
        dotAlpha = Math.min(1, a * (0.24 + shapedLum * 0.72 + lumEdge * 0.32 + rimEdge * 0.35) * bottomFade)
      }

      bx.push(px)
      by.push(py)
      bz.push(pz)
      sz.push(dotSize)
      br.push(intensity)
      al.push(dotAlpha)
      ph.push(rand() * Math.PI * 2)
      amb.push(0)
    }
  }

  // Add ambient floating 3D depth-field stardust around and in front/behind the portrait
  const ambientCount = density === 'hero' ? 380 : 190
  for (let i = 0; i < ambientCount; i++) {
    const angle = rand() * Math.PI * 2
    const radius = 0.28 + Math.pow(rand(), 0.7) * 0.78
    const ax = Math.cos(angle) * radius * 0.92
    const ay = (rand() - 0.48) * 1.85
    const az = (rand() - 0.46) * 1.05 // True foreground & background parallax!

    bx.push(ax)
    by.push(ay)
    bz.push(az)
    sz.push(1.1 + rand() * 2.1)
    br.push(0.45 + rand() * 0.55)
    al.push(0.16 + rand() * 0.48)
    ph.push(rand() * Math.PI * 2)
    amb.push(1)
  }

  const count = bx.length
  const baseX = new Float32Array(bx)
  const baseY = new Float32Array(by)
  const baseZ = new Float32Array(bz)
  const posX = new Float32Array(count)
  const posY = new Float32Array(count)
  const posZ = new Float32Array(count)

  // Start dispersed in 3D space so particles assemble cinematically on reveal
  for (let i = 0; i < count; i++) {
    const spread = amb[i] ? 1.2 : 1.55
    posX[i] = baseX[i] * spread + (rand() - 0.5) * 0.85
    posY[i] = baseY[i] * spread + (rand() - 0.5) * 0.75
    posZ[i] = baseZ[i] + (rand() - 0.5) * 1.4
  }

  return {
    count,
    baseX,
    baseY,
    baseZ,
    posX,
    posY,
    posZ,
    velX: new Float32Array(count),
    velY: new Float32Array(count),
    velZ: new Float32Array(count),
    size: new Float32Array(sz),
    brightness: new Float32Array(br),
    alpha: new Float32Array(al),
    phase: new Float32Array(ph),
    isAmbient: new Uint8Array(amb),
  }
}

export function PortraitParticle3D({
  src = '/images/portrait/duy-cutout-hero.png',
  introReady = true,
  interactive = true,
  docked = false,
  density = 'hero',
  className = '',
  ariaLabel = 'Nguyen The Duy — Interactive 3D Particle Portrait',
}: PortraitParticle3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [cloudReady, setCloudReady] = useState(false)
  const [fallbackImage, setFallbackImage] = useState(false)

  const introReadyRef = useRef(introReady)
  const interactiveRef = useRef(interactive)
  const dockedRef = useRef(docked)

  useEffect(() => {
    introReadyRef.current = introReady
  }, [introReady])

  useEffect(() => {
    interactiveRef.current = interactive
  }, [interactive])

  useEffect(() => {
    dockedRef.current = docked
  }, [docked])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let disposed = false
    let rafId = 0

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    // Try WebGL first (blazing 60fps for 10k+ glowing 3D particles); fall back cleanly to Canvas 2D
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    })
    const ctx2d = gl ? null : canvas.getContext('2d')

    if (!gl && !ctx2d) {
      setFallbackImage(true)
      return
    }

    // WebGL setup
    let program: WebGLProgram | null = null
    let posBuffer: WebGLBuffer | null = null
    let sizeBuffer: WebGLBuffer | null = null
    let brightBuffer: WebGLBuffer | null = null
    let alphaBuffer: WebGLBuffer | null = null
    let phaseBuffer: WebGLBuffer | null = null
    let ambientBuffer: WebGLBuffer | null = null
    let interleavedPos: Float32Array | null = null
    let aPosLoc = -1
    let aSizeLoc = -1
    let aBrightLoc = -1
    let aAlphaLoc = -1
    let aPhaseLoc = -1
    let aAmbientLoc = -1
    let uDprLoc: WebGLUniformLocation | null = null
    let uScaleLoc: WebGLUniformLocation | null = null
    let uPointScaleLoc: WebGLUniformLocation | null = null
    let uRotYLoc: WebGLUniformLocation | null = null
    let uRotXLoc: WebGLUniformLocation | null = null
    let uFovLoc: WebGLUniformLocation | null = null
    let uCameraZLoc: WebGLUniformLocation | null = null
    let uAspectLoc: WebGLUniformLocation | null = null
    let uTimeLoc: WebGLUniformLocation | null = null
    let uMouseLocalLoc: WebGLUniformLocation | null = null
    let uMouseActiveLoc: WebGLUniformLocation | null = null

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER)
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER)
      if (!vs || !fs) {
        setFallbackImage(true)
        return
      }
      program = gl.createProgram()
      if (!program) {
        setFallbackImage(true)
        return
      }
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program)
        setFallbackImage(true)
        return
      }

      gl.useProgram(program)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.disable(gl.DEPTH_TEST)

      aPosLoc = gl.getAttribLocation(program, 'aPosition')
      aSizeLoc = gl.getAttribLocation(program, 'aSize')
      aBrightLoc = gl.getAttribLocation(program, 'aBrightness')
      aAlphaLoc = gl.getAttribLocation(program, 'aAlpha')
      aPhaseLoc = gl.getAttribLocation(program, 'aPhase')
      aAmbientLoc = gl.getAttribLocation(program, 'aAmbient')

      uDprLoc = gl.getUniformLocation(program, 'uDpr')
      uScaleLoc = gl.getUniformLocation(program, 'uScale')
      uPointScaleLoc = gl.getUniformLocation(program, 'uPointScale')
      uRotYLoc = gl.getUniformLocation(program, 'uRotY')
      uRotXLoc = gl.getUniformLocation(program, 'uRotX')
      uFovLoc = gl.getUniformLocation(program, 'uFov')
      uCameraZLoc = gl.getUniformLocation(program, 'uCameraZ')
      uAspectLoc = gl.getUniformLocation(program, 'uAspect')
      uTimeLoc = gl.getUniformLocation(program, 'uTime')
      uMouseLocalLoc = gl.getUniformLocation(program, 'uMouseLocal')
      uMouseActiveLoc = gl.getUniformLocation(program, 'uMouseActive')
    }

    let cloud: ParticleCloud | null = null
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let width = 1
    let height = 1
    let isVisible = true

    const syncSize = () => {
      // Use unscaled layout dimensions so CSS transform: scale() on FloatingPortraitDock never downscales WebGL resolution
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (cw < 2 || ch < 2) return
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = cw
      height = ch
      const targetW = Math.max(1, Math.round(width * dpr))
      const targetH = Math.max(1, Math.round(height * dpr))
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      if (gl) {
        gl.viewport(0, 0, targetW, targetH)
      }
    }

    const resizeObserver = new ResizeObserver(syncSize)
    resizeObserver.observe(canvas)
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 },
    )
    io.observe(canvas)
    syncSize()

    // Pointer state (global mouse tracking so pointer-events-none doesn't block hero UI clicks)
    const pointer = {
      normX: 0, // [-1, 1] viewport tilt
      normY: 0,
      localX: 99, // normalized [-1, 1] inside canvas
      localY: 99,
      active: false,
      lastMoveTs: 0,
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!interactiveRef.current) return
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      pointer.normX = (e.clientX / vw) * 2 - 1
      pointer.normY = (e.clientY / vh) * 2 - 1
      pointer.lastMoveTs = performance.now()

      const rect = canvas.getBoundingClientRect()
      if (rect.width > 10 && rect.height > 10) {
        const lx = ((e.clientX - rect.left) / rect.width) * 2 - 1
        const ly = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
        const inRange = lx >= -1.25 && lx <= 1.25 && ly >= -1.25 && ly <= 1.25
        pointer.localX = lx
        pointer.localY = ly
        pointer.active = inRange
      }
    }

    const onPointerLeave = () => {
      pointer.active = false
      pointer.normX = 0
      pointer.normY = 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    // Load cutout image & sample into 3D point cloud
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    img.src = src

    img.onload = () => {
      if (disposed) return
      cloud = buildPortraitCloud(img, density)

      if (cloud.count === 0) {
        setFallbackImage(true)
        return
      }

      // If reduced motion or already ready, snap gently into place
      if (reducedMotion) {
        cloud.posX.set(cloud.baseX)
        cloud.posY.set(cloud.baseY)
        cloud.posZ.set(cloud.baseZ)
      }

      if (gl && program) {
        interleavedPos = new Float32Array(cloud.count * 3)
        for (let i = 0; i < cloud.count; i++) {
          interleavedPos[i * 3] = cloud.posX[i]
          interleavedPos[i * 3 + 1] = cloud.posY[i]
          interleavedPos[i * 3 + 2] = cloud.posZ[i]
        }

        posBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, interleavedPos, gl.DYNAMIC_DRAW)

        sizeBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, cloud.size, gl.STATIC_DRAW)

        brightBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, brightBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, cloud.brightness, gl.STATIC_DRAW)

        alphaBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, cloud.alpha, gl.STATIC_DRAW)

        phaseBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, phaseBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, cloud.phase, gl.STATIC_DRAW)

        ambientBuffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, ambientBuffer)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cloud.isAmbient), gl.STATIC_DRAW)

        // Bind static vertex attribute pointers once so per-frame draw calls stay ultra-lean
        gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer)
        gl.enableVertexAttribArray(aSizeLoc)
        gl.vertexAttribPointer(aSizeLoc, 1, gl.FLOAT, false, 0, 0)

        gl.bindBuffer(gl.ARRAY_BUFFER, brightBuffer)
        gl.enableVertexAttribArray(aBrightLoc)
        gl.vertexAttribPointer(aBrightLoc, 1, gl.FLOAT, false, 0, 0)

        gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuffer)
        gl.enableVertexAttribArray(aAlphaLoc)
        gl.vertexAttribPointer(aAlphaLoc, 1, gl.FLOAT, false, 0, 0)

        if (aPhaseLoc >= 0) {
          gl.bindBuffer(gl.ARRAY_BUFFER, phaseBuffer)
          gl.enableVertexAttribArray(aPhaseLoc)
          gl.vertexAttribPointer(aPhaseLoc, 1, gl.FLOAT, false, 0, 0)
        }
        if (aAmbientLoc >= 0) {
          gl.bindBuffer(gl.ARRAY_BUFFER, ambientBuffer)
          gl.enableVertexAttribArray(aAmbientLoc)
          gl.vertexAttribPointer(aAmbientLoc, 1, gl.FLOAT, false, 0, 0)
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
        gl.enableVertexAttribArray(aPosLoc)
        gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, 0, 0)
      }

      setCloudReady(true)
    }

    img.onerror = () => {
      if (!disposed) setFallbackImage(true)
    }

    let rotY = 0
    let rotX = 0
    let smoothMouseX = 0
    let smoothMouseY = 0
    let assembleProgress = 0
    let physicsActive = !reducedMotion
    const startTs = performance.now()
    let prevTs = startTs
    let lastDrawTs = 0

    const FOV = 2.35
    const CAMERA_Z = 2.42
    const VIEW_SCALE = 1.01

    const renderFrame = (now: number) => {
      if (disposed) return
      rafId = requestAnimationFrame(renderFrame)
      if (document.hidden || !isVisible || !cloud) return

      const isDocked = dockedRef.current
      // When docked as mini corner badge while scrolling the site, throttle to ~20fps to keep rest of page silky 60fps
      if (isDocked && now - lastDrawTs < 48) return
      lastDrawTs = now

      const dt = Math.min(0.05, Math.max(0.004, (now - prevTs) / 1000))
      prevTs = now
      const t = (now - startTs) * 0.001

      // Smooth cinematic assembly once introReady is true
      if (introReadyRef.current) {
        assembleProgress = Math.min(1, assembleProgress + dt * 1.45)
      }

      // Smooth camera tilt: subtle continuous 3D idle orbit + responsive cursor parallax
      const pointerFresh = now - pointer.lastMoveTs < 3000
      const targetMx = interactiveRef.current && pointerFresh && !isDocked ? pointer.normX : 0
      const targetMy = interactiveRef.current && pointerFresh && !isDocked ? pointer.normY : 0

      smoothMouseX += (targetMx - smoothMouseX) * Math.min(1, dt * 4.5)
      smoothMouseY += (targetMy - smoothMouseY) * Math.min(1, dt * 4.5)

      const idleYaw = reducedMotion ? 0 : Math.sin(t * 0.58) * 0.145
      const idlePitch = reducedMotion ? 0 : Math.cos(t * 0.43) * 0.042

      const targetRotY = idleYaw + smoothMouseX * 0.28
      const targetRotX = idlePitch + smoothMouseY * 0.15

      rotY += (targetRotY - rotY) * Math.min(1, dt * 5.2)
      rotX += (targetRotX - rotX) * Math.min(1, dt * 5.2)

      const {
        count,
        baseX,
        baseY,
        baseZ,
        posX,
        posY,
        posZ,
        velX,
        velY,
        velZ,
        phase,
        isAmbient,
      } = cloud

      const mouseActive =
        interactiveRef.current &&
        pointer.active &&
        pointerFresh &&
        !isDocked &&
        !reducedMotion &&
        assembleProgress > 0.45

      if (mouseActive || assembleProgress < 1) {
        physicsActive = true
      }

      const mx = pointer.localX
      const my = pointer.localY

      let uploadedPositions = false
      // Only run JS spring physics & VBO upload while assembling or actively scattering particles!
      // Once settled, the GPU vertex shader runs 3D rotation, breathing wave & ambient drift at ~0% CPU!
      if (physicsActive) {
        const repulseRadius = 0.24
        const repulseRadiusSq = repulseRadius * repulseRadius
        const springK = reducedMotion ? 0.28 : 0.088 + assembleProgress * 0.056
        const damping = 0.83
        const stepScale = dt * 60
        let maxEnergy = 0

        for (let i = 0; i < count; i++) {
          if (isAmbient[i]) {
            // Ambient drift runs purely on GPU shader; just settle ambient anchors cleanly
            posX[i] += (baseX[i] - posX[i]) * 0.12
            posY[i] += (baseY[i] - posY[i]) * 0.12
            posZ[i] += (baseZ[i] - posZ[i]) * 0.12
          } else {
            const dxBase = baseX[i] - posX[i]
            const dyBase = baseY[i] - posY[i]
            const dzBase = baseZ[i] - posZ[i]

            let vx = (velX[i] + dxBase * springK * stepScale) * damping
            let vy = (velY[i] + dyBase * springK * stepScale) * damping
            let vz = (velZ[i] + dzBase * springK * stepScale) * damping

            if (mouseActive) {
              const dx = posX[i] - mx
              const dy = posY[i] - my
              const distSq = dx * dx + dy * dy
              if (distSq < repulseRadiusSq && distSq > 0.00001) {
                const p = phase[i]
                const dist = Math.sqrt(distSq)
                const falloff = 1 - dist / repulseRadius
                const grainVariance = 0.55 + (p / (Math.PI * 2)) * 0.9
                const force = falloff * falloff * 0.024 * grainVariance * stepScale
                const invD = 1 / dist
                const swirl = Math.sin(p * 2.0 + t * 2.5) * 0.45
                vx += (dx * invD * 0.72 - dy * invD * (0.38 + swirl * 0.25)) * force
                vy += (dy * invD * 0.72 + dx * invD * (0.38 + swirl * 0.25)) * force
                vz += falloff * (0.042 + 0.028 * Math.cos(p)) * stepScale
              }
            }

            posX[i] += vx * stepScale
            posY[i] += vy * stepScale
            posZ[i] += vz * stepScale
            velX[i] = vx
            velY[i] = vy
            velZ[i] = vz

            const energy = dxBase * dxBase + dyBase * dyBase + dzBase * dzBase + vx * vx + vy * vy + vz * vz
            if (energy > maxEnergy) maxEnergy = energy
          }

          if (interleavedPos) {
            const o = i * 3
            interleavedPos[o] = posX[i]
            interleavedPos[o + 1] = posY[i]
            interleavedPos[o + 2] = posZ[i]
          }
        }

        uploadedPositions = true
        if (!mouseActive && assembleProgress >= 1 && maxEnergy < 0.000015) {
          // Snap exact rest coordinates and sleep JS physics loop until next mouse hover!
          for (let i = 0; i < count; i++) {
            posX[i] = baseX[i]
            posY[i] = baseY[i]
            posZ[i] = baseZ[i]
            velX[i] = 0
            velY[i] = 0
            velZ[i] = 0
            if (interleavedPos) {
              const o = i * 3
              interleavedPos[o] = baseX[i]
              interleavedPos[o + 1] = baseY[i]
              interleavedPos[o + 2] = baseZ[i]
            }
          }
          physicsActive = false
        }
      }

      if (gl && program && interleavedPos && posBuffer) {
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)

        const refDim = density === 'hero' ? 680 : 420
        const pointScale = Math.min(1.35, Math.max(0.62, Math.min(width, height) / refDim))

        gl.useProgram(program)
        gl.uniform1f(uDprLoc, dpr)
        gl.uniform1f(uScaleLoc, VIEW_SCALE)
        gl.uniform1f(uPointScaleLoc, pointScale)
        gl.uniform1f(uRotYLoc, rotY)
        gl.uniform1f(uRotXLoc, rotX)
        gl.uniform1f(uFovLoc, FOV)
        gl.uniform1f(uCameraZLoc, CAMERA_Z)
        gl.uniform1f(uAspectLoc, Math.max(0.5, width / Math.max(1, height)))
        gl.uniform1f(uTimeLoc, reducedMotion ? 0 : t)
        gl.uniform2f(uMouseLocalLoc, mx, my)
        gl.uniform1f(uMouseActiveLoc, mouseActive ? 1.0 : 0.0)

        if (uploadedPositions) {
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer)
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, interleavedPos)
        }

        gl.drawArrays(gl.POINTS, 0, count)
      } else if (ctx2d) {
        // Clean Canvas 2D software fallback if WebGL is unavailable
        const cw = canvas.width
        const ch = canvas.height
        ctx2d.clearRect(0, 0, cw, ch)

        const cy = Math.cos(rotY)
        const sy = Math.sin(rotY)
        const cx = Math.cos(rotX)
        const sx = Math.sin(rotX)
        const halfW = cw * 0.5
        const halfH = ch * 0.5
        const aspect = Math.max(0.5, cw / Math.max(1, ch))

        for (let i = 0; i < count; i++) {
          const x0 = posX[i]
          const y0 = posY[i]
          const z0 = posZ[i]

          const x1 = x0 * cy - z0 * sy
          const z1 = x0 * sy + z0 * cy
          const y2 = y0 * cx - z1 * sx
          const z2 = y0 * sx + z1 * cx

          const depth = CAMERA_Z - z2
          if (depth < 0.5) continue
          const persp = FOV / depth

          const sxPos = halfW + ((x1 * persp) / aspect) * VIEW_SCALE * halfW
          const syPos = halfH - y2 * persp * VIEW_SCALE * halfH
          const r = Math.max(0.7, cloud.size[i] * persp * dpr * 0.34)
          const b = Math.min(255, Math.round((0.45 + cloud.brightness[i] * 0.55) * 255))
          const a = Math.min(1, cloud.alpha[i] * 0.9)

          ctx2d.fillStyle = `rgba(${b},${b},${Math.min(255, b + 8)},${a.toFixed(2)})`
          ctx2d.beginPath()
          ctx2d.arc(sxPos, syPos, r, 0, Math.PI * 2)
          ctx2d.fill()
        }
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      if (gl) {
        if (posBuffer) gl.deleteBuffer(posBuffer)
        if (sizeBuffer) gl.deleteBuffer(sizeBuffer)
        if (brightBuffer) gl.deleteBuffer(brightBuffer)
        if (alphaBuffer) gl.deleteBuffer(alphaBuffer)
        if (phaseBuffer) gl.deleteBuffer(phaseBuffer)
        if (ambientBuffer) gl.deleteBuffer(ambientBuffer)
        if (program) gl.deleteProgram(program)
      }
    }
  }, [src, density])

  if (fallbackImage) {
    return (
      <img
        src={src}
        alt={ariaLabel}
        className={`h-full w-full object-contain object-bottom grayscale drop-shadow-[0_28px_72px_rgba(0,0,0,0.92)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] ${className}`}
      />
    )
  }

  return (
    <div className={`relative h-full w-full ${className}`} role="img" aria-label={ariaLabel}>
      {/* Subtle volumetric monochrome halo behind the 3D point-cloud */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.03)_48%,transparent_74%)] blur-2xl"
      />
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-700 ${cloudReady ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
