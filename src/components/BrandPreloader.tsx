import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_MONO } from './MonochromeChrome'

// Exact pixel-traced vector paths from /images/brand/tk-crown-white.png (957x1024)
const TK_OUTER_PATH =
  'M212.0 395.0 L638.0 395.0 L666.0 527.0 L663.0 529.0 L646.0 532.0 L619.0 542.0 L596.0 554.0 L595.0 556.0 L584.0 562.0 L582.0 565.0 L580.0 565.0 L578.0 568.0 L576.0 568.0 L559.0 584.0 L557.0 584.0 L481.0 660.0 L481.0 669.0 L605.0 684.0 L627.0 731.0 L627.0 734.0 L632.0 742.0 L632.0 745.0 L636.0 751.0 L636.0 754.0 L638.0 755.0 L646.0 776.0 L651.0 784.0 L655.0 796.0 L657.0 797.0 L661.0 809.0 L666.0 817.0 L666.0 820.0 L668.0 821.0 L668.0 824.0 L677.0 840.0 L684.0 848.0 L686.0 853.0 L704.0 871.0 L706.0 871.0 L717.0 880.0 L733.0 888.0 L747.0 892.0 L747.0 898.0 L598.0 898.0 L585.0 871.0 L585.0 868.0 L578.0 856.0 L574.0 844.0 L569.0 836.0 L569.0 833.0 L557.0 810.0 L553.0 798.0 L551.0 797.0 L543.0 776.0 L526.0 742.0 L522.0 730.0 L520.0 729.0 L512.0 708.0 L509.0 705.0 L509.0 702.0 L505.0 696.0 L499.0 680.0 L497.0 678.0 L481.0 677.0 L481.0 804.0 L484.0 819.0 L495.0 845.0 L504.0 856.0 L504.0 858.0 L523.0 876.0 L525.0 876.0 L535.0 884.0 L538.0 884.0 L539.0 886.0 L552.0 891.0 L552.0 898.0 L298.0 899.0 L298.0 890.0 L305.0 888.0 L326.0 876.0 L334.0 868.0 L336.0 868.0 L336.0 866.0 L338.0 866.0 L340.0 862.0 L342.0 862.0 L342.0 860.0 L347.0 856.0 L359.0 837.0 L368.0 809.0 L369.0 403.0 L317.0 403.0 L293.0 410.0 L275.0 420.0 L273.0 423.0 L264.0 428.0 L259.0 434.0 L257.0 434.0 L245.0 446.0 L245.0 448.0 L239.0 453.0 L239.0 455.0 L237.0 455.0 L237.0 457.0 L225.0 471.0 L225.0 473.0 L215.0 486.0 L214.0 490.0 L212.0 491.0 L211.0 495.0 L209.0 496.0 L208.0 500.0 L206.0 501.0 L201.0 513.0 L199.0 514.0 L193.0 526.0 L192.0 531.0 L183.0 533.0 Z'

const TK_INNER_ARCH_PATH =
  'M481.0 403.0 L482.0 652.0 L489.0 645.0 L489.0 643.0 L546.0 587.0 L546.0 585.0 L555.0 576.0 L562.0 563.0 L564.0 562.0 L568.0 550.0 L568.0 545.0 L565.0 538.0 L560.0 533.0 L551.0 529.0 L551.0 523.0 L654.0 523.0 L654.0 520.0 L651.0 517.0 L636.0 488.0 L632.0 484.0 L631.0 480.0 L615.0 460.0 L615.0 458.0 L594.0 435.0 L592.0 435.0 L587.0 429.0 L585.0 429.0 L575.0 420.0 L552.0 408.0 L532.0 403.0 Z'

const CROWN_TOP_PATH =
  'M421.0 69.0 L428.0 69.0 L432.0 72.0 L435.0 72.0 L439.0 75.0 L444.0 84.0 L444.0 96.0 L440.0 104.0 L436.0 107.0 L433.0 107.0 L431.0 110.0 L433.0 114.0 L433.0 120.0 L435.0 121.0 L435.0 126.0 L439.0 134.0 L439.0 140.0 L450.0 174.0 L450.0 179.0 L453.0 184.0 L453.0 191.0 L458.0 203.0 L458.0 208.0 L461.0 214.0 L462.0 222.0 L464.0 224.0 L464.0 231.0 L466.0 232.0 L466.0 238.0 L472.0 255.0 L474.0 254.0 L474.0 251.0 L482.0 240.0 L490.0 222.0 L493.0 220.0 L494.0 215.0 L496.0 214.0 L499.0 206.0 L503.0 202.0 L508.0 190.0 L510.0 189.0 L510.0 186.0 L514.0 182.0 L518.0 172.0 L521.0 169.0 L521.0 167.0 L517.0 163.0 L517.0 154.0 L518.0 151.0 L525.0 146.0 L532.0 146.0 L539.0 151.0 L540.0 162.0 L536.0 168.0 L528.0 170.0 L522.0 263.0 L531.0 258.0 L531.0 256.0 L536.0 254.0 L536.0 252.0 L549.0 244.0 L551.0 240.0 L556.0 238.0 L564.0 230.0 L574.0 224.0 L578.0 219.0 L587.0 214.0 L589.0 212.0 L588.0 200.0 L595.0 193.0 L604.0 193.0 L609.0 196.0 L612.0 201.0 L611.0 211.0 L603.0 217.0 L595.0 217.0 L594.0 219.0 L593.0 225.0 L584.0 243.0 L581.0 254.0 L578.0 257.0 L576.0 266.0 L573.0 270.0 L570.0 281.0 L567.0 284.0 L566.0 291.0 L564.0 292.0 L561.0 304.0 L553.0 320.0 L552.0 327.0 L550.0 328.0 L550.0 332.0 L546.0 338.0 L544.0 345.0 L514.0 341.0 L499.0 341.0 L498.0 339.0 L419.0 338.0 L383.0 339.0 L382.0 341.0 L356.0 342.0 L311.0 350.0 L304.0 330.0 L301.0 326.0 L300.0 320.0 L294.0 309.0 L289.0 292.0 L287.0 291.0 L286.0 284.0 L283.0 281.0 L280.0 269.0 L276.0 263.0 L269.0 243.0 L263.0 232.0 L261.0 223.0 L259.0 222.0 L258.0 217.0 L249.0 217.0 L242.0 210.0 L242.0 199.0 L244.0 198.0 L244.0 196.0 L249.0 193.0 L260.0 194.0 L265.0 200.0 L265.0 213.0 L273.0 217.0 L273.0 219.0 L275.0 219.0 L279.0 224.0 L284.0 226.0 L297.0 238.0 L299.0 238.0 L306.0 245.0 L312.0 248.0 L313.0 251.0 L316.0 251.0 L320.0 256.0 L322.0 256.0 L322.0 258.0 L331.0 263.0 L325.0 170.0 L319.0 169.0 L314.0 163.0 L314.0 153.0 L317.0 151.0 L317.0 149.0 L323.0 146.0 L329.0 146.0 L333.0 148.0 L338.0 155.0 L338.0 161.0 L332.0 169.0 L335.0 171.0 L335.0 174.0 L342.0 184.0 L343.0 189.0 L345.0 190.0 L347.0 196.0 L356.0 209.0 L356.0 212.0 L360.0 216.0 L360.0 219.0 L366.0 227.0 L368.0 234.0 L370.0 235.0 L377.0 249.0 L379.0 249.0 L381.0 237.0 L383.0 235.0 L384.0 227.0 L387.0 221.0 L387.0 215.0 L391.0 206.0 L391.0 202.0 L393.0 200.0 L396.0 183.0 L398.0 182.0 L398.0 176.0 L400.0 174.0 L401.0 166.0 L404.0 160.0 L405.0 151.0 L407.0 150.0 L409.0 136.0 L412.0 130.0 L415.0 115.0 L417.0 113.0 L417.0 109.0 L408.0 104.0 L405.0 98.0 L404.0 85.0 L406.0 79.0 L411.0 73.0 Z'

const CROWN_BAND_PATH =
  'M298.0 348.0 L307.0 348.0 L309.0 350.0 L312.0 361.0 L335.0 358.0 L345.0 355.0 L383.0 351.0 L404.0 351.0 L407.0 349.0 L474.0 349.0 L476.0 351.0 L512.0 352.0 L537.0 356.0 L543.0 356.0 L546.0 348.0 L555.0 348.0 L555.0 352.0 L552.0 356.0 L552.0 360.0 L546.0 372.0 L545.0 378.0 L543.0 379.0 L498.0 373.0 L403.0 372.0 L356.0 376.0 L312.0 384.0 L308.0 378.0 L308.0 374.0 L300.0 357.0 L300.0 353.0 L298.0 352.0 Z'

const TK_COMBINED_FILL = `${TK_OUTER_PATH} ${TK_INNER_ARCH_PATH}`

type Phase = 'outline' | 'fill' | 'fly' | 'done'

interface FlyTarget {
  x: number
  y: number
  scale: number
}

export function BrandPreloader({
  onIntroReady,
}: {
  onIntroReady: () => void
}) {
  const [phase, setPhase] = useState<Phase>('outline')
  const [percent, setPercent] = useState(0)
  const [flyTarget, setFlyTarget] = useState<FlyTarget>({ x: 0, y: -380, scale: 0.12 })

  useEffect(() => {
    // Respect prefers-reduced-motion gracefully
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done')
      onIntroReady()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Smooth live counter 0 -> 100 over 1.55s
    const start = performance.now()
    let rafId = 0
    const tick = (now: number) => {
      const elapsed = now - start
      const p = Math.min(100, Math.round((elapsed / 1580) * 100))
      setPercent(p)
      if (elapsed < 1620) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    const measureDockTarget = (): FlyTarget => {
      const anchor = document.getElementById('nav-logo-anchor')
      if (!anchor) {
        return { x: -210, y: -(window.innerHeight / 2 - 42), scale: 0.11 }
      }
      const rect = anchor.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      return {
        x: cx - window.innerWidth / 2,
        y: cy - window.innerHeight / 2,
        scale: Math.max(0.08, rect.height / 224),
      }
    }

    // Stage 1 (0ms -> 1050ms): Crisp white vector outline drawing
    // Stage 2 (1050ms -> 1740ms): Smooth liquid monochrome fill + specular sheen
    const tFill = window.setTimeout(() => {
      setPhase('fill')
    }, 1050)

    // Stage 3 (1740ms -> 2440ms): Fly straight to the exact TK Crown slot in top nav
    const tFly = window.setTimeout(() => {
      setFlyTarget(measureDockTarget())
      setPhase('fly')
      document.body.style.overflow = prevOverflow
    }, 1740)

    // Stage 4 (2240ms): Trigger sequential staggered Hero cascade right as logo docks
    const tReady = window.setTimeout(() => {
      onIntroReady()
    }, 2240)

    // Unmount preloader cleanly after glide completes
    const tDone = window.setTimeout(() => {
      setPhase('done')
    }, 2580)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(tFill)
      window.clearTimeout(tFly)
      window.clearTimeout(tReady)
      window.clearTimeout(tDone)
      document.body.style.overflow = prevOverflow
    }
  }, [onIntroReady])

  const handleSkip = () => {
    document.body.style.overflow = ''
    setPhase('done')
    onIntroReady()
  }

  if (phase === 'done') return null

  const isFilled = phase === 'fill' || phase === 'fly'
  const isFlying = phase === 'fly'

  return (
    <div
      aria-hidden={isFlying}
      className={`fixed inset-0 z-[200] flex items-center justify-center ${
        isFlying ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Pure Monochrome Curtain + Architectural Grid dissolving smoothly as logo flies to nav */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{
          opacity: isFlying ? 0 : 1,
          filter: isFlying ? 'blur(14px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.62, ease: EASE_MONO }}
        className="absolute inset-0 bg-[#070707]"
      >
        <div aria-hidden="true" className="bg-mono-grid absolute inset-0 opacity-60" />
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: isFilled ? 0.85 : 0.45,
            scale: isFilled ? 1.18 : 0.92,
          }}
          transition={{ duration: 0.7, ease: EASE_MONO }}
          className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.11] blur-[95px]"
        />
      </motion.div>

      {/* Center TK Crown Emblem: White Outline -> Liquid White Fill -> Fly straight into Nav slot */}
      <motion.div
        initial={{ x: 0, y: 0, scale: 0.94, opacity: 1 }}
        animate={
          isFlying
            ? {
                x: flyTarget.x,
                y: flyTarget.y,
                scale: flyTarget.scale,
                opacity: [1, 1, 0],
              }
            : isFilled
              ? {
                  x: 0,
                  y: 0,
                  scale: [1, 1.055, 1],
                  opacity: 1,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }
        }
        transition={
          isFlying
            ? {
                duration: 0.74,
                ease: EASE_MONO,
                opacity: { times: [0, 0.78, 1], duration: 0.74 },
              }
            : {
                duration: 0.58,
                ease: EASE_MONO,
              }
        }
        className="relative z-10 flex h-[224px] w-[210px] items-center justify-center will-change-transform"
      >
        <svg
          viewBox="0 0 957 1024"
          className="h-full w-full overflow-visible drop-shadow-[0_0_26px_rgba(255,255,255,0.28)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Liquid bottom-to-top fill reveal mask */}
            <clipPath id="tk-liquid-fill-clip">
              <motion.rect
                x="0"
                width="957"
                height="1024"
                initial={{ y: 1024 }}
                animate={{ y: isFilled ? 0 : 1024 }}
                transition={{ duration: 0.62, ease: EASE_MONO }}
              />
            </clipPath>

            {/* Diagonal liquid metallic sheen sweep */}
            <linearGradient id="tk-sheen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
              <stop offset="48%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#d4d4d8" stopOpacity="0.96" />
            </linearGradient>
          </defs>

          {/* STAGE 2: Liquid Pure-White Fill rising inside the exact TK Crown vector silhouette */}
          <g clipPath="url(#tk-liquid-fill-clip)">
            <path d={CROWN_TOP_PATH} fill="url(#tk-sheen-grad)" />
            <path d={CROWN_BAND_PATH} fill="url(#tk-sheen-grad)" />
            <path d={TK_COMBINED_FILL} fill="url(#tk-sheen-grad)" fillRule="evenodd" />
          </g>

          {/* STAGE 1: Crisp White Architectural Outline Tracing */}
          <motion.path
            d={CROWN_TOP_PATH}
            stroke="#FFFFFF"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: 1, opacity: isFilled ? 0.35 : 1 }}
            transition={{
              pathLength: { duration: 0.92, ease: EASE_MONO },
              opacity: { duration: 0.4 },
            }}
          />
          <motion.path
            d={CROWN_BAND_PATH}
            stroke="#FFFFFF"
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: 1, opacity: isFilled ? 0.35 : 1 }}
            transition={{
              pathLength: { duration: 0.62, delay: 0.22, ease: EASE_MONO },
              opacity: { duration: 0.4 },
            }}
          />
          <motion.path
            d={TK_OUTER_PATH}
            stroke="#FFFFFF"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: 1, opacity: isFilled ? 0.35 : 1 }}
            transition={{
              pathLength: { duration: 0.96, delay: 0.08, ease: EASE_MONO },
              opacity: { duration: 0.4 },
            }}
          />
          <motion.path
            d={TK_INNER_ARCH_PATH}
            stroke="#FFFFFF"
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: 1, opacity: isFilled ? 0.35 : 1 }}
            transition={{
              pathLength: { duration: 0.68, delay: 0.32, ease: EASE_MONO },
              opacity: { duration: 0.4 },
            }}
          />
        </svg>
      </motion.div>

      {/* Minimalist Monochrome Telemetry & Hairline Progress Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: isFlying ? 0 : 1,
          y: isFlying ? 16 : 0,
        }}
        transition={{ duration: 0.42, ease: EASE_MONO }}
        className="absolute bottom-14 left-1/2 z-10 flex w-60 -translate-x-1/2 flex-col items-center gap-3"
      >
        <div className="font-mono-code flex w-full items-center justify-between text-[10px] tracking-[0.24em] text-neutral-400 uppercase">
          <span>{isFilled ? 'DUY TK · READY' : 'DUY TK · LOADING'}</span>
          <span className="font-semibold text-white">{String(percent).padStart(2, '0')}%</span>
        </div>
        <div className="h-[1.5px] w-full overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isFilled ? 1 : 0.72 }}
            transition={{ duration: isFilled ? 0.55 : 1.0, ease: EASE_MONO }}
            className="h-full w-full origin-left bg-white shadow-[0_0_12px_rgba(255,255,255,0.85)]"
          />
        </div>
      </motion.div>

      {/* Subtle Skip Button */}
      {!isFlying && (
        <button
          type="button"
          onClick={handleSkip}
          className="font-mono-code apple-glass-pill absolute right-6 bottom-6 z-20 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-neutral-300 uppercase transition hover:border-white/40 hover:text-white"
        >
          SKIP
        </button>
      )}
    </div>
  )
}
