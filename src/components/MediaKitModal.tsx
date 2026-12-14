import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, Printer, X } from 'lucide-react'
import { AWARDS_LIST, PRESS_ARTICLES, PROFILE, t, type Lang } from '../data/profile'
import { EASE_MONO } from './MonochromeChrome'
import { playChime, playClick } from '../utils/sound'

export function MediaKitModal({
  open,
  lang,
  onClose,
  onCopyText,
}: {
  open: boolean
  lang: Lang
  onClose: () => void
  onCopyText: (value: string, label: string) => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handlePrintPdf = () => {
    playChime()
    document.body.classList.add('printing-mediakit')
    const cleanup = () => {
      document.body.classList.remove('printing-mediakit')
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    window.setTimeout(() => {
      window.print()
      window.setTimeout(cleanup, 1200)
    }, 60)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[155] flex items-center justify-center bg-black/82 p-3 backdrop-blur-2xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="One-Page Media Kit & Press Dossier"
        >
          <motion.div
            id="mediakit-printable"
            initial={{ opacity: 0, scale: 0.95, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 12, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: EASE_MONO }}
            onClick={(e) => e.stopPropagation()}
            className="apple-glass relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border-white/20 bg-[#0b0b0d]/96 text-white shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
          >
            {/* Top Action Bar (hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
              <div className="font-mono-code flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-neutral-300 uppercase">
                <img
                  src={PROFILE.logos.crownWhite}
                  alt="TK Crown"
                  className="h-5 w-5 object-contain"
                />
                <span>
                  {lang === 'vi' ? 'HỒ SƠ 1 TRANG · MEDIA KIT & CV' : 'ONE-PAGE PRESS & MEDIA KIT'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onCopyText(
                      `Nguyễn Thế Duy (Duy TK) | Founder PhotobothNe™ (350K+ users) & ELEC Science AI (30K+ users, 1,000+ teachers) | 122+ TikTok Channels & 1,000+ Videos | Email: ${PROFILE.email} | Zalo: ${PROFILE.phone}`,
                      lang === 'vi' ? 'Đã sao chép tóm tắt hồ sơ' : 'Profile summary copied',
                    )
                  }
                  className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-2 text-[11px] tracking-wider text-neutral-200 uppercase transition hover:bg-white hover:text-black"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{lang === 'vi' ? 'SAO CHÉP BIO' : 'COPY BIO'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-bold tracking-wider text-black uppercase transition hover:bg-neutral-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{lang === 'vi' ? 'IN / LƯU PDF' : 'PRINT / SAVE PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick()
                    onClose()
                  }}
                  aria-label="Close Media Kit"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable One-Page Dossier Content */}
            <div className="overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
              {/* Header Identity */}
              <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono-code text-[10px] tracking-[0.26em] text-neutral-400 uppercase">
                    {lang === 'vi'
                      ? 'SINH NĂM 2010 · LỚP 11A7 · THPT ĐÔNG THỤY ANH, THÁI BÌNH'
                      : 'BORN 2010 · CLASS 11A7 · DONG THUY ANH HIGH SCHOOL, VIETNAM'}
                  </p>
                  <h2 className="font-architect mt-2 text-3xl font-extrabold tracking-tight uppercase sm:text-5xl">
                    {lang === 'vi' ? 'NGUYỄN THẾ DUY' : 'NGUYEN THE DUY'}
                    <span className="ml-2.5 text-neutral-400">(DUY TK)</span>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-neutral-300">
                    {lang === 'vi'
                      ? 'Nhà sáng lập & Kỹ sư chính ELEC Science AI (elecai.id.vn) & PhotobothNe™. Video Editor & Motion Designer đứng sau hơn 122 kênh TikTok và hơn 1.000 sản phẩm video thương mại.'
                      : 'Founder & Lead Developer of ELEC Science AI (elecai.id.vn) & PhotobothNe™. Commercial Video Editor & Motion Designer behind 122+ TikTok channels and 1,000+ delivered videos.'}
                  </p>
                </div>

                <div className="font-mono-code shrink-0 space-y-1 text-left text-xs text-neutral-300 sm:text-right">
                  <p className="text-white">{PROFILE.email}</p>
                  <p>Zalo / Tel: {PROFILE.phone}</p>
                  <p>nguyenduytk.cv · elecai.id.vn</p>
                </div>
              </div>

              {/* Key Numbers Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  {
                    val: '350K+',
                    label: lang === 'vi' ? 'User PhotobothNe™' : 'PhotobothNe™ Users',
                  },
                  {
                    val: '30K+',
                    label: lang === 'vi' ? 'User ELEC AI' : 'ELEC AI Users',
                  },
                  {
                    val: '1,000+',
                    label: lang === 'vi' ? 'Giáo viên ELEC AI' : 'Teachers on ELEC AI',
                  },
                  {
                    val: '122+',
                    label: lang === 'vi' ? 'Kênh TikTok' : 'TikTok Channels',
                  },
                  {
                    val: '1,000+',
                    label: lang === 'vi' ? 'Video đã dựng' : 'Videos Edited',
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5"
                  >
                    <p className="font-architect text-2xl font-extrabold tracking-tight">{m.val}</p>
                    <p className="mt-0.5 text-[11px] text-neutral-400">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Two-Column Core Track Record */}
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {/* Flagship Products */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.025] p-5">
                  <p className="font-mono-code text-[10px] tracking-[0.24em] text-neutral-400 uppercase">
                    {lang === 'vi' ? '01 · SẢN PHẨM CÔNG NGHỆ & AI' : '01 · FLAGSHIP AI & WEB PRODUCTS'}
                  </p>
                  <div className="mt-3.5 space-y-3.5 text-xs leading-relaxed text-neutral-300">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        ELEC Science AI — elecai.id.vn (30,000+ users · 1,000+ teachers)
                      </p>
                      <p className="mt-1">
                        {lang === 'vi'
                          ? 'Hệ sinh thái học tập STEM phục vụ hơn 30.000 người dùng & hơn 1.000 giáo viên: tích hợp Hybrid Neuro-Symbolic LLM + bộ giải toán/hóa BigInt Gauss, 6 chế độ gia sư AI, 7 phòng lab Vật lý 3D 60fps (Three.js) và giám sát thi MediaPipe (600ms).'
                          : 'STEM AI ecosystem serving 30,000+ users & 1,000+ teachers: combining Hybrid Neuro-Symbolic LLM + BigInt Gauss deterministic solvers, 6 AI tutor modes, 7 60fps Three.js physics labs, and browser-side MediaPipe proctoring.'}
                      </p>
                    </div>
                    <div className="border-t border-white/10 pt-3">
                      <p className="text-sm font-semibold text-white">
                        PhotobothNe™ — photobothne.io.vn (350,000+ users)
                      </p>
                      <p className="mt-1">
                        {lang === 'vi'
                          ? 'Nền tảng photobooth 4-cut trình duyệt đã vượt mốc 350.000 người dùng với khung ảnh tùy biến, bộ lọc điện ảnh, chụp đôi từ xa và sách ảnh 3D Scrapbook.'
                          : 'Zero-download browser 4-cut photobooth surpassing 350,000+ users with custom frames, cinema color LUTs, remote duo shoots, and interactive 3D Scrapbook.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Brand & Video Roster */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.025] p-5">
                  <p className="font-mono-code text-[10px] tracking-[0.24em] text-neutral-400 uppercase">
                    {lang === 'vi'
                      ? '02 · SẢN XUẤT VIDEO & ĐỐI TÁC THƯƠNG HIỆU'
                      : '02 · COMMERCIAL VIDEO & BRAND ROSTER'}
                  </p>
                  <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-neutral-300">
                    <p>
                      {lang === 'vi'
                        ? 'Hợp tác trực tiếp cùng hơn 122 kênh TikTok doanh nghiệp & cá nhân với hơn 1.000 video đã bàn giao (After Effects, Premiere Pro, Motion Graphics, Kinetic Typography).'
                        : 'Collaborated with 122+ enterprise and creator TikTok channels with 1,000+ delivered cuts (After Effects, Premiere Pro, Motion Graphics, Kinetic Typography).'}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {[
                        'Viettel Cyber Security',
                        'Vinmec Healthcare',
                        'Goldsun Media',
                        'FPT',
                        'ClassUp',
                        'British University Vietnam (BUV)',
                        'Đồng Phục Hải Anh',
                      ].map((b) => (
                        <span
                          key={b}
                          className="font-mono-code rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] text-neutral-200"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Awards + Verified Press */}
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-white/[0.025] p-5">
                  <p className="font-mono-code text-[10px] tracking-[0.24em] text-neutral-400 uppercase">
                    {lang === 'vi' ? '03 · GIẢI THƯỞNG CHÍNH THỨC' : '03 · VERIFIED HONORS & AWARDS'}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-xs text-neutral-300">
                    {AWARDS_LIST.map((a) => (
                      <li key={a.index} className="border-b border-white/8 pb-2 last:border-b-0 last:pb-0">
                        <span className="font-semibold text-white">
                          {t(a.rank, lang)} — {t(a.title, lang)}
                        </span>
                        <span className="font-mono-code ml-2 text-[10px] text-neutral-400">
                          ({a.date})
                        </span>
                        <p className="mt-0.5 text-[11px] text-neutral-400">{t(a.org, lang)}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/12 bg-white/[0.025] p-5">
                  <p className="font-mono-code text-[10px] tracking-[0.24em] text-neutral-400 uppercase">
                    {lang === 'vi'
                      ? '04 · BÁO CHÍ & TRÍCH DẪN XÁC THỰC'
                      : '04 · PRESS & ACADEMIC CITATIONS'}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs">
                    {PRESS_ARTICLES.map((art) => (
                      <li key={art.id}>
                        <a
                          href={art.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-start justify-between gap-2 text-neutral-300 transition hover:text-white"
                        >
                          <span className="leading-snug">
                            <strong className="font-medium text-white">{art.source}:</strong>{' '}
                            {t(art.title, lang)}
                          </span>
                          <ArrowUpRight className="no-print mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
