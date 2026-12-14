import React, { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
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
  const titleScale = useTransform(heroScroll, [0, 1], [1, 1.09])
  const titleOpacity = useTransform(heroScroll, [0, 0.72], [1, 0.1])
  const titleBlur = useTransform(heroScroll, [0, 0.72], ['blur(0px)', 'blur(16px)'])

  const pillFloatY = useTransform(heroScroll, [0, 1], [0, -52])

  const { scrollYProgress: originScroll } = useScroll({
    target: originRef,
    offset: ['start 72%', 'end 72%'],
  })
  const originLineScaleY = useTransform(originScroll, [0, 1], [0, 1])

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
              filter: titleBlur,
            }}
            className="w-full select-none"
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

          {/* Mobile-only static portrait (Desktop uses continuous scroll-to-bottom-right FloatingPortraitDock!) */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96, filter: 'blur(12px)' }}
            animate={
              introReady
                ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                : { opacity: 0, y: 36, scale: 0.96, filter: 'blur(12px)' }
            }
            transition={{ duration: 0.9, delay: 0.28, ease: EASE_MONO }}
            className="pointer-events-none relative z-20 -mt-8 w-[82vw] max-w-[400px] sm:-mt-14 sm:max-w-[460px] md:hidden"
          >
            <img
              src="/images/portrait/duy-cutout-hero.png"
              alt="Nguyen The Duy — Duy TK"
              className="h-auto w-full object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
            />
          </motion.div>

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
                Founder of <strong className="font-semibold text-white">ELEC Science AI</strong>. Collaborated with{' '}
                <strong className="font-semibold text-white">122+ TikTok channels</strong> &amp; edited{' '}
                <strong className="font-semibold text-white">1,000+ videos</strong> — including Viettel Cyber Security, BUV, Hai Anh &amp; LOTTE.
              </p>
            ) : (
              <p className="text-base leading-snug font-light text-neutral-200 sm:text-lg">
                Nhà sáng lập <strong className="font-semibold text-white">ELEC Science AI</strong>. Hợp tác hơn{' '}
                <strong className="font-semibold text-white">122 kênh TikTok</strong> &amp; dựng trên{' '}
                <strong className="font-semibold text-white">1.000 video</strong> — gồm Viettel Cyber Security, BUV, Hải Anh &amp; LOTTE.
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
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {UI_COPY.hero.stats.map((s, idx) => (
            <BlurReveal key={s.value} delay={idx * 0.05}>
              <div className="apple-glass rounded-3xl px-6 py-5">
                <p className="font-architect text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs font-light text-neutral-400 sm:text-sm">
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

      {/* SECTION 3: THE ORIGIN — Tasteful CLI Prompt + Scroll-Drawn Spine + Apple Glass Timeline */}
      <section id="origin" className="relative border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-20 md:py-40">
        <div
          aria-hidden="true"
          className="mono-spotlight pointer-events-none absolute top-1/3 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-50"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <BlurReveal className="mb-24 md:sticky md:top-24 md:z-10 md:mb-28">
            <CliPrompt command="./duytk --origin --timeline=2024..2026" />
            <h2 className="font-architect mt-4 text-4xl font-extrabold tracking-tighter text-white uppercase sm:text-5xl md:text-7xl">
              {t(UI_COPY.origin.heading, lang)}
            </h2>
            <div className="mt-5 h-1 w-24 rounded-full bg-white" />
          </BlurReveal>

          <div ref={originRef} className="relative mx-auto max-w-5xl">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-3 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: originLineScaleY }}
              className="absolute top-0 bottom-0 left-3 w-[2px] origin-top bg-white shadow-[0_0_16px_rgba(255,255,255,0.75)] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-20 md:space-y-28">
              {ORIGIN_TIMELINE.map((item, idx) => {
                const reversed = idx % 2 === 1
                return (
                  <BlurReveal
                    key={item.code}
                    delay={0.04}
                    className={`relative flex flex-col pl-12 md:flex-row md:items-center md:pl-0 ${
                      reversed ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-8 left-[5px] z-10 h-4 w-4 rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,0.85)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    />

                    <div className={`w-full md:w-[46%] ${reversed ? 'md:pl-10' : 'md:pr-10'}`}>
                      <div className="apple-glass apple-glass-hover rounded-3xl p-8 sm:p-10">
                        <div className="font-mono-code flex items-center justify-between text-xs tracking-[0.22em] text-neutral-400 uppercase">
                          <span>{item.period}</span>
                          <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-white">
                            {item.code}
                          </span>
                        </div>
                        <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {t(item.title, lang)}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed font-light text-neutral-300 sm:text-base">
                          {t(item.summary, lang)}
                        </p>
                        <p className="font-mono-code mt-6 border-t border-white/10 pt-4 text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
                          {item.meta}
                        </p>
                      </div>
                    </div>

                    <div className="hidden md:block md:w-[46%]" />
                  </BlurReveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE NARRATIVE / ROOTS */}
      <section className="relative border-b border-white/10 bg-[#070707] px-6 py-32 sm:px-10 md:px-14 md:py-40">
        <div className="mx-auto max-w-7xl">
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
