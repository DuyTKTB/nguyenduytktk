import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { ArrowDownRight, Eye } from 'lucide-react'
import {
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  ORIGIN_TIMELINE,
  PROFILE,
  UI_COPY,
  t,
  type Lang,
  type LightboxImage,
} from '../data/profile'
import { BlurReveal, CliPrompt, EASE_MONO } from './MonochromeChrome'
import { PortraitParticle3D } from './PortraitParticle3D'

export function HeroAndOrigin({
  onScrollTo,
  onOpenLightbox,
  lang,
  introReady = true,
}: {
  onScrollTo: (selector: string) => void
  onOpenLightbox: (img: LightboxImage) => void
  lang: Lang
  introReady?: boolean
}) {
  const heroRef = useRef<HTMLElement>(null)
  const originRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = () => setIsMobile(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 })
  // Dynamic kinetic skew responding to mouse wheel scroll speed
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 0, 1800], [-6, 0, 6])

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const titleY = useTransform(heroScroll, [0, 1], [0, -76])
  const titleScale = useTransform(heroScroll, [0, 1], [1, 1.08])
  const titleOpacity = useTransform(heroScroll, [0, 0.72], [1, 0.12])

  const pillFloatY = useTransform(heroScroll, [0, 1], [0, -52])

  const { scrollYProgress: originScroll } = useScroll({
    target: originRef,
    offset: ['start 76%', 'end 74%'],
  })
  const originLineScaleY = useSpring(originScroll, { stiffness: 180, damping: 28 })
  const originBeamTop = useTransform(originLineScaleY, [0, 1], ['0%', '100%'])

  return (
    <>
      {/* SECTION 1: Full-Viewport Apple-Glass Monochrome Hero with Rim-Lit Cutout Depth Sandwich */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#070707] px-6 pt-20 pb-7 sm:px-10 md:h-screen md:px-14 md:pt-22 md:pb-8"
      >
        <div aria-hidden="true" className="bg-mono-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070707] via-transparent to-[#070707]"
        />
        <div
          aria-hidden="true"
          className="mono-spotlight pointer-events-none absolute top-[14%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full md:left-[62%]"
        />

        {/* Centerpiece Depth Sandwich */}
        <div className="relative z-10 flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center self-center py-2">
          <motion.div
            style={{
              y: titleY,
              scale: titleScale,
              opacity: titleOpacity,
            }}
            className="w-full select-none will-change-transform"
          >
            <h1 className="font-architect w-full">
              <motion.span
                initial={{ opacity: 0, y: 42, filter: 'blur(14px)' }}
                animate={
                  introReady
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 42, filter: 'blur(14px)' }
                }
                transition={{ duration: 0.78, delay: 0.08, ease: EASE_MONO }}
                className="block text-[22vw] leading-[0.8] font-extrabold tracking-[-0.055em] text-white sm:text-[18vw] lg:text-[16.5vw]"
              >
                DUY
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 42, filter: 'blur(14px)' }}
                animate={
                  introReady
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 42, filter: 'blur(14px)' }
                }
                transition={{ duration: 0.78, delay: 0.2, ease: EASE_MONO }}
                className="text-stroke-ghost mt-2 block text-[22vw] leading-[0.8] font-extrabold tracking-[-0.055em] sm:ml-[9vw] sm:text-[18vw] lg:ml-[11vw] lg:text-[16.5vw]"
              >
                TK.
              </motion.span>
            </h1>
          </motion.div>

          {/* Mobile-only 3D Particle Portrait (Desktop uses continuous scroll-to-bottom-right FloatingPortraitDock!) */}
          {isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 28, scale: 0.96 }
              }
              transition={{ duration: 0.9, delay: 0.24, ease: EASE_MONO }}
              className="pointer-events-none relative z-20 -mt-8 aspect-square w-[88vw] max-w-[420px] sm:-mt-14 sm:max-w-[460px] md:hidden"
            >
              <PortraitParticle3D
                src="/images/portrait/duy-cutout-hero.png"
                introReady={introReady}
                density="compact"
                ariaLabel="Nguyen The Duy — Duy TK Interactive 3D Particle Portrait"
              />
            </motion.div>
          )}

          {/* Floating Crisp Apple Glass Stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, filter: 'blur(10px)' }}
            animate={
              introReady
                ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
                : { opacity: 0, scale: 0.82, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.75, delay: 0.42, ease: EASE_MONO }}
            style={{ y: pillFloatY }}
            className="apple-glass-pill absolute top-4 right-2 z-30 hidden h-32 w-32 rotate-6 flex-col items-center justify-center rounded-full text-center text-white sm:flex md:top-6 md:right-[2%] md:h-36 md:w-36"
          >
            <span className="font-mono-code text-[9px] tracking-[0.2em] text-neutral-300 uppercase">
              {t(UI_COPY.hero.stampTop, lang)}
            </span>
            <span className="font-architect mt-1 text-xl font-extrabold tracking-tight text-white md:text-2xl">
              {t(UI_COPY.hero.stampMain, lang)}
            </span>
            <span className="font-mono-code mt-1 text-[9px] tracking-[0.16em] text-neutral-400 uppercase">
              {t(UI_COPY.hero.stampSub, lang)}
            </span>
          </motion.div>

          {/* Floating ELEC Science AI Status Pill */}
          <motion.div
            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
            animate={
              introReady
                ? { opacity: 1, x: 0, filter: 'blur(0px)' }
                : { opacity: 0, x: -20, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.76, delay: 0.52, ease: EASE_MONO }}
            style={{ y: pillFloatY }}
            className="apple-glass-pill absolute bottom-4 left-[28%] z-[78] hidden items-center gap-3 rounded-full px-4 py-2.5 lg:flex"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_#fff]" />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-white">ELEC Science AI</p>
              <p className="font-mono-code text-[10px] text-neutral-400">
                {t(UI_COPY.hero.elecBadgeSub, lang)}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Glass Bar */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
          animate={
            introReady
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 28, filter: 'blur(10px)' }
          }
          transition={{ duration: 0.78, delay: 0.6, ease: EASE_MONO }}
          className="relative z-[78] mx-auto mt-2 flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="apple-glass max-w-2xl rounded-3xl p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-10 bg-white/80" />
              <span className="font-mono-code text-[10px] tracking-[0.22em] text-neutral-400 uppercase">
                {t(PROFILE.location, lang)} · {t(PROFILE.role, lang)}
              </span>
            </div>
            {lang === 'en' ? (
              <p className="text-base leading-snug font-light text-neutral-200 sm:text-lg">
                Founder of <strong className="font-semibold text-white">PhotobothNe™ (350K+ users)</strong> &amp;{' '}
                <strong className="font-semibold text-white">ELEC Science AI (30K+ users · 1,000+ teachers)</strong>. Collaborated with{' '}
                <strong className="font-semibold text-white">122+ TikTok channels</strong> &amp; edited{' '}
                <strong className="font-semibold text-white">1,000+ videos</strong>.
              </p>
            ) : (
              <p className="text-base leading-snug font-light text-neutral-200 sm:text-lg">
                Nhà sáng lập <strong className="font-semibold text-white">PhotobothNe™ (350.000+ user)</strong> &amp;{' '}
                <strong className="font-semibold text-white">ELEC Science AI (30.000+ user · 1.000+ giáo viên)</strong>. Hợp tác{' '}
                <strong className="font-semibold text-white">122+ kênh TikTok</strong> &amp; dựng trên{' '}
                <strong className="font-semibold text-white">1.000 video</strong>.
              </p>
            )}
            <p className="font-serif-editorial mt-2 text-sm text-neutral-400 sm:text-base">
              {PROFILE.quote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('#contact')}
            className="apple-glass-pill apple-glass-hover group flex items-center gap-4 self-end rounded-full py-2.5 pr-2.5 pl-6 md:self-auto"
          >
            <span className="font-mono-code text-xs tracking-[0.22em] text-neutral-200 uppercase transition-colors group-hover:text-white">
              {t(UI_COPY.hero.cta, lang)}
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-105">
              <ArrowDownRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </span>
          </button>
        </motion.div>
      </section>

      {/* QUICK KEY NUMBERS GLASS STRIP */}
      <section className="border-t border-white/10 bg-[#070707] px-6 py-10 sm:px-10 md:px-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {UI_COPY.hero.stats.map((s, idx) => (
            <BlurReveal key={`${s.value}-${idx}`} delay={idx * 0.04}>
              <div className="apple-glass apple-glass-hover h-full rounded-3xl px-5 py-5">
                <p className="font-architect text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs font-light leading-snug text-neutral-400">
                  {t(s.label, lang)}
                </p>
              </div>
            </BlurReveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: Scroll-Velocity Kinetic Skew Outlined Marquee */}
      <section aria-label="Identity ticker" className="overflow-hidden border-y border-white/10 bg-black py-20 md:py-24">
        <motion.div style={{ skewX: marqueeSkew }} className="will-change-transform">
          <div className="animate-marquee-left items-center gap-12">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="font-architect text-stroke-marquee text-5xl font-extrabold tracking-tighter italic uppercase transition-colors duration-300 md:text-8xl"
              >
                {item} —
              </span>
            ))}
          </div>

          <div className="animate-marquee-right mt-5 items-center gap-12">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="font-architect text-stroke-marquee text-5xl font-extrabold tracking-tighter italic uppercase transition-colors duration-300 md:text-8xl"
              >
                {item} —
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: THE ORIGIN — Classic Alternating Vertical Timeline Upgraded with Cinematic Show Reveals */}
      <section id="origin" className="relative overflow-hidden border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-16 md:py-40">
        <div
          aria-hidden="true"
          className="mono-spotlight pointer-events-none absolute top-1/3 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full opacity-55"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <BlurReveal className="mb-20 md:sticky md:top-24 md:z-10 md:mb-28">
            <CliPrompt command="./duytk --origin --timeline=2024..2026" />
            <h2 className="font-architect mt-4 text-4xl font-extrabold tracking-tighter text-white uppercase sm:text-5xl md:text-7xl">
              {t(UI_COPY.origin.heading, lang)}
            </h2>
            <div className="mt-5 h-1 w-24 rounded-full bg-white" />
          </BlurReveal>

          <div ref={originRef} className="relative mx-auto max-w-5xl">
            {/* Base Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-3 w-px bg-white/12 md:left-1/2 md:-translate-x-1/2"
            />
            {/* Scroll-Drawn Glowing Vertical Spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: originLineScaleY }}
              className="absolute top-0 bottom-0 left-3 w-[2px] origin-top bg-white shadow-[0_0_18px_rgba(255,255,255,0.85)] will-change-transform md:left-1/2 md:-translate-x-1/2"
            />
            {/* Traveling Light Spark at Tip of Drawn Spine */}
            <motion.div
              aria-hidden="true"
              style={{ top: originBeamTop }}
              className="pointer-events-none absolute left-3 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_6px_rgba(255,255,255,0.85)] md:left-1/2"
            />

            <div className="space-y-20 md:space-y-28">
              {ORIGIN_TIMELINE.map((item, idx) => {
                const reversed = idx % 2 === 1
                const cardSlideX = reversed ? 44 : -44
                const mediaSlideX = reversed ? -36 : 36
                return (
                  <div
                    key={item.code}
                    className={`relative flex flex-col gap-6 pl-12 md:flex-row md:items-center md:justify-between md:gap-0 md:pl-0 ${
                      reversed ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Animated Spine Node + Show-Ring Pulse */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.45, ease: EASE_MONO }}
                      className="absolute top-8 left-[5px] z-10 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,0.9)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    >
                      <motion.span
                        initial={{ scale: 0.8, opacity: 0.75 }}
                        whileInView={{ scale: 2.3, opacity: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full border border-white"
                      />
                    </motion.span>

                    {/* Animated Horizontal Connector Beam from Spine to Card (Desktop) */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.55, delay: 0.08, ease: EASE_MONO }}
                      className={`pointer-events-none absolute top-1/2 hidden h-px w-[4.5%] bg-gradient-to-r md:block ${
                        reversed
                          ? 'left-1/2 origin-left from-white/75 to-white/10'
                          : 'right-1/2 origin-right from-white/10 to-white/75'
                      }`}
                    />

                    {/* Main Narrative Card with Directional 3D Slide-Show Entrance + Sheen Sweep */}
                    <motion.div
                      initial={{ opacity: 0, x: cardSlideX, y: 20, scale: 0.96 }}
                      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.68, ease: EASE_MONO }}
                      className={`w-full md:w-[46%] ${reversed ? 'md:pl-10' : 'md:pr-10'}`}
                    >
                      <div className="apple-glass apple-glass-hover origin-card-shine group rounded-3xl p-7 sm:p-9">
                        <div className="font-mono-code flex items-center justify-between gap-2 text-xs tracking-[0.22em] text-neutral-400 uppercase">
                          <span>{item.period}</span>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-black">
                              {item.statValue}
                            </span>
                            <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-white">
                              {item.code}
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {t(item.title, lang)}
                        </h3>
                        <p className="mt-3.5 text-sm leading-relaxed font-light text-neutral-300 sm:text-base">
                          {t(item.summary, lang)}
                        </p>

                        {/* Staggered Spec Highlight Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.highlights.map((hl, hIdx) => (
                            <motion.span
                              key={hl.en}
                              initial={{ opacity: 0, y: 8 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ duration: 0.42, delay: 0.14 + hIdx * 0.06, ease: EASE_MONO }}
                              className="font-mono-code rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] tracking-wider text-neutral-200"
                            >
                              {t(hl, lang)}
                            </motion.span>
                          ))}
                        </div>

                        <p className="font-mono-code mt-6 border-t border-white/10 pt-4 text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
                          {item.meta}
                        </p>
                      </div>
                    </motion.div>

                    {/* Opposite-Side Show Stage: Architectural Numeral + Interactive Proof Photo */}
                    <motion.div
                      initial={{ opacity: 0, x: mediaSlideX, y: 24, scale: 0.95 }}
                      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.72, delay: 0.1, ease: EASE_MONO }}
                      className={`w-full md:w-[46%] ${reversed ? 'md:pr-10' : 'md:pl-10'}`}
                    >
                      <button
                        type="button"
                        data-cursor="zoom"
                        onClick={() =>
                          onOpenLightbox({
                            src: item.proofPhoto,
                            title: t(item.title, lang),
                            caption: t(item.proofCaption, lang),
                          })
                        }
                        className="apple-glass apple-glass-hover group relative block w-full overflow-hidden rounded-3xl p-2 text-left"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.2rem] bg-black">
                          <img
                            src={item.proofPhoto}
                            alt={t(item.proofCaption, lang)}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top grayscale transition duration-500 group-hover:scale-[1.05] group-hover:grayscale-0"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                          />
                          <span className="font-architect pointer-events-none absolute top-2 right-3 text-5xl leading-none font-extrabold tracking-tighter text-white/20 select-none">
                            {item.code}
                          </span>
                          <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono-code text-[9.5px] tracking-[0.18em] text-neutral-300 uppercase">
                                {item.statValue} · {t(item.statLabel, lang)}
                              </p>
                              <p className="mt-0.5 truncate text-xs font-semibold text-white">
                                {t(item.proofCaption, lang)}
                              </p>
                            </div>
                            <span className="apple-glass-pill inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono-code text-[9.5px] tracking-widest text-white uppercase transition group-hover:bg-white group-hover:text-black">
                              <Eye className="h-3 w-3" />
                              <span>{lang === 'vi' ? 'XEM' : 'ZOOM'}</span>
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE NARRATIVE / ROOTS */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-14 md:py-40">
        <div className="relative z-10 mx-auto max-w-7xl">
          <BlurReveal className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-code text-xs tracking-[0.28em] text-neutral-500 uppercase">
                {t(UI_COPY.narrative.eyebrow, lang)}
              </p>
              <h2 className="font-architect mt-3 text-4xl leading-[0.95] font-extrabold tracking-tighter text-white uppercase sm:text-6xl lg:text-7xl">
                {t(UI_COPY.narrative.heading, lang)}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="apple-glass rounded-2xl p-5 text-sm leading-relaxed font-light text-neutral-300">
                {t(UI_COPY.narrative.sideNote, lang)}
              </p>
            </div>
          </BlurReveal>

          <div className="mt-20 grid items-start gap-12 lg:grid-cols-2 lg:gap-24">
            <BlurReveal>
              <div className="apple-glass apple-glass-hover rounded-[2rem] p-8 sm:p-12">
                <p className="font-mono-code text-xs tracking-[0.24em] text-neutral-400 uppercase">
                  {t(UI_COPY.narrative.leftEyebrow, lang)}
                </p>
                <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t(UI_COPY.narrative.leftTitle, lang)}
                </h3>
                <p className="mt-4 text-base leading-relaxed font-light text-neutral-300 sm:text-lg">
                  {t(UI_COPY.narrative.leftBody, lang)}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: '/images/events/presenting-module3-mediapipe.jpg',
                      title:
                        lang === 'vi'
                          ? 'Thuyết trình kiến trúc Module 3 — MediaPipe & SuperMemo SM-2'
                          : 'Live Architecture Demo — Module 3 (MediaPipe & SuperMemo SM-2)',
                      caption: 'useProctorCamera.js & srs.js · ELEC Science AI.',
                    })
                  }
                  className="group relative mt-8 block w-full overflow-hidden rounded-2xl border border-white/15"
                >
                  <img
                    src="/images/events/presenting-module3-mediapipe.jpg"
                    alt="Nguyen The Duy presenting ELEC AI Module 3"
                    className="aspect-[16/10] w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <span className="font-mono-code apple-glass-pill absolute right-3 bottom-3 rounded-full px-3.5 py-1 text-[10px] tracking-widest text-white uppercase">
                    MODULE 3 · LIVE STAGE
                  </span>
                </button>
              </div>
            </BlurReveal>

            <BlurReveal delay={0.12} className="lg:mt-32">
              <div className="relative overflow-hidden rounded-[2rem] bg-white p-10 text-black shadow-[0_30px_90px_rgba(255,255,255,0.12)] sm:p-14">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-6 text-[11rem] leading-none font-black text-black/[0.06] select-none"
                >
                  “
                </span>
                <p className="font-mono-code text-xs tracking-[0.24em] text-neutral-500 uppercase">
                  {t(UI_COPY.narrative.rightEyebrow, lang)}
                </p>
                <blockquote className="font-serif-editorial relative z-10 mt-6 text-2xl leading-snug font-semibold tracking-tight text-black sm:text-4xl">
                  I don’t wait for opportunities — I code, design, and create them.
                </blockquote>
                <p className="mt-6 text-base leading-relaxed font-normal text-neutral-600">
                  {t(UI_COPY.narrative.rightBody, lang)}
                </p>

                <div className="mt-10 flex items-center gap-4 border-t border-neutral-200 pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: '/images/portrait/duy-lake-crossed.jpg',
                        title: lang === 'vi' ? 'Nguyễn Thế Duy (Duy TK)' : 'Nguyen The Duy (Duy TK)',
                        caption: t(PROFILE.school, lang),
                      })
                    }
                    className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-neutral-300"
                  >
                    <img
                      src="/images/portrait/duy-lake-crossed.jpg"
                      alt="Nguyen The Duy Portrait"
                      className="h-full w-full object-cover object-top grayscale transition hover:grayscale-0"
                    />
                  </button>
                  <div>
                    <p className="text-base font-bold text-black">
                      {lang === 'vi' ? PROFILE.fullNameVi : PROFILE.fullName}
                    </p>
                    <p className="font-mono-code text-xs tracking-wider text-neutral-500 uppercase">
                      {t(PROFILE.clubRole, lang)}
                    </p>
                  </div>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </section>
    </>
  )
}
