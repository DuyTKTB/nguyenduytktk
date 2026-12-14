import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Eye,
  Film,
  FolderOpen,
  Layers,
  Newspaper,
  Play,
  Terminal,
  X,
} from 'lucide-react'
import {
  AWARDS_LIST,
  BRAND_REEL_VIDEOS,
  BRAND_ROSTER,
  CAPABILITIES,
  DRIVE_CLIENT_FOLDERS,
  ELECAI_DEEP_SPECS,
  ELECAI_SCREENS,
  ELECAI_VIDEOS,
  FIELD_GALLERY_PHOTOS,
  PRESS_ARTICLES,
  PROFILE,
  UI_COPY,
  VIDEO_VAULT_CATEGORIES,
  t,
  type Lang,
  type LightboxImage,
  type VideoCategory,
  type VideoPreviewItem,
} from '../data/profile'
import { BlurReveal, CliPrompt, EASE_MONO, ScrollDepthStage } from './MonochromeChrome'
import { playClick } from '../utils/sound'

export function DualPersonaAndWorks({
  onOpenLightbox,
  onOpenVideo,
  lang,
}: {
  onOpenLightbox: (img: LightboxImage) => void
  onOpenVideo: (video: VideoPreviewItem, playlist?: VideoPreviewItem[]) => void
  lang: Lang
}) {
  const [personaModal, setPersonaModal] = useState<'architect' | 'editor' | null>(null)
  const [elecIdx, setElecIdx] = useState(0)
  const [awardModes, setAwardModes] = useState<Record<string, 'cert' | 'photo'>>({})
  const [vaultCategory, setVaultCategory] = useState<VideoCategory>('all')
  const [showAllVault, setShowAllVault] = useState(false)
  const [showDriveIndex, setShowDriveIndex] = useState(false)

  const filteredVaultVideos =
    vaultCategory === 'all'
      ? BRAND_REEL_VIDEOS
      : BRAND_REEL_VIDEOS.filter((v) => v.category === vaultCategory)

  const visibleVaultVideos =
    vaultCategory === 'all' && !showAllVault
      ? filteredVaultVideos.slice(0, 8)
      : filteredVaultVideos

  // Horizontal mouse-wheel-synced field gallery
  const galleryRef = useRef<HTMLElement>(null)
  const { scrollYProgress: galleryScroll } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  })
  const galleryX = useTransform(galleryScroll, [0, 1], ['4%', '-34%'])

  useEffect(() => {
    if (!personaModal) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPersonaModal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [personaModal])

  const currentScreen = ELECAI_SCREENS[elecIdx]

  return (
    <>
      {/* SECTION 5: WHO ARE YOU LOOKING FOR? */}
      <section
        id="personas"
        className="relative border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-14 md:py-40"
      >
        <div
          aria-hidden="true"
          className="mono-spotlight pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <BlurReveal className="mb-16 text-center">
            <p className="font-mono-code text-xs tracking-[0.28em] text-neutral-500 uppercase">
              {t(UI_COPY.personas.eyebrow, lang)}
            </p>
            <h2 className="font-architect mt-3 text-4xl font-extrabold tracking-tighter text-white uppercase sm:text-6xl">
              {t(UI_COPY.personas.heading, lang)}
            </h2>
          </BlurReveal>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Persona */}
            <BlurReveal>
              <motion.button
                type="button"
                data-cursor="view"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: EASE_MONO }}
                onClick={() => setPersonaModal('architect')}
                className="apple-glass apple-glass-hover bg-scanlines group relative flex min-h-[520px] w-full flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-left sm:p-12"
              >
                <div className="relative z-10">
                  <div className="font-mono-code flex items-center justify-between text-xs tracking-[0.2em] text-neutral-400 uppercase">
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px]">
                      [ 380K+ PRODUCT USERS ]
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-white">
                      {t(UI_COPY.personas.openDossier, lang)}{' '}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-mono-code mt-8 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                    {lang === 'vi' ? 'KỸ SƯ AI & WEB' : 'THE AI ARCHITECT'}
                  </h3>
                  <p className="mt-4 max-w-lg text-base font-light leading-relaxed text-neutral-300">
                    {lang === 'vi'
                      ? 'Nhà sáng lập PhotobothNe™ (350.000+ user) & ELEC Science AI (30.000+ user & 1.000+ giáo viên). Bộ giải khoa học BigInt, phòng thí nghiệm 3D Three.js và giám sát thi MediaPipe.'
                      : 'Founder of PhotobothNe™ (350,000+ users) & ELEC Science AI (30,000+ users & 1,000+ teachers). Deterministic BigInt solvers, Three.js 3D labs, and MediaPipe proctoring.'}
                  </p>

                  <ul className="font-mono-code mt-7 space-y-2.5 text-xs tracking-wide text-neutral-300 sm:text-sm">
                    <li>&gt; PhotobothNe™ — 350,000+ Browser Users</li>
                    <li>&gt; ELEC Science AI — 30,000+ Users &amp; 1,000+ Teachers</li>
                    <li>&gt; Hybrid Neuro-Symbolic LLM + MediaPipe (600ms) + 0.4s OMR</li>
                    <li>&gt; Wikipedia · Zenodo CERN DOI · Viblo · Bitcoin OTS</li>
                  </ul>
                </div>

                <div className="font-mono-code relative z-10 mt-10 rounded-2xl border border-white/12 bg-black/60 p-4 text-[11px] leading-relaxed text-neutral-400 backdrop-blur-xl">
                  <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-neutral-500">
                    <span>elec_engine — zsh</span>
                    <span className="text-neutral-300">STATUS: LIVE SCALE</span>
                  </div>
                  <p className="text-neutral-200">$ stats --products photobothne,elec-ai</p>
                  <p>[OK] PhotobothNe™: 350,000+ active web users</p>
                  <p>[OK] ELEC Science AI: 30,000+ users · 1,000+ teachers</p>
                  <p className="text-white">[OK] 2nd KHKT 2026 · 3rd Startup · 1st VEXcode</p>
                </div>
              </motion.button>
            </BlurReveal>

            {/* Right Persona */}
            <BlurReveal delay={0.1}>
              <motion.button
                type="button"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: EASE_MONO }}
                onClick={() => setPersonaModal('editor')}
                className="apple-glass apple-glass-hover group relative flex min-h-[520px] w-full flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-left sm:p-12"
              >
                <div className="relative z-10">
                  <div className="font-mono-code flex items-center justify-between text-xs tracking-[0.2em] text-neutral-400 uppercase">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[10px] text-white">
                      122+ CHANNELS · 1,000+ VIDEOS
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-white">
                      {t(UI_COPY.personas.openStudio, lang)}{' '}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    {lang === 'vi' ? 'Biên Tập Video Brand' : 'The Brand Editor'}
                  </h3>
                  <p className="mt-4 max-w-lg text-base font-light leading-relaxed text-neutral-300">
                    {lang === 'vi'
                      ? 'Đã hợp tác cùng hơn 122 kênh TikTok và hoàn thiện trên 1.000 video ngắn & thương hiệu — tối ưu nhịp cắt giữ chân, motion & hậu kỳ cùng cộng đồng 35K+.'
                      : 'Collaborated with 122+ TikTok channels and edited 1,000+ short-form & brand videos — retention pacing, motion subtitles, and grading backed by 35K+ followers.'}
                  </p>

                  <div className="mt-7 space-y-3 border-l border-white/20 pl-5 text-sm text-neutral-300 sm:text-base">
                    <p>
                      <strong className="font-semibold text-white">Viettel Cyber Security &amp; FPT</strong> —{' '}
                      {lang === 'vi' ? '#CyberInsiderPodcast 120.2K view & phim ngắn điện ảnh' : '#CyberInsiderPodcast 120.2K views & narrative film'}
                    </p>
                    <p>
                      <strong className="font-semibold text-white">Vinmec Healthcare &amp; Goldsun Media</strong> —{' '}
                      {lang === 'vi' ? 'Video thương hiệu y tế & thương mại chuẩn chỉnh' : 'High-trust healthcare & commercial brand reels'}
                    </p>
                    <p>
                      <strong className="font-semibold text-white">ClassUp, BUV &amp; Đồng Phục Hải Anh</strong> —{' '}
                      {lang === 'vi' ? 'Concept EdTech sáng tạo, campus quốc tế & Reels Gen Z' : 'EdTech concepts, international campus & Gen-Z Reels'}
                    </p>
                  </div>
                </div>

                <div className="mt-10 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
                  <div className="font-mono-code mb-3 flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                    <span>{lang === 'vi' ? 'QUY MÔ SẢN XUẤT THỰC CHIẾN' : 'PRODUCTION SCALE'}</span>
                    <span className="text-white">122+ CHANNELS · 1,000+ VIDEOS</span>
                  </div>
                  <div className="flex h-16 items-end gap-2">
                    {[24, 38, 46, 60, 72, 86, 100].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className={`flex-1 rounded-t-lg transition-all duration-300 ${
                          i === 6
                            ? 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.45)]'
                            : 'bg-white/15 group-hover:bg-white/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.button>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: SYSTEM CAPABILITIES */}
      <section className="relative border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
          <BlurReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="font-mono-code flex items-center gap-2.5 text-xs tracking-[0.24em] text-neutral-400 uppercase">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span>{t(UI_COPY.capabilities.eyebrow, lang)}</span>
              </div>
              <h2 className="font-architect mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                {t(UI_COPY.capabilities.headingA, lang)}{' '}
                <span className="text-neutral-500">{t(UI_COPY.capabilities.headingB, lang)}</span>
              </h2>
            </div>

            <div className="font-mono-code apple-glass-pill rounded-full px-5 py-2.5 text-xs tracking-[0.2em] text-neutral-300 uppercase">
              [ REACT · TS · THREE.JS · MEDIAPIPE · PR · AE ]
            </div>
          </BlurReveal>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap, idx) => (
              <BlurReveal key={cap.index} delay={idx * 0.06}>
                <div className="apple-glass apple-glass-hover group flex h-full min-h-[330px] flex-col justify-between rounded-3xl p-8 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                        {cap.index}
                      </span>
                      {idx === 0 ? (
                        <Cpu className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-white" />
                      ) : idx === 1 ? (
                        <Film className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-white" />
                      ) : idx === 2 ? (
                        <Terminal className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-white" />
                      ) : (
                        <Layers className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-white" />
                      )}
                    </div>

                    <h3 className="mt-9 text-2xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                      {t(cap.title, lang)}
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed font-light text-neutral-300 sm:text-base">
                      {t(cap.desc, lang)}
                    </p>
                  </div>

                  <div className="font-mono-code mt-9 border-t border-white/10 pt-4 text-xs tracking-[0.2em] text-neutral-400 uppercase transition-colors group-hover:text-white">
                    {cap.metric}
                  </div>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SELECTED WORKS / PORTFOLIOS (Tasteful CLI Prompt #2) */}
      <section id="works" className="relative bg-[#070707] px-6 py-32 sm:px-10 md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
          <BlurReveal className="mb-24">
            <CliPrompt command="ls -la ./selected-works" />
            <h2 className="font-architect mt-4 text-5xl font-extrabold tracking-tighter text-white uppercase sm:text-8xl">
              {t(UI_COPY.works.heading, lang)}
            </h2>
          </BlurReveal>

          <div className="flex flex-col gap-28 md:gap-36">
            {/* WORK 01: ELEC SCIENCE AI */}
            <article className="border-b border-white/10 pb-24">
              <BlurReveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-code apple-glass-pill rounded-full px-3.5 py-1 text-xs text-white">
                    01
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                  <span className="font-mono-code text-xs tracking-[0.22em] text-neutral-400 uppercase">
                    {lang === 'vi'
                      ? 'NỀN TẢNG EDTECH · 30.000+ USER · 1.000+ GIÁO VIÊN'
                      : 'EDTECH PLATFORM · 30,000+ USERS · 1,000+ TEACHERS'}
                  </span>
                </div>

                <h3 className="font-architect mt-6 text-4xl leading-none font-extrabold tracking-tighter text-white uppercase sm:text-7xl">
                  ELEC SCIENCE AI
                </h3>

                <p className="mt-6 max-w-4xl text-lg leading-relaxed font-light text-neutral-300 sm:text-xl">
                  {lang === 'vi'
                    ? 'Nền tảng học tập & khảo thí Khoa học Tự nhiên (Vật lý, Hóa học, Sinh học lớp 10–12) chuẩn GDPT 2018 — đã đạt hơn 30.000 người dùng và hơn 1.000 giáo viên đang sử dụng. Kết hợp gia sư AI đa phương thức, bộ giải toán học BigInt, phòng lab 3D Three.js, giám sát thi MediaPipe và chấm phiếu A4 OMR 0,4 giây.'
                    : 'Full-stack STEM learning & exam platform for Vietnamese high school Physics, Chemistry, and Biology — trusted by 30,000+ users and 1,000+ active teachers. Combines multimodal AI tutoring with deterministic BigInt equation solvers, 3D Three.js labs, MediaPipe proctoring, and 0.4s A4 OMR grading.'}
                </p>

                {/* Live Monochrome Traction Pills for ELEC AI */}
                <div className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
                  {[
                    { val: '30,000+', lbl: lang === 'vi' ? 'Người dùng Web' : 'Active Users' },
                    { val: '1,000+', lbl: lang === 'vi' ? 'Giáo viên sử dụng' : 'Teachers Adopted' },
                    { val: '0.4s', lbl: lang === 'vi' ? 'Chấm phiếu A4 OMR' : 'A4 OMR Grading' },
                  ].map((stat) => (
                    <div
                      key={stat.val}
                      className="apple-glass rounded-2xl px-4 py-3"
                    >
                      <p className="font-architect text-2xl font-extrabold text-white sm:text-3xl">
                        {stat.val}
                      </p>
                      <p className="font-mono-code mt-0.5 text-[10px] tracking-wider text-neutral-400 uppercase">
                        {stat.lbl}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.links.elecai}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-code inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-black uppercase shadow-[0_8px_28px_rgba(255,255,255,0.22)] transition hover:scale-[1.02] hover:bg-neutral-200"
                  >
                    <span>{lang === 'vi' ? 'MỞ NỀN TẢNG ELECAI.ID.VN' : 'LAUNCH PLATFORM'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {[
                    { label: 'WIKIPEDIA', href: PROFILE.links.wikipedia },
                    { label: 'ZENODO DOI', href: PROFILE.links.zenodo },
                    { label: 'VIBLO', href: PROFILE.links.viblo },
                    { label: 'GITHUB', href: PROFILE.links.github },
                  ].map((ext) => (
                    <a
                      key={ext.label}
                      href={ext.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-xs tracking-[0.18em] text-neutral-200 uppercase transition hover:bg-white hover:text-black"
                    >
                      <span>{ext.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </BlurReveal>

              {/* 3D Scroll-Depth Interactive Apple Liquid Glass Screen Switcher */}
              <ScrollDepthStage className="mt-12">
                <div className="apple-glass overflow-hidden rounded-[2rem]">
                  <div className="flex flex-wrap gap-2 border-b border-white/10 p-4">
                    {ELECAI_SCREENS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setElecIdx(idx)}
                        className={`font-mono-code rounded-full px-4 py-2 text-xs tracking-[0.14em] uppercase transition ${
                          idx === elecIdx
                            ? 'bg-white font-bold text-black shadow-[0_4px_16px_rgba(255,255,255,0.3)]'
                            : 'bg-white/[0.04] text-neutral-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {t(s.tab, lang)}
                      </button>
                    ))}
                  </div>

                  <div className="grid items-center gap-8 p-6 lg:grid-cols-12 lg:p-8">
                    <div className="lg:col-span-8">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            src: currentScreen.image,
                            title: `ELEC Science AI — ${t(currentScreen.headline, lang)}`,
                            caption: t(currentScreen.desc, lang),
                          })
                        }
                        className="group relative block w-full overflow-hidden rounded-2xl border border-white/15"
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={currentScreen.id}
                            src={currentScreen.image}
                            alt={t(currentScreen.headline, lang)}
                            initial={{ opacity: 0.3, scale: 1.02, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0.2, filter: 'blur(8px)' }}
                            transition={{ duration: 0.35, ease: EASE_MONO }}
                            className="aspect-[16/10] w-full object-cover object-top"
                          />
                        </AnimatePresence>
                        <span className="font-mono-code apple-glass-pill absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] tracking-widest text-white uppercase">
                          <Eye className="h-3.5 w-3.5" /> {lang === 'vi' ? 'PHÓNG TO' : 'ZOOM UI'}
                        </span>
                      </button>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="font-mono-code text-xs tracking-[0.2em] text-neutral-400">
                        {currentScreen.code}
                      </p>
                      <h4 className="mt-3 text-2xl font-bold tracking-tight text-white">
                        {t(currentScreen.headline, lang)}
                      </h4>
                      <p className="mt-4 text-sm leading-relaxed font-light text-neutral-300 sm:text-base">
                        {t(currentScreen.desc, lang)}
                      </p>
                      <div className="font-mono-code mt-6 flex flex-wrap gap-2 text-[10px] tracking-widest text-neutral-200">
                        {currentScreen.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollDepthStage>

              {/* Richer Technical Specs Drawer: 6 Pedagogical Modes + 7 Virtual Physics Simulations */}
              <BlurReveal delay={0.08} className="mt-6 grid gap-5 lg:grid-cols-2">
                <div className="apple-glass rounded-3xl p-6">
                  <p className="font-mono-code text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                    {lang === 'vi' ? '06 CHẾ ĐỘ SƯ PHẠM AI TUTOR' : '06 PEDAGOGICAL AI TUTOR MODES'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ELECAI_DEEP_SPECS.modes.map((m, i) => (
                      <span
                        key={m.en}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-neutral-200"
                      >
                        <span className="font-mono-code mr-1.5 text-neutral-500">0{i + 1}</span>
                        {t(m, lang)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="apple-glass rounded-3xl p-6">
                  <p className="font-mono-code text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                    {lang === 'vi' ? '07 PHÒNG THÍ NGHIỆM VẬT LÝ ẢO 60FPS' : '07 REAL-TIME 60FPS PHYSICS SIMULATIONS'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ELECAI_DEEP_SPECS.physicsLabs.map((lab, i) => (
                      <span
                        key={lab.en}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-neutral-200"
                      >
                        <span className="font-mono-code mr-1.5 text-neutral-500">0{i + 1}</span>
                        {t(lab, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              </BlurReveal>

              {/* 4 Playable YouTube Demo Videos */}
              <BlurReveal delay={0.12} className="mt-10">
                <p className="font-mono-code mb-4 text-xs tracking-[0.22em] text-neutral-500 uppercase">
                  {lang === 'vi'
                    ? '// VIDEO DEMO THỰC TẾ (@ELECAI-IDVN) — BẤM ĐỂ PHÁT'
                    : '// LIVE YOUTUBE DEMOS (@ELECAI-IDVN) — CLICK TO PLAY'}
                </p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {ELECAI_VIDEOS.map((vid) => (
                    <button
                      key={vid.id}
                      type="button"
                      data-cursor="play"
                      onClick={() => onOpenVideo(vid, ELECAI_VIDEOS)}
                      className="group text-left"
                    >
                      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black">
                        <img
                          src={vid.thumbnail}
                          alt={t(vid.title, lang)}
                          className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                        />
                        <span className="apple-glass-pill absolute right-2.5 bottom-2.5 flex h-9 w-11 items-center justify-center rounded-full text-white transition group-hover:bg-white group-hover:text-black">
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </span>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm font-medium text-neutral-300 transition group-hover:text-white">
                        {t(vid.title, lang)}
                      </p>
                    </button>
                  ))}
                </div>
              </BlurReveal>
            </article>

            {/* WORK 02: BRAND VIDEO PRODUCTIONS */}
            <article className="border-b border-white/10 pb-24">
              <BlurReveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-code apple-glass-pill rounded-full px-3.5 py-1 text-xs text-white">
                    02
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                  <span className="font-mono-code text-xs tracking-[0.22em] text-neutral-400 uppercase">
                    {lang === 'vi'
                      ? 'TK MEDIA · HẬU KỲ TIKTOK & PHIM THƯƠNG HIỆU'
                      : 'TK MEDIA · BRAND TIKTOK & COMMERCIAL EDITING'}
                  </span>
                </div>

                <h3 className="font-architect mt-6 text-4xl leading-none font-extrabold tracking-tighter text-white uppercase sm:text-7xl">
                  {lang === 'vi' ? 'SẢN XUẤT VIDEO BRAND' : 'BRAND PRODUCTIONS'}
                </h3>

                <p className="mt-6 max-w-4xl text-lg leading-relaxed font-light text-neutral-300 sm:text-xl">
                  {lang === 'vi'
                    ? 'Hợp tác cùng hơn 122 kênh TikTok và hoàn thiện trên 1.000 video ngắn & thương hiệu — tối ưu nhịp cắt giữ chân người xem, phụ đề động và chỉnh màu cùng cộng đồng 35K+ và 16 kho dự án thực chiến trên Google Drive.'
                    : 'Collaborated with 122+ TikTok channels and edited over 1,000 short-form & commercial videos — retention pacing, dynamic subtitles, and color grading backed by a 35,000+ community and 16 active Google Drive client archives.'}
                </p>
              </BlurReveal>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {BRAND_ROSTER.map((b, idx) => (
                  <BlurReveal key={b.handle} delay={idx * 0.05}>
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noreferrer"
                      className="apple-glass apple-glass-hover group flex h-full flex-col justify-between rounded-3xl p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`h-12 w-12 overflow-hidden rounded-full border border-white/20 ${
                            b.avatarOnLight ? 'bg-white p-1' : 'bg-black'
                          }`}
                        >
                          <img
                            src={b.avatar}
                            alt={b.name}
                            className={`h-full w-full grayscale transition group-hover:grayscale-0 ${
                              b.avatarOnLight ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-neutral-500 transition group-hover:text-white" />
                      </div>
                      <div className="mt-6">
                        <p className="text-base font-bold text-white">{b.name}</p>
                        <p className="font-mono-code mt-0.5 text-xs text-neutral-400">{b.handle}</p>
                        <p className="mt-2 text-xs font-light text-neutral-300">{t(b.role, lang)}</p>
                      </div>
                    </a>
                  </BlurReveal>
                ))}
              </div>

              {/* INTERACTIVE GOOGLE DRIVE & BRAND VIDEO VAULT */}
              <div className="mt-14">
                <BlurReveal className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
                  <div>
                    <p className="font-mono-code text-[11px] tracking-[0.24em] text-neutral-400 uppercase">
                      {lang === 'vi'
                        ? '// KHO SHOWREEL ĐỒNG BỘ GOOGLE DRIVE · PHÁT TRỰC TIẾP HD'
                        : '// SYNCED GOOGLE DRIVE VIDEO VAULT · INSTANT HD STREAM'}
                    </p>
                    <p className="mt-1 text-sm font-light text-neutral-300">
                      {lang === 'vi'
                        ? `${BRAND_REEL_VIDEOS.length} video chọn lọc có thể xem trực tiếp ngay tại đây — trích từ 16 thư mục gốc (58 file master).`
                        : `${BRAND_REEL_VIDEOS.length} curated playable master cuts synced directly from 16 Google Drive client folders (58 master files).`}
                    </p>
                  </div>

                  <a
                    href={PROFILE.links.driveShowreel}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-code inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] text-black uppercase transition hover:bg-neutral-200 md:self-auto"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>{lang === 'vi' ? 'MỞ DRIVE GỐC (58 FILE)' : 'OPEN RAW DRIVE (58 FILES)'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </BlurReveal>

                {/* Apple Liquid Glass Category Filter Bar */}
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {VIDEO_VAULT_CATEGORIES.map((cat) => {
                    const active = vaultCategory === cat.id
                    const count =
                      cat.id === 'all'
                        ? BRAND_REEL_VIDEOS.length
                        : BRAND_REEL_VIDEOS.filter((v) => v.category === cat.id).length
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          playClick()
                          setVaultCategory(cat.id)
                          setShowAllVault(false)
                        }}
                        className={`font-mono-code relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition ${
                          active
                            ? 'border-white text-black'
                            : 'border-white/15 bg-white/[0.04] text-neutral-300 hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="vaultCatPill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-white"
                          />
                        )}
                        <span className="relative z-10 font-semibold">{t(cat.label, lang)}</span>
                        <span
                          className={`relative z-10 rounded-full px-1.5 py-0.5 text-[9.5px] ${
                            active ? 'bg-black/12 text-black' : 'bg-white/10 text-neutral-400'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Curated Playable Video Grid */}
                <ScrollDepthStage className="mt-8">
                  <motion.div
                    layout
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {visibleVaultVideos.map((item) => (
                        <motion.button
                          layout
                          key={item.id}
                          type="button"
                          data-cursor="play"
                          initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
                          transition={{ duration: 0.32, ease: EASE_MONO }}
                          onClick={() => {
                            playClick()
                            onOpenVideo(item, filteredVaultVideos)
                          }}
                          className="apple-glass apple-glass-hover group flex w-full flex-col overflow-hidden rounded-[1.5rem] p-2.5 text-left"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                            <img
                              src={item.thumbnail}
                              alt={t(item.title, lang)}
                              loading="lazy"
                              className="h-full w-full object-cover object-[50%_22%] grayscale transition duration-500 group-hover:scale-[1.06] group-hover:grayscale-0"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                            <span className="font-mono-code apple-glass-pill absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[9.5px] tracking-widest text-neutral-200 uppercase">
                              {item.meta}
                            </span>
                            <span className="apple-glass-pill absolute right-2.5 bottom-2.5 flex h-9 w-11 items-center justify-center rounded-full text-white transition group-hover:scale-105 group-hover:bg-white group-hover:text-black">
                              <Play className="h-3.5 w-3.5 fill-current" />
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-1.5">
                            <div>
                              <p className="font-mono-code truncate text-[10px] tracking-[0.16em] text-neutral-500 uppercase">
                                {item.brand}
                              </p>
                              <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-neutral-100 transition group-hover:text-white">
                                {t(item.title, lang)}
                              </h4>
                            </div>
                            {item.folderLabel && (
                              <p className="font-mono-code mt-2.5 truncate text-[9.5px] tracking-wider text-neutral-500 uppercase">
                                {item.folderLabel}
                              </p>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </ScrollDepthStage>

                {/* Expand / Collapse All Videos Button (when in Featured All) */}
                {vaultCategory === 'all' && filteredVaultVideos.length > 8 && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        playClick()
                        setShowAllVault((prev) => !prev)
                      }}
                      className="font-mono-code apple-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-white hover:text-black"
                    >
                      <span>
                        {showAllVault
                          ? lang === 'vi'
                            ? 'THU GỌN DANH SÁCH'
                            : 'COLLAPSE LIST'
                          : lang === 'vi'
                            ? `XEM TẤT CẢ ${filteredVaultVideos.length} VIDEO TRONG VAULT`
                            : `SHOW ALL ${filteredVaultVideos.length} VAULT VIDEOS`}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${showAllVault ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                )}

                {/* Collapsible 15-Folder Google Drive Directory */}
                <div className="apple-glass mt-10 rounded-3xl p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => {
                      playClick()
                      setShowDriveIndex((prev) => !prev)
                    }}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white">
                        <FolderOpen className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-code text-xs font-semibold tracking-[0.18em] text-white uppercase">
                          {lang === 'vi'
                            ? 'MỤC LỤC 15 THƯ MỤC KHÁCH HÀNG TRÊN GOOGLE DRIVE'
                            : 'DIRECT INDEX · 15 GOOGLE DRIVE CLIENT FOLDERS'}
                        </p>
                        <p className="mt-0.5 text-xs font-light text-neutral-400">
                          {lang === 'vi'
                            ? 'Bấm để mở danh sách đầy đủ từng thư mục dự án gốc (SP MKT, Goldsun, Hải Anh, Vinmec, BS Hảo, PC, Du lịch, Phim ngắn...)'
                            : 'Expand for direct access to every original client folder (SP MKT, Goldsun, Hai Anh, Vinmec, Medical, PC Tech, Travel, Short Films...)'}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-300 ${
                        showDriveIndex ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {showDriveIndex && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_MONO }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                          {DRIVE_CLIENT_FOLDERS.map((f) => (
                            <a
                              key={f.name}
                              href={f.url}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono-code group flex items-center justify-between gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-[10.5px] tracking-wider text-neutral-300 uppercase transition hover:border-white/40 hover:bg-white hover:text-black"
                            >
                              <span className="truncate font-medium">{f.name}</span>
                              <span className="shrink-0 opacity-65 group-hover:opacity-100">
                                {f.count} ↗
                              </span>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </article>

            {/* WORK 03: PHOTOBOTHNE™ */}
            <article className="border-b border-white/10 pb-24">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <BlurReveal className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-code apple-glass-pill rounded-full px-3.5 py-1 text-xs text-white">
                      03
                    </span>
                    <span className="h-2 w-2 rounded-full bg-white" />
                    <span className="font-mono-code text-xs tracking-[0.22em] text-neutral-400 uppercase">
                      {lang === 'vi'
                        ? 'ỨNG DỤNG WEB · 350.000+ NGƯỜI DÙNG · PHOTOBOOTH 4-CUT'
                        : 'CONSUMER WEB APP · 350,000+ USERS · BROWSER 4-CUT STUDIO'}
                    </span>
                  </div>

                  <h3 className="font-architect mt-6 text-4xl leading-none font-extrabold tracking-tighter text-white uppercase sm:text-7xl">
                    PHOTOBOTHNE™
                  </h3>

                  <p className="mt-6 max-w-2xl text-lg leading-relaxed font-light text-neutral-300 sm:text-xl">
                    {lang === 'vi'
                      ? 'Nền tảng photobooth 4-cut phong cách Hàn Quốc chạy trực tiếp trên trình duyệt — đã đạt hơn 350.000 người dùng không cần tải app, tích hợp khung ảnh tùy biến, đèn ring-light giả lập, chụp đôi từ xa và sách ảnh 3D Scrapbook.'
                      : 'Zero-download Korean 4-cut photobooth surpassing 350,000+ browser users — featuring custom frames, simulated ring light, remote duo shoots, and interactive 3D Scrapbook albums.'}
                  </p>

                  {/* Live Monochrome Traction Strip for PhotobothNe™ */}
                  <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
                    {[
                      { val: '350K+', lbl: lang === 'vi' ? 'Người dùng Web' : 'Web Users' },
                      { val: '0 MB', lbl: lang === 'vi' ? 'Không cần tải App' : 'Zero Download' },
                      { val: '4-CUT', lbl: lang === 'vi' ? '3D Scrapbook & Duo' : '3D Scrapbook' },
                    ].map((stat) => (
                      <div key={stat.val} className="apple-glass rounded-2xl px-4 py-3">
                        <p className="font-architect text-2xl font-extrabold text-white sm:text-3xl">
                          {stat.val}
                        </p>
                        <p className="font-mono-code mt-0.5 text-[10px] tracking-wider text-neutral-400 uppercase">
                          {stat.lbl}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <a
                      href={PROFILE.links.photobothne}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-black uppercase shadow-[0_8px_28px_rgba(255,255,255,0.2)] transition hover:bg-neutral-200"
                    >
                      <span>{lang === 'vi' ? 'TRẢI NGHIỆM PHOTOBOTHNE.IO.VN' : 'LAUNCH PHOTOBOTHNE.IO.VN'}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </BlurReveal>

                <BlurReveal delay={0.1} className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                  {[
                    '/images/portrait/duy-lake-crossed.jpg',
                    '/images/portrait/duy-studio-sunglasses.jpg',
                    '/images/portrait/duy-night-harbor.png',
                    '/images/portrait/duy-lake-thumbsup.jpg',
                  ].map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      data-cursor="zoom"
                      onClick={() =>
                        onOpenLightbox({
                          src,
                          title: `Nguyen The Duy — Frame 0${i + 1}`,
                          caption: 'PhotobothNe™ 4-Cut aesthetic preview (350,000+ users).',
                        })
                      }
                      className="apple-glass group overflow-hidden rounded-3xl p-2"
                    >
                      <img
                        src={src}
                        alt={`Portrait frame ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full rounded-2xl object-cover object-top grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                      />
                    </button>
                  ))}
                </BlurReveal>
              </div>
            </article>

            {/* SECTION 8 (NEW): PRESS & OFFICIAL COVERAGE (Tasteful CLI Prompt #3) */}
            <article id="press" className="scroll-mt-28 border-b border-white/10 pb-24">
              <BlurReveal>
                <CliPrompt command="curl -s press.archive/duytk --verified" />
                <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <h3 className="font-architect text-4xl leading-none font-extrabold tracking-tighter text-white uppercase sm:text-7xl">
                      {t(UI_COPY.press.heading, lang)}
                    </h3>
                    <p className="mt-5 max-w-3xl text-base leading-relaxed font-light text-neutral-300 sm:text-lg">
                      {t(UI_COPY.press.subtitle, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: '/images/events/hytv-interview.jpg',
                        title:
                          lang === 'vi'
                            ? 'Phỏng vấn Đài Phát thanh & Truyền hình Hưng Yên (HYTV)'
                            : 'Hung Yen Television (HYTV) Broadcast Interview',
                        caption:
                          lang === 'vi'
                            ? 'Nguyễn Thế Duy trả lời phỏng vấn HYTV tại gian hàng ELEC Science AI.'
                            : 'Nguyen The Duy interviewed live at the ELEC Science AI exhibition booth.',
                      })
                    }
                    className="apple-glass-pill apple-glass-hover group inline-flex items-center gap-3 self-start rounded-full py-2 pr-5 pl-2 lg:self-auto"
                  >
                    <img
                      src="/images/events/hytv-interview.jpg"
                      alt="HYTV Interview"
                      className="h-10 w-10 rounded-full object-cover object-top grayscale transition group-hover:grayscale-0"
                    />
                    <div className="text-left leading-tight">
                      <p className="font-mono-code text-[10px] tracking-widest whitespace-nowrap text-neutral-400 uppercase">
                        HYTV BROADCAST
                      </p>
                      <p className="text-xs font-semibold whitespace-nowrap text-white">
                        {lang === 'vi' ? 'Xem ảnh phỏng vấn HYTV ↗' : 'View HYTV Interview ↗'}
                      </p>
                    </div>
                  </button>
                </div>
              </BlurReveal>

              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {PRESS_ARTICLES.map((art, idx) => (
                  <BlurReveal key={art.id} delay={(idx % 3) * 0.06}>
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`apple-glass apple-glass-hover group flex h-full flex-col justify-between rounded-[2rem] p-7 ${
                        art.featured ? 'border-white/25' : ''
                      }`}
                    >
                      <div>
                        <div className="font-mono-code flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-neutral-400 uppercase">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-white">
                            <Newspaper className="h-3 w-3" />
                            {t(art.badge, lang)}
                          </span>
                          <span>{art.date}</span>
                        </div>

                        <h4 className="mt-5 text-lg leading-snug font-bold tracking-tight text-white transition group-hover:text-neutral-200">
                          {t(art.title, lang)}
                        </h4>

                        <p className="mt-3 text-sm leading-relaxed font-light text-neutral-300">
                          {t(art.excerpt, lang)}
                        </p>
                      </div>

                      <div className="font-mono-code mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
                        <span className="truncate pr-2">{art.source}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-white">
                          {t(art.actionLabel, lang)}{' '}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </a>
                  </BlurReveal>
                ))}
              </div>
            </article>

            {/* WORK 04: HONORS & AWARDS */}
            <article id="awards">
              <BlurReveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-code apple-glass-pill rounded-full px-3.5 py-1 text-xs text-white">
                    04
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                  <span className="font-mono-code text-xs tracking-[0.22em] text-neutral-400 uppercase">
                    {lang === 'vi' ? 'THÀNH TÍCH XÁC THỰC · 2024 — 2026' : 'VERIFIED RECOGNITION · 2024 — 2026'}
                  </span>
                </div>

                <h3 className="font-architect mt-6 text-4xl leading-none font-extrabold tracking-tighter text-white uppercase sm:text-7xl">
                  {lang === 'vi' ? 'GIẢI THƯỞNG & VINH DANH' : 'HONORS & AWARDS'}
                </h3>
              </BlurReveal>

              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {AWARDS_LIST.map((award, idx) => {
                  const mode = awardModes[award.index] ?? 'cert'
                  const imgSrc = mode === 'cert' ? award.cert : award.photo
                  return (
                    <BlurReveal key={award.index} delay={idx * 0.08}>
                      <div className="apple-glass apple-glass-hover flex h-full flex-col justify-between rounded-[2rem] p-6">
                        <div>
                          <div className="font-mono-code flex items-center justify-between text-[11px] tracking-[0.18em] text-neutral-400 uppercase">
                            <span className="rounded-full bg-white/10 px-3 py-1 text-white">
                              {t(award.rank, lang)}
                            </span>
                            <span>{award.date}</span>
                          </div>

                          <button
                            type="button"
                            data-cursor="zoom"
                            onClick={() =>
                              onOpenLightbox({
                                src: imgSrc,
                                title: `${t(award.rank, lang)} — ${t(award.title, lang)}`,
                                caption: `${t(award.org, lang)} (${award.date})`,
                              })
                            }
                            className="group relative mt-5 block w-full overflow-hidden rounded-2xl border border-white/15"
                          >
                            <AnimatePresence mode="wait">
                              <motion.img
                                key={imgSrc}
                                src={imgSrc}
                                alt={t(award.title, lang)}
                                initial={{ opacity: 0.35, filter: 'blur(8px)' }}
                                animate={{ opacity: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0.35, filter: 'blur(8px)' }}
                                transition={{ duration: 0.3, ease: EASE_MONO }}
                                className={`aspect-[4/3] w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 ${
                                  mode === 'photo' ? 'object-[50%_20%]' : 'object-center'
                                }`}
                              />
                            </AnimatePresence>
                          </button>

                          <div className="font-mono-code mt-3.5 grid grid-cols-2 gap-1.5 rounded-full bg-white/[0.05] p-1 text-[11px] tracking-widest uppercase">
                            <button
                              type="button"
                              onClick={() => setAwardModes((m) => ({ ...m, [award.index]: 'cert' }))}
                              className={`rounded-full py-2 transition ${
                                mode === 'cert'
                                  ? 'bg-white font-bold text-black'
                                  : 'text-neutral-400 hover:text-white'
                              }`}
                            >
                              {lang === 'vi' ? 'CHỨNG NHẬN' : 'CERTIFICATE'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setAwardModes((m) => ({ ...m, [award.index]: 'photo' }))}
                              className={`rounded-full py-2 transition ${
                                mode === 'photo'
                                  ? 'bg-white font-bold text-black'
                                  : 'text-neutral-400 hover:text-white'
                              }`}
                            >
                              {lang === 'vi' ? 'ẢNH THỰC TẾ' : 'LIVE PHOTO'}
                            </button>
                          </div>

                          <h4 className="mt-6 text-xl font-bold tracking-tight text-white">
                            {t(award.title, lang)}
                          </h4>
                          <p className="font-mono-code mt-2 text-[11px] tracking-wider text-neutral-400 uppercase">
                            {t(award.org, lang)}
                          </p>
                          <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300">
                            {t(award.summary, lang)}
                          </p>
                        </div>
                      </div>
                    </BlurReveal>
                  )
                })}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* HORIZONTAL WHEEL-SYNC FIELD & STAGE GALLERY */}
      <section
        ref={galleryRef}
        className="overflow-hidden border-t border-white/10 bg-[#070707] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
          <BlurReveal>
            <p className="font-mono-code text-xs tracking-[0.26em] text-neutral-500 uppercase">
              {t(UI_COPY.fieldGallery.eyebrow, lang)}
            </p>
            <h3 className="font-architect mt-3 text-3xl font-extrabold tracking-tighter text-white uppercase sm:text-5xl">
              {t(UI_COPY.fieldGallery.heading, lang)}
            </h3>
          </BlurReveal>
        </div>

        <motion.div
          style={{ x: galleryX }}
          data-cursor="drag"
          className="mt-10 flex w-max gap-5 px-6 will-change-transform sm:px-14"
        >
          {FIELD_GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.src}
              type="button"
              data-cursor="zoom"
              onClick={() =>
                onOpenLightbox({
                  src: photo.src,
                  title: t(photo.title, lang),
                  caption: photo.tag,
                })
              }
              className="apple-glass apple-glass-hover group w-[300px] shrink-0 overflow-hidden rounded-3xl p-2.5 text-left sm:w-[370px]"
            >
              <div className="overflow-hidden rounded-2xl bg-black">
                <img
                  src={photo.src}
                  alt={t(photo.title, lang)}
                  className="aspect-[16/11] w-full object-cover object-[50%_20%] grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="px-2 pt-3 pb-1">
                <span className="font-mono-code text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                  {photo.tag}
                </span>
                <p className="mt-1 truncate text-sm font-semibold text-white">
                  {t(photo.title, lang)}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </section>

      {/* FULL-SCREEN APPLE LIQUID GLASS PERSONA MODALS */}
      <AnimatePresence>
        {personaModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPersonaModal(null)}
            className="fixed inset-0 z-[115] overflow-y-auto bg-black/82 p-4 backdrop-blur-2xl sm:p-10"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 16, scale: 0.97, filter: 'blur(10px)' }}
              transition={{ duration: 0.34, ease: EASE_MONO }}
              onClick={(e) => e.stopPropagation()}
              className="apple-glass mx-auto my-6 max-w-5xl rounded-[2rem] p-8 sm:p-14"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <p className="font-mono-code text-xs tracking-[0.26em] text-neutral-300 uppercase">
                  {personaModal === 'architect'
                    ? 'SYSTEM: ELEC_AI_ARCHITECT'
                    : 'STUDIO: TK_MEDIA_PRODUCTIONS'}
                </p>
                <button
                  type="button"
                  onClick={() => setPersonaModal(null)}
                  aria-label="Close modal"
                  className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:rotate-90 hover:bg-white hover:text-black"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {personaModal === 'architect' ? (
                <div className="mt-10 space-y-10">
                  <div>
                    <h3 className="font-architect text-4xl font-extrabold tracking-tighter text-white uppercase sm:text-6xl">
                      ELEC SCIENCE AI.
                    </h3>
                    <p className="mt-4 max-w-3xl text-lg font-light leading-relaxed text-neutral-200">
                      {lang === 'vi'
                        ? 'Tự xây dựng từ con số 0 để chứng minh học sinh Việt Nam có thể học Khoa học Tự nhiên với AI được kiểm chứng toán học — không ảo giác phương trình, miễn phí lõi cho mọi học sinh.'
                        : 'Built solo from scratch to prove that Vietnamese students can learn STEM with mathematically verified AI — no hallucinated chemical equations, no paywalled core features.'}
                    </p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-3">
                    {[
                      { k: 'LIVE SCALE', v: '350,000+ PhotobothNe™ · 30,000+ ELEC AI · 1,000+ Teachers' },
                      { k: 'ARCHITECTURE', v: 'Hybrid Neuro-Symbolic (LLM + BigInt Gauss + MediaPipe)' },
                      { k: 'RECOGNITION & IP', v: '2nd KHKT 2026 · 3rd Startup · HYTV · Zenodo DOI · Wikipedia' },
                    ].map((row) => (
                      <div key={row.k} className="rounded-2xl border border-white/12 bg-black/50 p-5">
                        <p className="font-mono-code text-[10px] tracking-[0.22em] text-neutral-400">
                          {row.k}
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{row.v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={PROFILE.links.elecai}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold tracking-[0.2em] text-black uppercase transition hover:bg-neutral-200"
                    >
                      OPEN ELECAI.ID.VN <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.links.zenodo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code apple-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-[0.2em] text-white uppercase transition hover:bg-white hover:text-black"
                    >
                      ZENODO CERN DOI <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-10 space-y-10">
                  <div>
                    <img
                      src={PROFILE.logos.wordmarkWhite}
                      alt="NGUYENDUYTK DESIGN"
                      className="h-14 w-auto object-contain"
                    />
                    <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-neutral-200">
                      {lang === 'vi'
                        ? 'Dựng phim ngắn tối ưu tỷ lệ giữ chân, phụ đề động, speed-ramp và nhịp dựng sắc bén cho Viettel Cyber Security, Vinmec Healthcare, Goldsun Media, FPT, ClassUp, BUV và Đồng Phục Hải Anh.'
                        : 'High-retention short-form editing, dynamic subtitles, speed-ramps, and visual pacing crafted for Viettel Cyber Security, Vinmec Healthcare, Goldsun Media, FPT, ClassUp, BUV, and Dong Phuc Hai Anh.'}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {BRAND_ROSTER.map((b) => (
                      <a
                        key={b.handle}
                        href={b.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-2xl border border-white/12 bg-black/45 p-5 transition hover:border-white/50"
                      >
                        <div>
                          <p className="font-bold text-white">{b.name}</p>
                          <p className="font-mono-code mt-1 text-xs text-neutral-400">
                            {b.handle} · {b.stat}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-neutral-400" />
                      </a>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={PROFILE.links.driveShowreel}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold tracking-[0.2em] text-black uppercase transition hover:bg-neutral-200"
                    >
                      {lang === 'vi' ? 'MỞ 16 KHO GOOGLE DRIVE' : 'OPEN 16 DRIVE FOLDERS'}{' '}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.links.tiktok}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-code apple-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-[0.2em] text-white uppercase transition hover:bg-white hover:text-black"
                    >
                      TIKTOK @NGUYENDUYTK01 <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
