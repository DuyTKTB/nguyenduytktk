import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, Command, ExternalLink, Play, Volume2, VolumeX, X } from 'lucide-react'
import {
  PROFILE,
  UI_COPY,
  t,
  type Lang,
  type LightboxImage,
  type VideoPreviewItem,
} from '../data/profile'
import { playClick, playTick } from '../utils/sound'
import { PortraitParticle3D } from './PortraitParticle3D'

export const EASE_MONO = [0.22, 1, 0.36, 1] as const

export function CliPrompt({ command }: { command: string }) {
  return (
    <div className="font-mono-code inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs tracking-[0.14em] text-neutral-300 backdrop-blur-md">
      <span className="mr-2 text-neutral-500">$</span>
      <span>{command}</span>
      <span aria-hidden="true" className="cli-cursor" />
    </div>
  )
}

export function BlurReveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.62, delay, ease: EASE_MONO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ScrollDepthStage({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 32%'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1])
  const y = useTransform(scrollYProgress, [0, 1], [20, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.55, 0.95, 1])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y, opacity, transformOrigin: 'center top' }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

export function AppleFloatingNav({
  onScrollTo,
  lang,
  onChangeLang,
  introReady = true,
  soundOn = false,
  onToggleSound,
  onOpenSpotlight,
}: {
  onScrollTo: (selector: string) => void
  lang: Lang
  onChangeLang: (next: Lang) => void
  introReady?: boolean
  soundOn?: boolean
  onToggleSound?: () => void
  onOpenSpotlight?: () => void
}) {
  const navLinks = [
    { id: '#hero', label: t(UI_COPY.nav.home, lang) },
    { id: '#origin', label: t(UI_COPY.nav.origin, lang) },
    { id: '#works', label: t(UI_COPY.nav.works, lang) },
    { id: '#press', label: t(UI_COPY.nav.press, lang) },
    { id: '#awards', label: t(UI_COPY.nav.awards, lang) },
    { id: '#contact', label: t(UI_COPY.nav.contact, lang) },
  ]

  const [active, setActive] = useState('#hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const ids = ['#hero', '#origin', '#works', '#press', '#awards', '#contact']
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled((prev) => (prev === (y > 60) ? prev : y > 60))
      const mark = y + window.innerHeight * 0.36
      let current = '#hero'
      for (const id of ids) {
        const el = document.querySelector(id) as HTMLElement | null
        if (el && el.offsetTop <= mark) {
          current = id
        }
      }
      setActive((prev) => (prev === current ? prev : current))
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[85] flex justify-center px-3 sm:px-4">
      <motion.nav
        initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
        animate={
          introReady
            ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }
        }
        transition={{ duration: 0.62, ease: EASE_MONO }}
        aria-label="Primary navigation"
        className={`apple-glass-pill pointer-events-auto flex items-center gap-1.5 rounded-full px-2.5 py-2 transition-all duration-300 sm:gap-2 sm:px-3.5 ${
          scrolled ? 'shadow-[0_20px_50px_rgba(0,0,0,0.68)]' : ''
        }`}
      >
        {/* TK Crown PNG */}
        <button
          type="button"
          onClick={() => onScrollTo('#hero')}
          aria-label="Back to top"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition hover:scale-105 hover:bg-white/20"
        >
          <img
            id="nav-logo-anchor"
            src={PROFILE.logos.crownWhite}
            alt="TK Crown"
            className="h-6 w-6 object-contain"
          />
        </button>

        <div className="mx-0.5 hidden h-4 w-px bg-white/15 sm:block" />

        {/* Frosted Pill Links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {navLinks.map((item) => {
            const isActive = active === item.id
            const hideSmall = item.id === '#press' || item.id === '#awards'
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScrollTo(item.id)}
                className={`relative shrink-0 rounded-full px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 ${
                  isActive ? 'text-black' : 'text-neutral-300 hover:text-white'
                } ${hideSmall ? 'hidden md:inline-flex' : 'inline-flex'}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="appleGlassPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_14px_rgba(255,255,255,0.45)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="mx-0.5 h-4 w-px bg-white/15" />

        {/* EN / VI Bilingual Apple Pill Switcher */}
        <div
          role="group"
          aria-label="Language switcher"
          className="font-mono-code flex shrink-0 items-center rounded-full border border-white/15 bg-white/[0.06] p-0.5 text-[10.5px] font-bold tracking-wider"
        >
          {(['en', 'vi'] as const).map((code) => {
            const selected = lang === code
            return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    playClick()
                    onChangeLang(code)
                  }}
                  className={`relative rounded-full px-2.5 py-1 uppercase transition-colors ${
                    selected ? 'text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="langPill"
                      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              )
            })}
          </div>

          {/* Spotlight ⌘K + Micro-Sound Controls */}
          <div className="mx-0.5 hidden h-4 w-px bg-white/15 sm:block" />

          {onOpenSpotlight && (
            <button
              type="button"
              onClick={() => {
                playClick()
                onOpenSpotlight()
              }}
              aria-label="Open Spotlight Command Palette (Ctrl+K)"
              title="Spotlight (Ctrl+K / ⌘K)"
              className="font-mono-code hidden h-8 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 text-[10px] font-semibold tracking-wider text-neutral-300 transition hover:border-white/40 hover:bg-white hover:text-black sm:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>
          )}

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute interface sounds' : 'Enable interface sounds'}
              title={
                soundOn
                  ? lang === 'vi'
                    ? 'Âm thanh: BẬT'
                    : 'Sound: ON'
                  : lang === 'vi'
                    ? 'Âm thanh: TẮT'
                    : 'Sound: OFF'
              }
              className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border transition sm:inline-flex ${
                soundOn
                  ? 'border-white/40 bg-white text-black'
                  : 'border-white/15 bg-white/[0.06] text-neutral-400 hover:border-white/35 hover:text-white'
              }`}
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          )}
        </motion.nav>
    </div>
  )
}

export function FloatingPortraitDock({
  lang,
  onScrollTo,
  introReady = true,
}: {
  lang: Lang
  onScrollTo: (selector: string) => void
  introReady?: boolean
}) {
  const { scrollY } = useScroll()
  // Smooth continuous progress from Giant Hero Portrait (0px) -> Pure transparent PNG docked bottom-right (520px)
  const rawProgress = useTransform(scrollY, [0, 520], [0, 1])
  const progress = useSpring(rawProgress, { stiffness: 165, damping: 28, mass: 0.55 })

  const scale = useTransform(progress, [0, 1], [1, 0.18])
  const x = useTransform(progress, [0, 1], ['-7vw', '0vw'])
  const y = useTransform(progress, [0, 1], ['48px', '0px'])

  const [isDocked, setIsDocked] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onScroll = () => setIsDocked(window.scrollY > 340)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!isDesktop) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[76] hidden md:block">
      {/* Continuous GPU-accelerated 3D Monochrome Point-Cloud Portrait: monumental in Hero, gliding to clean mini 3D badge at bottom-right */}
      <motion.div
        style={{
          scale,
          x,
          y,
          transformOrigin: 'bottom right',
        }}
        className="pointer-events-none fixed right-4 bottom-14 h-[84vh] w-[84vh] max-h-[820px] min-h-[540px] max-w-[820px] min-w-[540px] will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={
            introReady
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 36, scale: 0.96 }
          }
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_MONO }}
          className="h-full w-full"
        >
          <PortraitParticle3D
            src="/images/portrait/duy-cutout-hero.png"
            introReady={introReady}
            docked={isDocked}
            density="hero"
            ariaLabel="Nguyen The Duy — Duy TK Interactive 3D Particle Portrait"
          />
        </motion.div>
      </motion.div>

      {/* Transparent click target + subtle hover label over the docked mini PNG */}
      {isDocked && (
        <button
          type="button"
          onClick={() => onScrollTo('#contact')}
          aria-label={lang === 'vi' ? 'Liên hệ Duy TK' : 'Contact Duy TK'}
          className="group pointer-events-auto fixed right-4 bottom-14 z-[77] h-[142px] w-[142px] cursor-pointer bg-transparent"
        >
          <span className="apple-glass-pill font-mono-code pointer-events-none absolute top-1/2 right-[140px] -translate-y-1/2 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.18em] whitespace-nowrap text-white uppercase opacity-0 transition-all duration-300 group-hover:opacity-100">
            {lang === 'vi' ? 'DUY TK · LIÊN HỆ ↗' : 'DUY TK · CONTACT ↗'}
          </span>
        </button>
      )}
    </div>
  )
}

const CURSOR_LABELS: Record<string, string> = {
  play: 'PLAY ▸',
  zoom: 'ZOOM ⤢',
  drag: 'DRAG ↔',
  view: 'VIEW ↗',
  copy: 'COPY ⌘',
}

export function MonoCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 36 })
  const sy = useSpring(y, { stiffness: 520, damping: 36 })
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<string | null>(null)
  const lastModeRef = useRef<string | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      // Update specular glare position on hovered Apple Glass card
      const glassCard = target?.closest('.apple-glass-hover') as HTMLElement | null
      if (glassCard) {
        const rect = glassCard.getBoundingClientRect()
        glassCard.style.setProperty('--gx', `${e.clientX - rect.left}px`)
        glassCard.style.setProperty('--gy', `${e.clientY - rect.top}px`)
      }

      // Detect contextual magnetic cursor mode
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null
      const nextMode = cursorEl?.getAttribute('data-cursor') || null
      if (nextMode !== lastModeRef.current) {
        lastModeRef.current = nextMode
        setMode(nextMode)
        if (nextMode) playTick()
      }
    }
    const onLeave = () => {
      setVisible(false)
      lastModeRef.current = null
      setMode(null)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [x, y, visible])

  const label = mode ? CURSOR_LABELS[mode] || mode.toUpperCase() : null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed top-0 left-0 z-[135] hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <motion.div
        animate={
          label
            ? { width: 88, height: 34, borderRadius: 999 }
            : { width: 22, height: 22, borderRadius: 999 }
        }
        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
        className={`flex items-center justify-center overflow-hidden ${
          label
            ? 'border border-white/40 bg-white text-black shadow-[0_12px_34px_rgba(0,0,0,0.65)]'
            : 'border border-white/55 bg-white/10 backdrop-blur-[1px] mix-blend-difference'
        }`}
      >
        {label && (
          <span className="font-mono-code text-[10px] font-bold tracking-[0.18em] whitespace-nowrap uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}

export function SystemDepthHud() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const next = Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)))
      setPct((prev) => (prev === next ? prev : next))
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 z-[95] h-screen w-[2px] bg-white/10"
      >
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]"
        />
      </div>

      <div
        className={`font-mono-code apple-glass-pill pointer-events-none fixed right-5 bottom-5 z-[95] hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-neutral-200 uppercase transition-opacity duration-300 sm:flex ${
          pct < 3 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="opacity-65">DEPTH</span>
        <span className="opacity-40">·</span>
        <span className="w-8 text-right font-semibold text-white">
          {String(pct).padStart(2, '0')}%
        </span>
      </div>
    </>
  )
}

export function MonoLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!image) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-2xl sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 10, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: EASE_MONO }}
            onClick={(e) => e.stopPropagation()}
            className="apple-glass relative flex max-h-[90vh] max-w-5xl flex-col overflow-hidden rounded-[2rem]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="apple-glass-pill absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:rotate-90 hover:bg-white hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center justify-center bg-black/65 p-4 sm:p-6">
              <img
                src={image.src}
                alt={image.title}
                className="max-h-[70vh] w-auto rounded-2xl object-contain"
              />
            </div>

            <div className="border-t border-white/10 px-6 py-4">
              <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                {image.title}
              </h3>
              {image.caption && (
                <p className="mt-1 text-sm font-light text-neutral-300">{image.caption}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function MonoVideoModal({
  video,
  playlist = [],
  onSelectVideo,
  lang,
  onClose,
}: {
  video: VideoPreviewItem | null
  playlist?: VideoPreviewItem[]
  onSelectVideo?: (next: VideoPreviewItem) => void
  lang: Lang
  onClose: () => void
}) {
  const currentIdx = video ? playlist.findIndex((v) => v.id === video.id) : -1
  const hasPlaylist = playlist.length > 1 && currentIdx >= 0 && !!onSelectVideo

  const goPrev = () => {
    if (!hasPlaylist || !onSelectVideo) return
    playClick()
    onSelectVideo(playlist[(currentIdx - 1 + playlist.length) % playlist.length])
  }

  const goNext = () => {
    if (!hasPlaylist || !onSelectVideo) return
    playClick()
    onSelectVideo(playlist[(currentIdx + 1) % playlist.length])
  }

  useEffect(() => {
    if (!video) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPlaylist && onSelectVideo) {
        onSelectVideo(playlist[(currentIdx - 1 + playlist.length) % playlist.length])
      }
      if (e.key === 'ArrowRight' && hasPlaylist && onSelectVideo) {
        onSelectVideo(playlist[(currentIdx + 1) % playlist.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [video, onClose, hasPlaylist, onSelectVideo, playlist, currentIdx])

  const isVerticalDrive = video?.embedType === 'drive' && video?.aspect === 'vertical'

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/88 p-4 backdrop-blur-2xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={t(video.title, lang)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 10, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: EASE_MONO }}
            onClick={(e) => e.stopPropagation()}
            className="apple-glass relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] text-white"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20 ${
                    video.avatarOnLight ? 'bg-white p-1' : 'bg-black'
                  }`}
                >
                  <img
                    src={video.avatar}
                    alt={video.brand}
                    className={`h-full w-full ${video.avatarOnLight ? 'object-contain' : 'object-cover'}`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{video.brand}</p>
                  <p className="font-mono-code truncate text-[11px] tracking-wider text-neutral-400">
                    {video.handle} · {video.meta}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-code inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] tracking-widest text-white uppercase transition hover:bg-white hover:text-black"
                >
                  <span>
                    {video.embedType === 'youtube'
                      ? lang === 'vi'
                        ? 'MỞ YOUTUBE'
                        : 'OPEN YOUTUBE'
                      : video.embedType === 'drive'
                        ? lang === 'vi'
                          ? 'MỞ DRIVE'
                          : 'OPEN DRIVE'
                        : lang === 'vi'
                          ? 'MỞ TIKTOK'
                          : 'OPEN TIKTOK'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center bg-black/75 p-4 sm:p-6">
              {video.embedType === 'youtube' && video.embedId ? (
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
                  <iframe
                    key={video.id}
                    src={`https://www.youtube.com/embed/${video.embedId}?autoplay=1&rel=0`}
                    title={t(video.title, lang)}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : video.embedType === 'drive' && video.embedId ? (
                <div
                  className={
                    isVerticalDrive
                      ? 'h-[58vh] max-h-[540px] w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/15 bg-black'
                      : 'aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black'
                  }
                >
                  <iframe
                    key={video.id}
                    src={`https://drive.google.com/file/d/${video.embedId}/preview`}
                    title={t(video.title, lang)}
                    className="h-full w-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : video.embedType === 'tiktok' && video.embedId ? (
                <div className="h-[520px] w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/15 bg-black">
                  <iframe
                    key={video.id}
                    src={`https://www.tiktok.com/embed/v2/${video.embedId}`}
                    title={t(video.title, lang)}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block w-full overflow-hidden rounded-2xl border border-white/15"
                >
                  <img
                    src={video.thumbnail}
                    alt={t(video.title, lang)}
                    className="max-h-[420px] w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Play className="h-12 w-12 fill-white text-white" />
                  </span>
                </a>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{t(video.title, lang)}</p>
                <p className="mt-1 line-clamp-2 text-xs font-light leading-relaxed text-neutral-300">
                  {t(video.description, lang)}
                </p>
              </div>

              {hasPlaylist && (
                <div className="font-mono-code flex shrink-0 items-center gap-2 text-[11px] tracking-widest uppercase">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 text-neutral-200 transition hover:bg-white hover:text-black"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>{lang === 'vi' ? 'TRƯỚC' : 'PREV'}</span>
                  </button>
                  <span className="px-1.5 text-neutral-400">
                    {String(currentIdx + 1).padStart(2, '0')} / {String(playlist.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 text-neutral-200 transition hover:bg-white hover:text-black"
                  >
                    <span>{lang === 'vi' ? 'TIẾP' : 'NEXT'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
