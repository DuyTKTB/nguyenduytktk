import React, { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import type { Lang, LightboxImage, VideoPreviewItem } from './data/profile'
import {
  AppleFloatingNav,
  FloatingPortraitDock,
  MonoCursor,
  MonoLightbox,
  MonoVideoModal,
  SystemDepthHud,
} from './components/MonochromeChrome'
import { HeroAndOrigin } from './components/HeroAndOrigin'
import { DualPersonaAndWorks } from './components/DualPersonaAndWorks'
import { PhilosophyManifestoFooter } from './components/PhilosophyManifestoFooter'
import { BrandPreloader } from './components/BrandPreloader'
import {
  DynamicIslandToast,
  SpotlightCommandPalette,
  type IslandToastMessage,
} from './components/AppleExperience'
import { MediaKitModal } from './components/MediaKitModal'
import { playChime, setSoundEnabled } from './utils/sound'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [introReady, setIntroReady] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [spotlightOpen, setSpotlightOpen] = useState(false)
  const [mediaKitOpen, setMediaKitOpen] = useState(false)
  const [toast, setToast] = useState<IslandToastMessage | null>(null)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)
  const [activeVideo, setActiveVideo] = useState<VideoPreviewItem | null>(null)
  const [videoPlaylist, setVideoPlaylist] = useState<VideoPreviewItem[]>([])
  const lenisRef = useRef<Lenis | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const handleOpenVideo = useCallback((video: VideoPreviewItem, playlist?: VideoPreviewItem[]) => {
    setActiveVideo(video)
    setVideoPlaylist(playlist && playlist.length > 0 ? playlist : [video])
  }, [])

  const handleIntroReady = useCallback(() => setIntroReady(true), [])

  const showToast = useCallback((text: string, sub?: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    setToast({ id: Date.now(), text, sub })
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400)
  }, [])

  const handleChangeLang = useCallback(
    (next: Lang) => {
      setLang(next)
      showToast(
        next === 'vi' ? 'Đã chuyển sang Tiếng Việt' : 'Switched to English',
        next.toUpperCase(),
      )
    },
    [showToast],
  )

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      setSoundEnabled(next)
      showToast(
        next
          ? lang === 'vi'
            ? 'Âm thanh tương tác: BẬT'
            : 'Tactile Micro-Sound: ON'
          : lang === 'vi'
            ? 'Âm thanh tương tác: TẮT'
            : 'Tactile Micro-Sound: OFF',
      )
      return next
    })
  }, [lang, showToast])

  const handleCopyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value)
      } catch {
        const ta = document.createElement('textarea')
        ta.value = value
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      playChime()
      showToast(label, value.length > 26 ? `${value.slice(0, 24)}…` : value)
    },
    [showToast],
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Global Cmd+K / Ctrl+K Spotlight Command Palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSpotlightOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((selector: string) => {
    const target = document.querySelector(selector) as HTMLElement | null
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -96, duration: 1.2 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070707] text-white">
        <BrandPreloader onIntroReady={handleIntroReady} />
        <MonoCursor />
        <AppleFloatingNav
          onScrollTo={scrollTo}
          lang={lang}
          onChangeLang={handleChangeLang}
          introReady={introReady}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onOpenSpotlight={() => setSpotlightOpen(true)}
        />
        <DynamicIslandToast toast={toast} />
        <FloatingPortraitDock lang={lang} onScrollTo={scrollTo} introReady={introReady} />
        <SystemDepthHud />

        <main>
          <HeroAndOrigin
            onScrollTo={scrollTo}
            onOpenLightbox={setLightboxImage}
            lang={lang}
            introReady={introReady}
          />
          <DualPersonaAndWorks
            onOpenLightbox={setLightboxImage}
            onOpenVideo={handleOpenVideo}
            lang={lang}
          />
          <PhilosophyManifestoFooter
            lang={lang}
            onCopyText={handleCopyText}
            onOpenMediaKit={() => setMediaKitOpen(true)}
          />
        </main>

        <SpotlightCommandPalette
          open={spotlightOpen}
          onClose={() => setSpotlightOpen(false)}
          lang={lang}
          soundOn={soundOn}
          onScrollTo={scrollTo}
          onChangeLang={handleChangeLang}
          onToggleSound={handleToggleSound}
          onCopyText={handleCopyText}
          onOpenMediaKit={() => setMediaKitOpen(true)}
        />
        <MediaKitModal
          open={mediaKitOpen}
          lang={lang}
          onClose={() => setMediaKitOpen(false)}
          onCopyText={handleCopyText}
        />
        <MonoLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
        <MonoVideoModal
          video={activeVideo}
          playlist={videoPlaylist}
          onSelectVideo={setActiveVideo}
          lang={lang}
          onClose={() => setActiveVideo(null)}
        />
      </div>
    </MotionConfig>
  )
}
