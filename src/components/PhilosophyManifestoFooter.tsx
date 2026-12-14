import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Copy, FileText } from 'lucide-react'
import { ENTITY_FAQ, PROFILE, UI_COPY, t, type Lang } from '../data/profile'
import { BlurReveal, CliPrompt, EASE_MONO } from './MonochromeChrome'
import { VietnamLiveClock } from './AppleExperience'
import { playClick } from '../utils/sound'

function ManifestoWord({
  word,
  range,
  progress,
}: {
  word: string
  range: [number, number]
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const blur = useTransform(progress, range, ['blur(5px)', 'blur(0px)'])
  return (
    <motion.span style={{ opacity, filter: blur }} className="inline-block text-white">
      {word}
    </motion.span>
  )
}

export function PhilosophyManifestoFooter({
  lang,
  onCopyText,
  onOpenMediaKit,
}: {
  lang: Lang
  onCopyText: (value: string, label: string) => void
  onOpenMediaKit: () => void
}) {
  const philosophyRef = useRef<HTMLElement>(null)
  const manifestoRef = useRef<HTMLElement>(null)
  const [copiedKey, setCopiedKey] = useState<'email' | 'zalo' | null>(null)
  const [openFaq, setOpenFaq] = useState<number>(0)

  const { scrollYProgress: philProgress } = useScroll({
    target: philosophyRef,
    offset: ['start start', 'end end'],
  })

  const phase1Opacity = useTransform(philProgress, [0, 0.34, 0.42, 1], [1, 1, 0, 0])
  const phase1Y = useTransform(philProgress, [0, 0.34, 0.44, 1], [0, 0, -48, -48])
  const phase1Scale = useTransform(philProgress, [0, 0.34, 0.44, 1], [1, 1, 0.94, 0.94])
  const phase1Blur = useTransform(philProgress, [0, 0.32, 0.42, 1], ['blur(0px)', 'blur(0px)', 'blur(18px)', 'blur(18px)'])

  const phase2Opacity = useTransform(philProgress, [0, 0.56, 0.66, 1], [0, 0, 1, 1])
  const phase2Y = useTransform(philProgress, [0, 0.56, 0.66, 1], [48, 48, 0, 0])
  const phase2Scale = useTransform(philProgress, [0, 0.56, 0.66, 1], [0.94, 0.94, 1, 1])
  const phase2Blur = useTransform(philProgress, [0, 0.56, 0.66, 1], ['blur(18px)', 'blur(18px)', 'blur(0px)', 'blur(0px)'])

  const { scrollYProgress: manProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 80%', 'end 55%'],
  })

  const words = t(UI_COPY.manifesto.text, lang).split(' ')

  const handleCopy = (key: 'email' | 'zalo', value: string, label: string) => {
    onCopyText(value, label)
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <>
      {/* INVERTED PURE-WHITE CORE PHILOSOPHY STAGE */}
      <section ref={philosophyRef} className="relative h-[230vh] bg-white text-black">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
          <span
            aria-hidden="true"
            className="font-architect pointer-events-none absolute text-[38vw] leading-none font-extrabold tracking-tighter text-black/[0.04] select-none"
          >
            TK
          </span>

          <div className="relative z-10 flex w-full max-w-6xl items-center justify-center">
            <motion.div
              style={{
                opacity: phase1Opacity,
                y: phase1Y,
                scale: phase1Scale,
                filter: phase1Blur,
              }}
              className="absolute inset-x-0 flex flex-col items-center"
            >
              <span className="font-mono-code rounded-full border border-black/15 px-4 py-1 text-xs tracking-[0.28em] text-neutral-600 uppercase">
                {t(UI_COPY.philosophy.p1Tag, lang)}
              </span>
              <h2 className="font-architect mt-5 text-6xl leading-[0.86] font-extrabold tracking-tighter text-black uppercase sm:text-8xl md:text-[9.5rem]">
                {t(UI_COPY.philosophy.p1Title, lang)}
              </h2>
              <p className="font-mono-code mt-6 text-xs tracking-[0.28em] text-neutral-600 uppercase sm:text-sm">
                {t(UI_COPY.philosophy.p1Sub, lang)}
              </p>
            </motion.div>

            <motion.div
              style={{
                opacity: phase2Opacity,
                y: phase2Y,
                scale: phase2Scale,
                filter: phase2Blur,
              }}
              className="flex flex-col items-center"
            >
              <span className="font-mono-code rounded-full border border-black/15 px-4 py-1 text-xs tracking-[0.28em] text-neutral-600 uppercase">
                {t(UI_COPY.philosophy.p2Tag, lang)}
              </span>
              <h2 className="font-architect mt-5 text-6xl leading-[0.86] font-extrabold tracking-tighter text-black uppercase sm:text-8xl md:text-[9.5rem]">
                {t(UI_COPY.philosophy.p2Title, lang)}
              </h2>
              <p className="font-mono-code mt-6 text-xs tracking-[0.28em] text-neutral-600 uppercase sm:text-sm">
                {t(UI_COPY.philosophy.p2Sub, lang)}
              </p>
            </motion.div>
          </div>

          <div className="absolute bottom-10 flex flex-col items-center gap-3">
            <span className="font-mono-code text-[10px] tracking-[0.32em] text-neutral-500 uppercase">
              {t(UI_COPY.philosophy.bottomLabel, lang)}
            </span>
            <div className="h-12 w-px bg-black/25" />
          </div>
        </div>
      </section>

      {/* WORD-BY-WORD BLUR-TO-SHARP SCROLL MANIFESTO */}
      <section
        ref={manifestoRef}
        className="flex min-h-[75vh] items-center justify-center bg-black px-6 py-32 sm:px-10 md:px-14"
      >
        <div className="mx-auto max-w-5xl">
          <p className="font-mono-code mb-10 text-xs tracking-[0.28em] text-neutral-500 uppercase">
            {t(UI_COPY.manifesto.eyebrow, lang)}
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-2 text-2xl leading-tight font-medium tracking-tight sm:text-4xl md:gap-x-4 md:gap-y-3 md:text-5xl">
            {words.map((word, idx) => {
              const start = idx / words.length
              const end = Math.min(1, start + 1 / words.length)
              return (
                <ManifestoWord
                  key={`${lang}-${word}-${idx}`}
                  word={word}
                  range={[start, end]}
                  progress={manProgress}
                />
              )
            })}
          </p>
        </div>
      </section>

      {/* ENTITY KNOWLEDGE FAQ (Google & AI Answer Engine / GEO Verified Q&A) */}
      <section
        id="faq"
        className="border-t border-white/10 bg-[#070707] px-6 py-24 sm:px-10 md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-5xl">
          <BlurReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-code text-xs tracking-[0.26em] text-neutral-500 uppercase">
                {lang === 'vi'
                  ? 'HỒ SƠ THỰC THỂ · CÂU HỎI THƯỜNG GẶP'
                  : 'ENTITY KNOWLEDGE GRAPH · QUICK ANSWERS'}
              </p>
              <h2 className="font-architect mt-3 text-3xl font-extrabold tracking-tighter text-white uppercase sm:text-5xl">
                {lang === 'vi' ? 'VỀ NGUYỄN THẾ DUY (DUY TK)' : 'ABOUT NGUYEN THE DUY'}
              </h2>
            </div>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="font-mono-code apple-glass-pill inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-4 py-2 text-[10.5px] tracking-[0.18em] text-neutral-300 uppercase transition hover:bg-white hover:text-black md:self-auto"
            >
              <span>LLMS.TXT · AI PROFILE</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </BlurReveal>

          <div className="mt-10 space-y-3">
            {ENTITY_FAQ.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q.en}
                  className="apple-glass overflow-hidden rounded-3xl transition-colors hover:border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => {
                      playClick()
                      setOpenFaq(isOpen ? -1 : idx)
                    }}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                      {t(item.q, lang)}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_MONO }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-6 py-5 text-sm leading-relaxed font-light text-neutral-300 sm:text-base">
                          {t(item.a, lang)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* APPLE LIQUID GLASS MONUMENTAL FOOTER (Tasteful CLI Prompt #4) */}
      <footer
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#070707] px-6 pt-28 pb-24 sm:px-10 md:px-14 md:pt-36"
      >
        <div
          aria-hidden="true"
          className="mono-spotlight pointer-events-none absolute right-[10%] bottom-10 h-[420px] w-[420px] rounded-full opacity-40"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <BlurReveal>
            <CliPrompt command="open --channel contact --available" />

            <h2 className="font-architect mt-5 text-[12vw] leading-[0.88] font-extrabold tracking-[-0.05em] text-white uppercase sm:text-[10.5vw] lg:text-[9.5vw]">
              {t(UI_COPY.footer.title, lang)}
            </h2>
          </BlurReveal>

          <BlurReveal delay={0.08} className="mt-14">
            <div className="apple-glass flex flex-col justify-between gap-10 rounded-[2rem] p-8 sm:p-10 lg:flex-row lg:items-end">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="border-b border-white/30 pb-1 text-2xl font-light tracking-tight text-white transition hover:border-white sm:text-4xl"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    data-cursor="copy"
                    onClick={() =>
                      handleCopy(
                        'email',
                        PROFILE.email,
                        lang === 'vi' ? 'Đã sao chép Email' : 'Email copied',
                      )
                    }
                    className="font-mono-code apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] tracking-widest text-neutral-200 uppercase transition hover:bg-white hover:text-black"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> {t(UI_COPY.footer.copied, lang)}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> {t(UI_COPY.footer.copy, lang)}
                      </>
                    )}
                  </button>
                </div>

                <div className="font-mono-code flex flex-wrap items-center gap-3 text-sm text-neutral-400">
                  <a
                    href={PROFILE.links.zalo}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    {t(UI_COPY.footer.zaloLabel, lang)}:{' '}
                    <span className="text-white">{PROFILE.phone}</span> ↗
                  </a>
                  <button
                    type="button"
                    data-cursor="copy"
                    onClick={() =>
                      handleCopy(
                        'zalo',
                        '0982695615',
                        lang === 'vi' ? 'Đã sao chép SĐT / Zalo' : 'Zalo / Phone copied',
                      )
                    }
                    className="apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] tracking-widest text-neutral-300 uppercase transition hover:bg-white hover:text-black"
                  >
                    {copiedKey === 'zalo' ? (
                      <>
                        <Check className="h-3 w-3" /> {t(UI_COPY.footer.copied, lang)}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> {lang === 'vi' ? 'SAO CHÉP ZALO' : 'COPY ZALO'}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => {
                      playClick()
                      onOpenMediaKit()
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[10.5px] font-bold tracking-widest text-black uppercase transition hover:bg-neutral-200"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{lang === 'vi' ? 'HỒ SƠ MEDIA KIT / PDF' : 'MEDIA KIT / CV (PDF)'}</span>
                  </button>
                </div>
              </div>

              <div className="font-mono-code flex flex-wrap gap-2.5 text-xs tracking-wider uppercase">
                {[
                  { label: 'Facebook', href: PROFILE.links.facebook },
                  { label: 'TikTok', href: PROFILE.links.tiktok },
                  { label: 'Instagram', href: PROFILE.links.instagram },
                  { label: 'Behance', href: PROFILE.links.behance },
                  { label: 'GitHub', href: PROFILE.links.github },
                  { label: 'ELEC AI', href: PROFILE.links.elecai },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-neutral-200 transition hover:bg-white hover:text-black"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </BlurReveal>

          {/* Clean Entity Authority Links Bar for Search & AI Crawl Discovery */}
          <div className="font-mono-code mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-[10.5px] tracking-[0.16em] text-neutral-500 uppercase">
            <span className="text-neutral-400">
              {lang === 'vi' ? 'TRANG HỒ SƠ CHUYÊN SÂU:' : 'AUTHORITY PAGES:'}
            </span>
            <a href="/nguyen-the-duy-la-ai" className="transition hover:text-white">
              {lang === 'vi' ? 'Nguyễn Thế Duy là ai?' : 'Who is Duy TK?'}
            </a>
            <a href="/elec-science-ai" className="transition hover:text-white">
              ELEC Science AI
            </a>
            <a href="/video-editor" className="transition hover:text-white">
              {lang === 'vi' ? 'Video Editor (122+)' : 'Video Editor (122+)'}
            </a>
            <a href="/press" className="transition hover:text-white">
              {lang === 'vi' ? 'Báo chí & Giải thưởng' : 'Press & Awards'}
            </a>
            <a href="/llms.txt" className="transition hover:text-white">
              llms.txt
            </a>
            <a href="/ai-index.json" className="transition hover:text-white">
              ai-index.json
            </a>
            <a href="/feed.xml" className="transition hover:text-white">
              RSS
            </a>
          </div>

          <div className="font-mono-code mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs tracking-wider text-neutral-500 sm:flex-row sm:items-center md:pr-36">
            <div className="flex items-center gap-3">
              <img
                src={PROFILE.logos.crownWhite}
                alt="TK Crown"
                className="h-6 w-6 object-contain opacity-90"
              />
              <span>
                © 2026 {lang === 'vi' ? 'NGUYỄN THẾ DUY' : 'NGUYEN THE DUY'} (DUY TK) ·{' '}
                {t(PROFILE.location, lang)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-neutral-300">
              <VietnamLiveClock lang={lang} />
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span>{t(UI_COPY.footer.status, lang)}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
