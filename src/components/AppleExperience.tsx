import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Check,
  Command,
  Copy,
  FileText,
  Film,
  Globe,
  Home,
  Mail,
  Newspaper,
  Phone,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { PROFILE, type Lang } from '../data/profile'
import { EASE_MONO } from './MonochromeChrome'
import { playChime, playClick, playTick } from '../utils/sound'

export interface IslandToastMessage {
  id: number
  text: string
  sub?: string
}

export function DynamicIslandToast({ toast }: { toast: IslandToastMessage | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[74px] z-[140] flex justify-center px-4">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -14, scale: 0.86, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, scale: 0.9, filter: 'blur(8px)' }}
            transition={{ type: 'spring', stiffness: 440, damping: 30 }}
            className="apple-glass-pill flex items-center gap-2.5 rounded-full border-white/25 bg-black/85 px-4 py-2 text-white shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
              <Check className="h-3 w-3 stroke-[2.8]" />
            </span>
            <span className="text-xs font-medium tracking-tight text-white">{toast.text}</span>
            {toast.sub && (
              <span className="font-mono-code hidden text-[10px] tracking-wider text-neutral-400 sm:inline">
                · {toast.sub}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface PaletteItem {
  id: string
  group: 'nav' | 'action' | 'external'
  label: string
  hint: string
  keywords: string
  icon: React.ReactNode
  run: () => void
}

export function SpotlightCommandPalette({
  open,
  onClose,
  lang,
  soundOn,
  onScrollTo,
  onChangeLang,
  onToggleSound,
  onCopyText,
  onOpenMediaKit,
}: {
  open: boolean
  onClose: () => void
  lang: Lang
  soundOn: boolean
  onScrollTo: (selector: string) => void
  onChangeLang: (next: Lang) => void
  onToggleSound: () => void
  onCopyText: (value: string, label: string) => void
  onOpenMediaKit: () => void
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: 'act-mediakit',
        group: 'action',
        label: lang === 'vi' ? 'Mở Hồ Sơ 1 Trang / Media Kit (In PDF)' : 'Open One-Page Media Kit / CV (PDF)',
        hint: 'PDF',
        keywords: 'cv resume pdf media kit press kit ho so bang gia profile',
        icon: <FileText className="h-4 w-4" />,
        run: () => {
          onClose()
          onOpenMediaKit()
        },
      },
      {
        id: 'act-email',
        group: 'action',
        label: lang === 'vi' ? 'Sao chép Email: duyfamabo@gmail.com' : 'Copy Email: duyfamabo@gmail.com',
        hint: 'COPY',
        keywords: 'copy email mail contact lien he duyfamabo',
        icon: <Mail className="h-4 w-4" />,
        run: () => {
          onCopyText(PROFILE.email, lang === 'vi' ? 'Đã sao chép Email' : 'Email copied')
          onClose()
        },
      },
      {
        id: 'act-zalo',
        group: 'action',
        label: lang === 'vi' ? 'Sao chép SĐT / Zalo: 0982.695.615' : 'Copy Phone / Zalo: 0982.695.615',
        hint: 'COPY',
        keywords: 'copy phone zalo sdt dien thoai 0982695615 contact',
        icon: <Phone className="h-4 w-4" />,
        run: () => {
          onCopyText('0982695615', lang === 'vi' ? 'Đã sao chép Zalo / SĐT' : 'Zalo / Phone copied')
          onClose()
        },
      },
      {
        id: 'act-lang',
        group: 'action',
        label:
          lang === 'vi'
            ? 'Chuyển sang Tiếng Anh (English)'
            : 'Switch to Vietnamese (Tiếng Việt)',
        hint: lang === 'vi' ? 'EN' : 'VI',
        keywords: 'language ngon ngu tieng viet english vi en switch',
        icon: <Globe className="h-4 w-4" />,
        run: () => {
          onChangeLang(lang === 'vi' ? 'en' : 'vi')
          onClose()
        },
      },
      {
        id: 'act-sound',
        group: 'action',
        label: soundOn
          ? lang === 'vi'
            ? 'Tắt âm thanh tương tác (Micro-Sound)'
            : 'Mute Tactile Micro-Sound'
          : lang === 'vi'
            ? 'Bật âm thanh tương tác (Apple VisionOS)'
            : 'Enable Tactile Micro-Sound',
        hint: soundOn ? 'ON' : 'OFF',
        keywords: 'sound audio am thanh mute volume tick click',
        icon: soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />,
        run: () => {
          onToggleSound()
          onClose()
        },
      },
      {
        id: 'nav-hero',
        group: 'nav',
        label: lang === 'vi' ? 'Lên đầu trang (Hero)' : 'Back to Top (Hero)',
        hint: '#hero',
        keywords: 'home hero top dau trang',
        icon: <Home className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#hero')
        },
      },
      {
        id: 'nav-origin',
        group: 'nav',
        label: lang === 'vi' ? 'Hành Trình Khởi Nguồn (2024–2026)' : 'Origin Timeline (2024–2026)',
        hint: '#origin',
        keywords: 'origin timeline hanh trinh vexcode 2024 2026',
        icon: <Sparkles className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#origin')
        },
      },
      {
        id: 'nav-works',
        group: 'nav',
        label: lang === 'vi' ? 'Dự Án Tiêu Biểu — ELEC Science AI & 122+ Kênh TikTok' : 'Selected Works — ELEC Science AI & 122+ TikTok Brands',
        hint: '#works',
        keywords: 'works projects elec ai tiktok viettel vinmec goldsun fpt classup buv hai anh photobothne 1000 video 350k',
        icon: <Film className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#works')
        },
      },
      {
        id: 'nav-press',
        group: 'nav',
        label: lang === 'vi' ? 'Báo Chí, Wikipedia & Zenodo DOI' : 'Press, Wikipedia & Zenodo Citations',
        hint: '#press',
        keywords: 'press bao chi wikipedia zenodo viblo hytv article',
        icon: <Newspaper className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#press')
        },
      },
      {
        id: 'nav-awards',
        group: 'nav',
        label: lang === 'vi' ? 'Giải Thưởng (KHKT, Khởi nghiệp, VEXcode)' : 'Honors & Awards (KHKT, Startup, VEXcode)',
        hint: '#awards',
        keywords: 'awards giai thuong khkt vexcode khoi nghiep chung nhan',
        icon: <Award className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#awards')
        },
      },
      {
        id: 'nav-contact',
        group: 'nav',
        label: lang === 'vi' ? 'Liên Hệ & Hợp Tác' : 'Contact & Collaboration',
        hint: '#contact',
        keywords: 'contact lien he hop tac footer booking',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          onClose()
          onScrollTo('#contact')
        },
      },
      {
        id: 'ext-elecai',
        group: 'external',
        label: 'ELEC Science AI (elecai.id.vn)',
        hint: 'WEB ↗',
        keywords: 'elecai website live demo app',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.elecai, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'ext-drive',
        group: 'external',
        label: lang === 'vi' ? 'Kho Video Google Drive (122+ Kênh)' : 'Google Drive Video Archive (122+ Channels)',
        hint: 'DRIVE ↗',
        keywords: 'drive showreel archive video tiktok client',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.links.driveShowreel, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ],
    [lang, soundOn, onClose, onOpenMediaKit, onCopyText, onChangeLang, onToggleSound, onScrollTo],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      playClick()
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
      return () => window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        playTick()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        playTick()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        playChime()
        filtered[activeIndex].run()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIndex, onClose])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-start justify-center bg-black/72 px-4 pt-[12vh] backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Spotlight Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, scale: 0.97, filter: 'blur(8px)' }}
            transition={{ duration: 0.28, ease: EASE_MONO }}
            onClick={(e) => e.stopPropagation()}
            className="apple-glass w-full max-w-xl overflow-hidden rounded-[1.75rem] border-white/20 bg-[#0d0d0f]/92 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-neutral-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'vi'
                    ? 'Tìm dự án, copy Zalo/Email, mở Media Kit...'
                    : 'Search works, copy Email/Zalo, open Media Kit...'
                }
                className="w-full bg-transparent text-sm text-white placeholder-neutral-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Spotlight"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-400 transition hover:bg-white hover:text-black"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="font-mono-code py-10 text-center text-xs tracking-wider text-neutral-500 uppercase">
                  {lang === 'vi' ? 'Không tìm thấy lệnh phù hợp' : 'No matching commands'}
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          playChime()
                          item.run()
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'bg-white text-black'
                            : 'text-neutral-200 hover:bg-white/[0.07]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                              isActive
                                ? 'border-black/15 bg-black/5 text-black'
                                : 'border-white/10 bg-white/[0.04] text-neutral-300'
                            }`}
                          >
                            {item.icon}
                          </span>
                          <span className="truncate text-sm font-medium">{item.label}</span>
                        </div>
                        <span
                          className={`font-mono-code shrink-0 rounded-full px-2.5 py-0.5 text-[10px] tracking-wider uppercase ${
                            isActive
                              ? 'bg-black/10 text-black'
                              : 'border border-white/10 text-neutral-500'
                          }`}
                        >
                          {item.hint}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Keyboard Hints Footer */}
            <div className="font-mono-code flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-2.5 text-[10px] tracking-wider text-neutral-500 uppercase">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Command className="h-3 w-3" /> K Spotlight
                </span>
                <span>↑↓ {lang === 'vi' ? 'Di chuyển' : 'Navigate'}</span>
                <span>↵ {lang === 'vi' ? 'Chọn' : 'Select'}</span>
              </div>
              <span>ESC</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function VietnamLiveClock({ lang }: { lang: Lang }) {
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Ho_Chi_Minh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setTimeStr(formatted)
      } catch {
        setTimeStr(new Date().toTimeString().slice(0, 8))
      }
    }
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="font-mono-code inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] tracking-[0.16em] text-neutral-300 uppercase">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white shadow-[0_0_8px_#fff]" />
      <span>{lang === 'vi' ? 'THÁI BÌNH, VN' : 'THAI BINH, VN'}</span>
      <span className="text-neutral-500">·</span>
      <span className="font-semibold text-white">{timeStr || '--:--:--'}</span>
      <span className="text-neutral-500">GMT+7</span>
    </div>
  )
}
