export type Lang = 'en' | 'vi'

export interface BilingualText {
  en: string
  vi: string
}

export interface LightboxImage {
  src: string
  title: string
  caption?: string
}

export type VideoCategory = 'all' | 'brands' | 'mkt' | 'medical' | 'lifestyle' | 'cinema'

export interface VideoPreviewItem {
  id: string
  category?: Exclude<VideoCategory, 'all'>
  aspect?: 'landscape' | 'vertical'
  folderLabel?: string
  brand: string
  handle: string
  title: BilingualText
  meta: string
  thumbnail: string
  avatar: string
  avatarOnLight?: boolean
  url: string
  embedType: 'youtube' | 'drive' | 'tiktok' | 'link'
  embedId?: string
  description: BilingualText
}

export interface PressArticle {
  id: string
  index: string
  source: string
  badge: BilingualText
  date: string
  title: BilingualText
  excerpt: BilingualText
  url: string
  actionLabel: BilingualText
  featured?: boolean
}

export const t = (obj: BilingualText, lang: Lang) => obj[lang]

export const PROFILE = {
  brandName: 'DUY TK.',
  fullName: 'Nguyen The Duy',
  fullNameVi: 'Nguyễn Thế Duy',
  role: {
    en: 'AI BUILDER & VIDEO EDITOR',
    vi: 'KỸ SƯ AI & VIDEO EDITOR',
  },
  location: {
    en: 'THAI BINH, VIETNAM',
    vi: 'THÁI BÌNH, VIỆT NAM',
  },
  school: {
    en: 'Dong Thuy Anh High School (Class 11A7 · Hung Yen DOET)',
    vi: 'Trường THPT Đông Thụy Anh (Lớp 11A7 · Sở GD&ĐT Hưng Yên)',
  },
  clubRole: {
    en: 'Former Gen 6 President — CEC Media & Events Club',
    vi: 'Cựu Chủ nhiệm Gen 6 — CLB Truyền thông Sự kiện (CEC)',
  },
  quote: '“I don’t wait for opportunities — I code, design, and create them.”',
  email: 'duyfamabo@gmail.com',
  phone: '+84 982 695 615',
  phoneRaw: '0982.695.615',
  logos: {
    crownWhite: '/images/brand/tk-crown-white.png',
    crownBlack: '/images/brand/tk-crown-black.png',
    wordmarkWhite: '/images/brand/tk-wordmark-white.png',
  },
  links: {
    elecai: 'https://www.elecai.id.vn/',
    elecaiFounder: 'https://www.elecai.id.vn/nha-sang-lap',
    wikipedia: 'https://vi.wikipedia.org/wiki/ELEC_Science_AI',
    zenodo: 'https://doi.org/10.5281/zenodo.24627147',
    viblo:
      'https://viblo.asia/p/kien-truc-hybrid-neuro-symbolic-trong-elec-science-ai-giai-bai-toan-chong-ao-giac-so-hoc-cua-llm-cho-vat-li-hoa-hoc-sinh-hoc-ymJXDMd5Jkq',
    productHunt: 'https://www.producthunt.com/products/elec-science-ai',
    photobothne: 'https://photobothne.io.vn/',
    driveShowreel: 'https://drive.google.com/drive/folders/12dQzwYAWYsSr9sdESgtBj5CeMYqKpUjM',
    facebook: 'https://www.facebook.com/nguyentheduytk',
    tiktok: 'https://www.tiktok.com/@nguyenduytk01',
    instagram: 'https://www.instagram.com/nguyenduytkmedia',
    behance: 'https://www.behance.net/nguynnguyn583',
    github: 'https://github.com/DuyTKTB/Aitk',
    youtube: 'https://www.youtube.com/@ELECAI-idvn',
    zalo: 'https://zalo.me/0982695615',
  },
}

export const UI_COPY = {
  nav: {
    home: { en: 'Home', vi: 'Trang chủ' },
    origin: { en: 'Origin', vi: 'Hành trình' },
    works: { en: 'Works', vi: 'Dự án' },
    press: { en: 'Press', vi: 'Báo chí' },
    awards: { en: 'Awards', vi: 'Giải thưởng' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  hero: {
    stampTop: { en: 'BUILDING SINCE', vi: 'SÁNG TẠO TỪ' },
    stampMain: { en: 'BORN 2010', vi: 'GEN Z 2010' },
    stampSub: { en: 'AI · FILM', vi: 'AI · PHIM' },
    elecBadgeSub: { en: '30K+ USERS · 1,000+ TEACHERS', vi: '30K+ USER · 1.000+ GIÁO VIÊN' },
    cta: { en: 'START COLLABORATION', vi: 'HỢP TÁC NGAY' },
    stats: [
      { value: '350K+', label: { en: 'PhotobothNe™ Users', vi: 'Người dùng PhotobothNe™' } },
      { value: '30K+', label: { en: 'ELEC Science AI Users', vi: 'Người dùng ELEC AI' } },
      { value: '1,000+', label: { en: 'Teachers on ELEC AI', vi: 'Giáo viên dùng ELEC AI' } },
      { value: '122+', label: { en: 'TikTok Channels', vi: 'Kênh TikTok hợp tác' } },
      { value: '1,000+', label: { en: 'Videos Edited & Shipped', vi: 'Video đã dựng' } },
      { value: '03', label: { en: 'Provincial & National Awards', vi: 'Giải Tỉnh & Quốc gia' } },
    ],
  },
  origin: {
    heading: { en: 'THE ORIGIN', vi: 'HÀNH TRÌNH KHỞI NGUỒN' },
  },
  narrative: {
    eyebrow: { en: '// THE NARRATIVE · ROOTS', vi: '// CÂU CHUYỆN CÁ NHÂN' },
    heading: { en: 'BUILDER GEN Z.', vi: 'NGƯỜI KIẾN TẠO 2K10.' },
    sideNote: {
      en: 'Born in 2010 in Thai Binh (Dong Thuy Anh High School, 11A7). Former Gen 6 President of CEC Media & Events Club. Across PhotobothNe™ (350,000+ users), ELEC Science AI (30,000+ users & 1,000+ teachers), and 122+ TikTok channels, I ship software and film from one desk.',
      vi: 'Sinh năm 2010 tại Thái Bình (lớp 11A7, Trường THPT Đông Thụy Anh), cựu Chủ nhiệm Gen 6 CLB Truyền thông Sự kiện (CEC). Từ PhotobothNe™ (350.000+ người dùng), ELEC Science AI (30.000+ người dùng & 1.000+ giáo viên) tới 122+ kênh TikTok, mình trực tiếp làm chủ cả phần mềm lẫn làm phim.',
    },
    leftEyebrow: { en: '[ ACCESSIBILITY FIRST ]', vi: '[ GIÁO DỤC MỞ · 0 ĐỒNG ]' },
    leftTitle: { en: 'Science Tools for $0.', vi: 'Công cụ Khoa học 0đ cho Học sinh.' },
    leftBody: {
      en: 'ELEC Science AI keeps core AI tutoring, the 118-element IUPAC 3D table, deterministic BigInt equation balancing, and 7 real-time Physics labs completely free — now trusted by 30,000+ users and 1,000+ science teachers across Vietnam.',
      vi: 'ELEC Science AI giữ hoàn toàn miễn phí lõi gia sư AI, bảng tuần hoàn 118 nguyên tố IUPAC 3D, thuật toán cân bằng phương trình BigInt và 7 phòng lab Vật lý 60fps — hiện phục vụ hơn 30.000 người dùng và hơn 1.000 giáo viên trên cả nước.',
    },
    rightEyebrow: { en: 'FOUNDER NOTE', vi: 'TÂM NIỆM NHÀ SÁNG LẬP' },
    rightBody: {
      en: 'No inflated agency layers. Just a 16-year-old solo builder writing production algorithms, defending architecture in front of provincial judges, getting interviewed on HYTV, and cutting high-retention brand films every night.',
      vi: 'Không danh xưng hoa mỹ. Chỉ có một học sinh 16 tuổi tự tay viết thuật toán vận hành thực tế, tự bảo vệ dự án trước hội đồng giám khảo cấp tỉnh, lên sóng truyền hình HYTV và dựng những thước phim thương hiệu triệu lượt tiếp cận.',
    },
  },
  personas: {
    eyebrow: { en: '// SELECT MODE', vi: '// HAI VAI TRÒ SONG HÀNH' },
    heading: { en: 'WHO ARE YOU LOOKING FOR?', vi: 'BẠN ĐANG TÌM AI?' },
    openDossier: { en: 'OPEN DOSSIER', vi: 'XEM HỒ SƠ' },
    openStudio: { en: 'OPEN STUDIO', vi: 'XEM STUDIO' },
  },
  capabilities: {
    eyebrow: { en: 'SYSTEM CAPABILITIES', vi: 'NĂNG LỰC CỐT LÕI' },
    headingA: { en: 'ONE MIND.', vi: 'MỘT TƯ DUY.' },
    headingB: { en: 'DUAL CRAFT.', vi: 'HAI THẾ MẠNH.' },
  },
  works: {
    heading: { en: 'PORTFOLIOS', vi: 'DỰ ÁN TIÊU BIỂU' },
  },
  fieldGallery: {
    eyebrow: { en: '// WHEEL-SYNC ARCHIVE · SCROLL TO GLIDE', vi: '// LĂN CHUỘT ĐỂ TRƯỢT NGANG KHOẢNH KHẮC' },
    heading: { en: 'FIELD & STAGE ARCHIVE', vi: 'DẤU ẤN SÂN KHẤU & THỰC TẾ' },
  },
  press: {
    heading: { en: 'PRESS & CITATIONS', vi: 'BÁO CHÍ & XÁC THỰC' },
    subtitle: {
      en: 'Official provincial school portal reports (.edu.vn), Hung Yen Television (HYTV) broadcast interview, CERN Zenodo DOI publication, Vietnamese Wikipedia entry, Viblo engineering article, and Product Hunt launch.',
      vi: 'Các bài viết chính thức trên cổng thông tin giáo dục (.edu.vn), phỏng vấn Đài PT&TH Hưng Yên (HYTV), ấn phẩm học thuật Zenodo (CERN), bách khoa toàn thư Wikipedia tiếng Việt, bài chuyên sâu Viblo và Product Hunt.',
    },
  },
  philosophy: {
    p1Tag: { en: '01 / ENGINEERING', vi: '01 / KỸ THUẬT & AI' },
    p1Title: { en: 'SHIP REAL.', vi: 'LÀM THẬT.' },
    p1Sub: {
      en: 'DETERMINISTIC TOOLS BUILT FOR REAL STUDENTS',
      vi: 'CÔNG CỤ XÁC ĐỊNH PHỤC VỤ HỌC SINH THỰC TẾ',
    },
    p2Tag: { en: '02 / VISUAL CRAFT', vi: '02 / KHUNG HÌNH' },
    p2Title: { en: 'CUT SHARP.', vi: 'DỰNG SẮC.' },
    p2Sub: {
      en: 'EVERY FRAME DESIGNED TO EARN ATTENTION',
      vi: 'MỖI KHUNG HÌNH ĐỀU GIỮ TRỌN ÁNH NHÌN',
    },
    bottomLabel: { en: 'CORE PHILOSOPHY', vi: 'TRIẾT LÝ LÀM NGHỀ' },
  },
  manifesto: {
    eyebrow: { en: '// MANIFESTO', vi: '// TUYÊN NGÔN' },
    text: {
      en: 'Age is never a ceiling when you ship real work. Whether it is a deterministic solver verifying high school chemistry, a browser-side MediaPipe proctor running at 600ms, or a thirty-second cut holding thousands of eyes — every line of code and every single frame exists to earn its place.',
      vi: 'Tuổi tác chưa bao giờ là giới hạn khi bạn tạo ra sản phẩm chạy thật. Dù là bộ giải phương trình hóa học không ảo giác, hệ thống giám sát thi MediaPipe 600ms trên trình duyệt, hay một thước phim 30 giây giữ chân hàng trăm nghìn ánh nhìn — mỗi dòng code và mỗi khung hình đều phải xứng đáng tồn tại.',
    },
  },
  footer: {
    title: { en: 'LET’S BUILD.', vi: 'CÙNG TẠO DẤU ẤN.' },
    copy: { en: 'COPY', vi: 'SAO CHÉP' },
    copied: { en: 'COPIED', vi: 'ĐÃ CHÉP' },
    zaloLabel: { en: 'ZALO / PHONE', vi: 'ZALO / HOTLINE' },
    status: { en: 'Operational · Updated Dec 14, 2026', vi: 'Sẵn sàng hợp tác · Cập nhật 14/12/2026' },
  },
}

export const MARQUEE_ROW_1 = [
  '#PHOTOBOTHNE_350K_USERS',
  '#ELEC_AI_30K_USERS',
  '#1000_TEACHERS_ON_ELECAI',
  '#NEURO_SYMBOLIC',
  '#VEX_ROBOTICS_3617A',
  '#KHKT_2026_2ND',
  '#ZENODO_CERN_DOI',
  '#WIKIPEDIA_VERIFIED',
]

export const MARQUEE_ROW_2 = [
  '#122_TIKTOK_CHANNELS',
  '#1000_VIDEOS_EDITED',
  '#TK_MEDIA_35K',
  '#VIETTEL_CYBER_SECURITY',
  '#VINMEC_HEALTHCARE',
  '#GOLDSUN_MEDIA',
  '#FPT',
  '#CLASSUP',
  '#BUV_OFFICIAL',
  '#DONG_PHUC_HAI_ANH',
  '#DUY_TK',
]

export const ORIGIN_TIMELINE = [
  {
    period: 'JAN 2024',
    year: '2024',
    code: '01',
    shortTab: { en: 'VEX Nationals', vi: 'VEX Toàn quốc' },
    statValue: '1ST',
    statLabel: { en: 'VEXcode Nationals', vi: 'Giải Nhất VEXcode' },
    proofPhoto: '/images/events/vex-robotics-arena-2024.jpg',
    proofCaption: { en: 'Team 3617A on the National VEX Arena', vi: 'Đội 3617A tại sa bàn VEX Toàn quốc' },
    cliCmd: './duytk --era=01 --vex-robotics-3617A',
    title: {
      en: '1ST PLACE VEXCODE NATIONALS',
      vi: 'GIẢI NHẤT VEXCODE TOÀN QUỐC 2024',
    },
    summary: {
      en: 'Competed with Team 3617A — Bien Vo Cuc at the Vietnam VEX Robotics National Championship 2024 (Jan 20–21, 2024), co-hosted by NIC, Hanoi University of Science & Technology (HUST), American Spaces, and STEAM for Vietnam.',
      vi: 'Thi đấu cùng Đội tuyển Team 3617A — Biển Vô Cực tại Giải Vô địch Quốc gia VEX Robotics Việt Nam 2024 (20–21/01/2024), đồng tổ chức bởi NIC, ĐH Bách khoa Hà Nội (HUST), American Spaces & STEAM for Vietnam.',
    },
    highlights: [
      { en: 'Team 3617A — Bien Vo Cuc', vi: 'Đội tuyển 3617A — Biển Vô Cực' },
      { en: 'Autonomous VEXcode Logic', vi: 'Lập trình tự hành VEXcode' },
      { en: 'NIC · HUST · STEAM for Vietnam', vi: 'NIC · ĐH Bách khoa HN · STEAM for VN' },
    ],
    meta: 'TEAM 3617A · NIC & HUST',
  },
  {
    period: '2024 — 2025',
    year: '24–25',
    code: '02',
    shortTab: { en: 'TK Media Scale', vi: 'Quy mô TK Media' },
    statValue: '122+',
    statLabel: { en: 'TikTok Channels', vi: 'Kênh TikTok' },
    proofPhoto: '/images/portrait/duy-studio-sunglasses.jpg',
    proofCaption: { en: 'TK Media · 1,000+ Commercial & Short-Form Cuts', vi: 'TK Media · Hơn 1.000 sản phẩm video thương hiệu' },
    cliCmd: './duytk --era=02 --channels=122 --cuts=1000+',
    title: {
      en: '122+ TIKTOK CHANNELS · 1,000+ EDITED VIDEOS',
      vi: '122+ KÊNH TIKTOK · HƠN 1.000 VIDEO ĐÃ DỰNG',
    },
    summary: {
      en: 'Collaborated with 122+ TikTok channels and edited over 1,000 short-form & commercial videos while growing Tk Media past 35K followers and serving as Gen 6 President of CEC Media & Events Club — cutting campaigns for Viettel Cyber Security, Vinmec, Goldsun Media, FPT, ClassUp, BUV & Dong Phuc Hai Anh.',
      vi: 'Hợp tác cùng hơn 122 kênh TikTok và hoàn thiện hơn 1.000 video ngắn & thương hiệu, xây dựng cộng đồng Tk Media 35K+ và đảm nhiệm Chủ nhiệm Gen 6 CLB Truyền thông Sự kiện (CEC) — hậu kỳ cho Viettel Cyber Security, Vinmec, Goldsun Media, FPT, ClassUp, BUV & Đồng Phục Hải Anh.',
    },
    highlights: [
      { en: '1,000+ Delivered Videos', vi: '1.000+ Video bàn giao' },
      { en: '35K+ Tk Media Community', vi: 'Cộng đồng Tk Media 35K+' },
      { en: 'Viettel · Vinmec · Goldsun · FPT · ClassUp', vi: 'Viettel · Vinmec · Goldsun · FPT · ClassUp' },
    ],
    meta: '122+ CHANNELS · 1,000+ VIDEOS · 35K+',
  },
  {
    period: 'SEP 2025 — NOW',
    year: '2025',
    code: '03',
    shortTab: { en: '380K+ Products', vi: '380K+ Người dùng' },
    statValue: '380K+',
    statLabel: { en: 'Combined Users', vi: 'Tổng người dùng Web' },
    proofPhoto: '/images/elecai/light-ai-live.jpg',
    proofCaption: { en: 'PhotobothNe™ (350K+) & ELEC Science AI (30K+)', vi: 'PhotobothNe™ (350K+) & ELEC Science AI (30K+)' },
    cliCmd: './duytk --era=03 --ptb=350k --elecai=30k --teachers=1k',
    title: {
      en: '350,000+ PHOTOBOTHNE™ & 30,000+ ELEC AI USERS',
      vi: '350.000+ USER PHOTOBOTHNE™ & 30.000+ USER ELEC AI',
    },
    summary: {
      en: 'Launched PhotobothNe™ (surpassing 350,000+ web users) and ELEC Science AI (elecai.id.vn, Sep 1, 2025) — now adopted by 30,000+ learners and 1,000+ teachers nationwide with Hybrid Neuro-Symbolic AI, 3D STEM labs & MediaPipe proctoring.',
      vi: 'Phát hành PhotobothNe™ (đạt hơn 350.000 người dùng web) và ELEC Science AI (01/09/2025) — hiện vượt mốc 30.000 người dùng cùng hơn 1.000 giáo viên tin dùng với gia sư AI Hybrid Neuro-Symbolic, phòng lab 3D & giám sát thi MediaPipe.',
    },
    highlights: [
      { en: '350,000+ PhotobothNe™ Users', vi: '350.000+ người dùng PhotobothNe™' },
      { en: '30,000+ ELEC AI Users', vi: '30.000+ người dùng ELEC AI' },
      { en: '1,000+ Active Teachers', vi: '1.000+ Giáo viên đang sử dụng' },
    ],
    meta: '350K+ PTB · 30K+ ELEC AI · 1,000+ TEACHERS',
  },
  {
    period: 'NOV 2026',
    year: 'NOV 26',
    code: '04',
    shortTab: { en: 'HYTV & Citations', vi: 'HYTV & Báo chí' },
    statValue: '1,000+',
    statLabel: { en: 'Teachers Adopted', vi: 'Giáo viên sử dụng' },
    proofPhoto: '/images/events/hytv-interview.jpg',
    proofCaption: { en: 'Hung Yen TV (HYTV) Live Broadcast Interview', vi: 'Phỏng vấn trên Đài Truyền hình Hưng Yên (HYTV)' },
    cliCmd: './duytk --era=04 --press=hytv,wiki,zenodo',
    title: {
      en: '3RD PRIZE STARTUP · HYTV TV · WIKIPEDIA & ZENODO',
      vi: 'GIẢI BA KHỞI NGHIỆP · LÊN SÓNG HYTV · WIKIPEDIA & ZENODO',
    },
    summary: {
      en: 'Won 3rd Prize at Hung Yen Provincial High School Startup Ideas Competition (Nov 27), interviewed on Hung Yen TV (HYTV), live-tested ELEC AI with 21 science teachers (scaling past 1,000+ teachers), and published on Vietnamese Wikipedia, Zenodo CERN DOI & Viblo.',
      vi: 'Đạt Giải Ba Cuộc thi Ý tưởng Khởi nghiệp tỉnh Hưng Yên (27/11/2026), trả lời phỏng vấn Đài Truyền hình Hưng Yên (HYTV), triển khai thực tế từ 21 giáo viên Tổ KHTN đến hơn 1.000 giáo viên, lên báo .edu.vn, Wikipedia, Zenodo CERN DOI & Viblo.',
    },
    highlights: [
      { en: '3rd Prize Provincial Startup', vi: 'Giải Ba Khởi nghiệp Cấp Tỉnh' },
      { en: 'HYTV Broadcast & .edu.vn Press', vi: 'Lên sóng HYTV & cổng .edu.vn' },
      { en: 'Wikipedia · Zenodo CERN DOI', vi: 'Wikipedia · Zenodo CERN DOI' },
    ],
    meta: 'HYTV · .EDU.VN · ZENODO DOI',
  },
  {
    period: 'DEC 2026',
    year: 'DEC 26',
    code: '05',
    shortTab: { en: '2nd KHKT 2026', vi: 'Giải Nhì KHKT' },
    statValue: '2ND',
    statLabel: { en: 'Provincial KHKT', vi: 'Giải Nhì KHKT Tỉnh' },
    proofPhoto: '/images/events/presenting-module3-mediapipe.jpg',
    proofCaption: { en: 'Live Architecture Defense — Provincial KHKT 2026', vi: 'Thuyết trình bảo vệ kiến trúc — KHKT Cấp Tỉnh 2026' },
    cliCmd: './duytk --era=05 --award=khkt-2nd-2026',
    title: {
      en: '2ND PRIZE PROVINCIAL SCIENCE & ENGINEERING (KHKT)',
      vi: 'GIẢI NHÌ KHOA HỌC KỸ THUẬT CẤP TỈNH 2026–2027',
    },
    summary: {
      en: 'Awarded 2nd Prize at the 2026–2027 Hung Yen Provincial Science & Engineering Fair (KHKT) on Dec 13, 2026 with teammate Nguyen Bui Nguyet Minh under advisor Ms. Nguyen Thi Thanh Ha.',
      vi: 'Xuất sắc đoạt Giải Nhì Cuộc thi Nghiên cứu Khoa học, Kỹ thuật (KHKT) cấp tỉnh năm học 2026–2027 (13/12/2026) cùng đồng đội Nguyễn Bùi Nguyệt Minh dưới sự hướng dẫn của cô Nguyễn Thị Thanh Hà.',
    },
    highlights: [
      { en: '2nd Prize Provincial KHKT', vi: 'Giải Nhì KHKT Cấp Tỉnh 2026–2027' },
      { en: 'Hung Yen DOET Verified', vi: 'Sở GD&ĐT Hưng Yên chứng nhận' },
      { en: 'Hybrid Neuro-Symbolic STEM AI', vi: 'Kiến trúc Hybrid Neuro-Symbolic STEM' },
    ],
    meta: 'DEC 13, 2026 · HUNG YEN DOET',
  },
]

export const CAPABILITIES = [
  {
    index: '01',
    title: { en: 'Hybrid AI & Full-Stack', vi: 'Kiến trúc AI & Full-Stack' },
    desc: {
      en: 'Building fast SPA/PWA platforms combining multimodal LLMs with deterministic BigInt scientific solvers, KaTeX math rendering, and 3D Three.js labs.',
      vi: 'Phát triển SPA/PWA tốc độ cao kết hợp LLM đa phương thức với bộ giải toán học xác định BigInt, KaTeX và phòng thí nghiệm 3D Three.js.',
    },
    metric: '100% DETERMINISTIC',
  },
  {
    index: '02',
    title: { en: 'Brand Video & Pacing', vi: 'Dựng Phim Thương Hiệu' },
    desc: {
      en: '1,000+ videos shipped across 122+ TikTok channels — dynamic subtitles, high-retention rhythm, sound design, and cinematic grading for major brands.',
      vi: 'Hơn 1.000 video hoàn thiện trên 122+ kênh TikTok — phụ đề động, nhịp cắt giữ chân người xem, sound design & chỉnh màu cho các thương hiệu lớn.',
    },
    metric: '122+ CHANNELS · 1,000+ VIDEOS',
  },
  {
    index: '03',
    title: { en: 'Computer Vision & LMS', vi: 'Thị Giác Máy Tính & LMS' },
    desc: {
      en: 'Browser-side MediaPipe Vision exam proctoring (600ms scan), camera A4 OMR grading (0.4s/sheet), and automated 3-part Word test shuffling.',
      vi: 'Giám sát thi cục bộ bằng MediaPipe Vision (chu kỳ 600ms), chấm phiếu A4 OMR qua camera (0,4 giây/tờ) và trộn đề Word 3 phần dưới 1 phút.',
    },
    metric: '0.4S / SHEET OMR',
  },
  {
    index: '04',
    title: { en: 'Solo Zero-to-One Builder', vi: 'Triển Khai Trọn Gói 0→1' },
    desc: {
      en: 'No agency middlemen. From core algorithm design and UI architecture to demo film, TV pitch, copyright proofing, and live classroom deployment.',
      vi: 'Trực tiếp từ ý tưởng thuật toán, giao diện UI, quay dựng video giới thiệu, bảo vệ trước hội đồng, chứng thực bản quyền tới vận hành thực tế.',
    },
    metric: 'END-TO-END',
  },
]

export const ELECAI_SCREENS = [
  {
    id: 'ai-tutor',
    tab: { en: '01 AI Tutor', vi: '01 Gia sư AI' },
    code: 'hybrid-neuro-symbolic.ts',
    headline: {
      en: '6 Pedagogical Modes — GDPT 2018 Aligned',
      vi: '6 Chế độ Sư phạm Chuẩn Chương trình GDPT 2018',
    },
    desc: {
      en: 'Upload up to 10 problem photos with OCR & KaTeX. Supports Auto, Step-by-Step, Socratic Hints (no instant spoil), Answer Checking, Theory Review, and Similar Problem Generation.',
      vi: 'Tải lên tối đa 10 ảnh đề bài cùng lúc với OCR & KaTeX. 6 chế độ: Tự động, Giải chi tiết, Gợi ý Socratic (không lộ đáp án ngay), Kiểm tra bài làm, Ôn lý thuyết & Tạo bài tương tự.',
    },
    image: '/images/elecai/light-ai-live.jpg',
    tags: ['6 MODES', '10-PHOTO OCR', 'KATEX'],
  },
  {
    id: 'exam-room',
    tab: { en: '02 Virtual Exam', vi: '02 Phòng thi ảo' },
    code: 'exam-elo-srs.js',
    headline: {
      en: 'THPTQG 3-Part, HSA, TSA & V-ACT Simulator',
      vi: 'Mô phỏng Đề 3 Phần THPTQG, HSA, TSA & V-ACT',
    },
    desc: {
      en: '50-minute mock format (18 MCQ + 4 progressive True/False + 6 Short Answer) with Elo mastery rating and SuperMemo SM-2 / FSRS spaced-repetition error notebooks.',
      vi: 'Cấu trúc 50 phút chuẩn mới (18 TNKQ + 4 Đúng/Sai lũy tiến + 6 Trả lời ngắn), chấm chỉ số năng lực Elo và tự động lưu câu sai vào Sổ lỗi sai SuperMemo SM-2 / FSRS.',
    },
    image: '/images/elecai/light-exam-live.jpg',
    tags: ['ELO RATING', 'SUPERMEMO SM-2', 'THPTQG 2026'],
  },
  {
    id: 'balancer',
    tab: { en: '03 BigInt Solver', vi: '03 Cân bằng BigInt' },
    code: 'gauss-bigint-solver.ts',
    headline: {
      en: 'Exact Linear-Algebra Equation Balancer & 118-Element 3D Table',
      vi: 'Giải thuật Khử Gauss BigInt & Bảng Tuần Hoàn 118 Nguyên Tố 3D',
    },
    desc: {
      en: 'Every chemical equation, molar mass, concentration, and pH value is verified mathematically via BigInt Gaussian elimination — paired with 3D Three.js Chemistry & 7 real-time 60fps Physics labs.',
      vi: 'Mọi phương trình hóa học, khối lượng mol, nồng độ và pH đều được kiểm chứng xác định bằng toán học BigInt — kèm Lab Hóa 3D Three.js và 7 mô phỏng Vật lý 60fps.',
    },
    image: '/images/elecai/light-balance.jpg',
    tags: ['BIGINT GAUSS', '118 IUPAC', '7 LABS 60FPS'],
  },
  {
    id: 'doc-studio',
    tab: { en: '04 Doc Studio', vi: '04 Doc Studio' },
    code: 'doc-to-podcast.ts',
    headline: {
      en: 'PDF & Word to Mindmaps, Flashcards & Podcasts',
      vi: 'Chuyển PDF & Word Thành Mindmap, Flashcard & Podcast',
    },
    desc: {
      en: 'Transforms raw study documents into structured revision kits for Grades 10–12 Physics, Chemistry, and Biology in seconds.',
      vi: 'Biến tài liệu học tập thô thành bộ sơ đồ tư duy, thẻ ghi nhớ và podcast ôn tập cho Lý – Hóa – Sinh 10, 11, 12 chỉ trong vài giây.',
    },
    image: '/images/elecai/light-docstudio-live.jpg',
    tags: ['PDF / WORD', 'AUTO FLASHCARDS', 'PODCAST'],
  },
  {
    id: 'proctor-omr',
    tab: { en: '05 Proctor & OMR', vi: '05 Giám sát & OMR' },
    code: 'useProctorCamera.js',
    headline: {
      en: 'MediaPipe Live Proctoring & 0.4s A4 OMR Grading',
      vi: 'Giám sát Thi MediaPipe Cục Bộ & Chấm Phiếu A4 0,4 Giây',
    },
    desc: {
      en: 'Teacher LMS: shuffle Word exams into 4 A4 codes in under 1 minute, run browser-side face/gaze proctoring every 600ms, and grade paper bubble sheets via camera.',
      vi: 'Phân hệ Giáo viên (LMS): trộn đề Word thành 4 mã A4 dưới 1 phút, giám sát khuôn mặt trực tiếp trên trình duyệt chu kỳ 600ms và chấm phiếu trắc nghiệm A4 qua camera.',
    },
    image: '/images/elecai/light-teacher-proctor.jpg',
    tags: ['MEDIAPIPE 600MS', '0.4S OMR', '4 A4 CODES < 1M'],
  },
]

export const ELECAI_DEEP_SPECS = {
  modes: [
    { en: 'Auto Adaptive', vi: 'Tự động thích ứng' },
    { en: 'Step-by-Step Solver', vi: 'Giải chi tiết từng bước' },
    { en: 'Socratic Hint (No Spoil)', vi: 'Gợi ý Socratic (không lộ đáp án)' },
    { en: 'Solution Checker', vi: 'Kiểm tra bài làm' },
    { en: 'Concept Review', vi: 'Ôn tập lý thuyết' },
    { en: 'Similar Drills Generator', vi: 'Tạo bài tập tương tự' },
  ],
  physicsLabs: [
    { en: 'Projectile Motion', vi: 'Chuyển động ném xiên' },
    { en: 'DC Circuit Builder', vi: 'Mạch điện một chiều DC' },
    { en: 'Geometric Optics & Lenses', vi: 'Thấu kính quang hình' },
    { en: '2D Wave Interference', vi: 'Giao thoa sóng 2D' },
    { en: '2D Classical Mechanics', vi: 'Cơ học 2D' },
    { en: 'RK4 Double Pendulum', vi: 'Con lắc kép RK4' },
    { en: 'Experimental Data Lab', vi: 'Phân tích số liệu thực nghiệm' },
  ],
}

export const ELECAI_VIDEOS: VideoPreviewItem[] = [
  {
    id: 'elec-yt-1',
    brand: 'ELEC AI Official',
    handle: '@ELECAI-idvn',
    title: {
      en: 'Word-to-4-Code A4 Shuffling & Live Proctoring for 30 Students',
      vi: 'Tạo đề từ File Word, đảo 4 mã A4 & Coi thi LIVE 30 học sinh',
    },
    meta: 'YOUTUBE HD · DEMO',
    thumbnail: '/images/brands/elec-yt-1.jpg',
    avatar: '/images/brand/elecai-icon-192.png',
    url: 'https://www.youtube.com/watch?v=3C_vBS3oePc',
    embedType: 'youtube',
    embedId: '3C_vBS3oePc',
    description: {
      en: 'End-to-end teacher workflow: import Word test, generate 4 randomized A4 codes, and monitor 30 live students via MediaPipe Vision.',
      vi: 'Quy trình thực tế cho giáo viên: nạp file Word, đảo 4 mã đề A4 và giám sát trực tiếp 30 học sinh bằng MediaPipe Vision.',
    },
  },
  {
    id: 'elec-yt-2',
    brand: 'ELEC AI Official',
    handle: '@ELECAI-idvn',
    title: {
      en: 'Automating Classroom Workflows in 60s with ELEC AI Agent',
      vi: 'Tự động hóa toàn bộ việc dạy học với ELEC AI Agent trong 60 giây',
    },
    meta: 'YOUTUBE HD · AGENT',
    thumbnail: '/images/brands/elec-yt-2.jpg',
    avatar: '/images/brand/elecai-icon-192.png',
    url: 'https://www.youtube.com/watch?v=MwWxAfQVPQE',
    embedType: 'youtube',
    embedId: 'MwWxAfQVPQE',
    description: {
      en: 'Live 60-second walkthrough of ELEC AI Agent automating lesson prep, test generation, and student grading.',
      vi: 'Trình diễn 60 giây sức mạnh tự động hóa của ELEC AI Agent trong soạn giảng, tạo đề và chấm bài.',
    },
  },
  {
    id: 'elec-yt-3',
    brand: 'ELEC AI Official',
    handle: '@ELECAI-idvn',
    title: {
      en: '3-Part GDPT 2018 Exam Mixing & Instant Print-Ready ZIP Export',
      vi: 'Trộn đề thi từ File Word chuẩn 3 phần GDPT 2018 & Xuất ZIP A4',
    },
    meta: 'YOUTUBE HD · AUTOEXAM',
    thumbnail: '/images/brands/elec-yt-3.jpg',
    avatar: '/images/brand/elecai-icon-192.png',
    url: 'https://www.youtube.com/watch?v=ng6c7RdvLqw',
    embedType: 'youtube',
    embedId: 'ng6c7RdvLqw',
    description: {
      en: 'Generating structured 3-part national standard exams directly from Word files with one-click ZIP packaging.',
      vi: 'Tạo đề chuẩn 3 phần mới trực tiếp từ file Word và xuất trọn bộ ZIP in A4 chỉ với một lần bấm.',
    },
  },
  {
    id: 'elec-yt-4',
    brand: 'ELEC AI Official',
    handle: '@ELECAI-idvn',
    title: {
      en: 'AI Exam Creation & Personalized Remedial Assignments',
      vi: 'AI tạo đề thi chuẩn THPT 2025 & Giao đề ôn phụ đạo cá nhân hóa',
    },
    meta: 'YOUTUBE HD · LMS',
    thumbnail: '/images/brands/elec-yt-4.jpg',
    avatar: '/images/brand/elecai-icon-192.png',
    url: 'https://www.youtube.com/watch?v=nzSoVddOf9s',
    embedType: 'youtube',
    embedId: 'nzSoVddOf9s',
    description: {
      en: 'Creating targeted follow-up drills automatically for students scoring below 5.0.',
      vi: 'Tự động sinh bài ôn tập phụ đạo riêng cho nhóm học sinh dưới 5.0 dựa trên phân tích lỗi sai.',
    },
  },
]

export const VIDEO_VAULT_CATEGORIES: { id: VideoCategory; label: BilingualText }[] = [
  { id: 'all', label: { en: 'Featured All', vi: 'Tất cả' } },
  { id: 'brands', label: { en: 'Enterprise & Brands', vi: 'Thương hiệu lớn' } },
  { id: 'mkt', label: { en: 'Marketing & Tech', vi: 'MKT & Công nghệ' } },
  { id: 'medical', label: { en: 'Doctors & Experts', vi: 'Bác sĩ & Chuyên gia' } },
  { id: 'lifestyle', label: { en: 'Travel, F&B & Lifestyle', vi: 'Du lịch, F&B & Đời sống' } },
  { id: 'cinema', label: { en: 'Short Films & Viral', vi: 'Phim ngắn & Viral' } },
]

export const BRAND_REEL_VIDEOS: VideoPreviewItem[] = [
  // ── ENTERPRISE & BRANDS ──────────────────────────────────────────────────
  {
    id: 'vcs-1',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: 'Viettel Cyber Security',
    brand: 'Viettel Cyber Security',
    handle: '@viettelsecurity',
    title: {
      en: 'Ting Ting +100M VND — Cyber Insider Podcast',
      vi: 'Ting Ting +100 Triệu, nhưng tiền đâu rồi? — Cyber Insider Podcast',
    },
    meta: 'TIKTOK · 9:16',
    thumbnail: '/images/tiktok/post-2-podcast.jpg',
    avatar: '/images/tiktok/avatar.jpg',
    url: 'https://www.tiktok.com/@viettelsecurity/video/7698305401363778817',
    embedType: 'tiktok',
    embedId: '7698305401363778817',
    description: {
      en: 'Short-form podcast cut for Viettel Cyber Security (@viettelsecurity) focused on sharp pacing and retention typography.',
      vi: 'Tập #CyberInsiderPodcast trên kênh TikTok chính thức của Viettel Cyber Security — nhịp dựng sắc gọn và phụ đề giữ chân người xem.',
    },
  },
  {
    id: 'haianh-1',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: '3. BR HẢI ANH',
    brand: 'Dong Phuc Hai Anh',
    handle: '@aolop.haianh',
    title: {
      en: 'Dong Phuc Hai Anh — Gen-Z Campaign Cut #13',
      vi: 'Đồng Phục Hải Anh — Chiến dịch Thương hiệu (VD13)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/brands/haianh-yt-2.jpg',
    avatar: '/images/brands/haianh-logo.png',
    avatarOnLight: true,
    url: 'https://drive.google.com/file/d/1E-OMFCFZxGzEaX8qLJJWytv5rpCXR7gH/view',
    embedType: 'drive',
    embedId: '1E-OMFCFZxGzEaX8qLJJWytv5rpCXR7gH',
    description: {
      en: 'Original edited master directly from Google Drive folder 3. BR HAI ANH — high-tempo Gen-Z fashion pacing and crisp transitions.',
      vi: 'Bản dựng master gốc từ thư mục 3. BR HẢI ANH — nhịp dựng thời trang Gen Z tốc độ cao & chuyển cảnh mượt.',
    },
  },
  {
    id: 'goldsun-1',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: '2. GOLDSUN',
    brand: 'Goldsun Media',
    handle: 'DRIVE · 2. GOLDSUN',
    title: {
      en: 'Goldsun — Commercial Brand Reel (Master 0428)',
      vi: 'Goldsun — Video Thương mại & Nhận diện (Master 0428)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/goldsun-0428.jpg',
    avatar: '/images/brands/goldsun-logo.svg',
    url: 'https://drive.google.com/file/d/1ckO1D_8KJg-tMuvlQK2cAohYk_ZMHft0/view',
    embedType: 'drive',
    embedId: '1ckO1D_8KJg-tMuvlQK2cAohYk_ZMHft0',
    description: {
      en: 'Commercial brand reel from folder 2. GOLDSUN featuring clean corporate motion graphics and punchy sound design.',
      vi: 'Sản phẩm video thương hiệu trong thư mục 2. GOLDSUN với đồ họa chuyển động sạch và âm thanh ấn tượng.',
    },
  },
  {
    id: 'vinmec-1',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: '6. BR VINMEC',
    brand: 'Vinmec Healthcare',
    handle: 'DRIVE · 6. BR VINMEC',
    title: {
      en: 'Vinmec — Healthcare Brand Communication Cut',
      vi: 'Vinmec — Video Truyền thông Thương hiệu Y tế (0402)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/vinmec-0402.jpg',
    avatar: '/images/brands/vinmec-logo.svg',
    url: 'https://drive.google.com/file/d/1o-AjcSuzoA7VQLy6wZmwQArrj9a541EK/view',
    embedType: 'drive',
    embedId: '1o-AjcSuzoA7VQLy6wZmwQArrj9a541EK',
    description: {
      en: 'High-trust healthcare editorial reel from folder 6. BR VINMEC — polished color balance and clean medical infographics.',
      vi: 'Video truyền thông y tế chuẩn chỉnh từ thư mục 6. BR VINMEC — màu sắc sáng sạch và bố cục chữ dễ theo dõi.',
    },
  },
  {
    id: 'buv-1',
    category: 'brands',
    aspect: 'landscape',
    folderLabel: 'BUV Official',
    brand: 'British University Vietnam',
    handle: '@buv_official',
    title: {
      en: 'BUV — Home of the Lionhearted',
      vi: 'Đại học Anh Quốc Việt Nam (BUV) — Home of the Lionhearted',
    },
    meta: 'YOUTUBE HD · 16:9',
    thumbnail: '/images/brands/buv-yt-1.jpg',
    avatar: '/images/brands/buv-logo.jpg',
    url: 'https://www.youtube.com/watch?v=C8wo00ZT69U',
    embedType: 'youtube',
    embedId: 'C8wo00ZT69U',
    description: {
      en: 'International campus storytelling and event visual production for British University Vietnam (@buv_official).',
      vi: 'Kể chuyện đời sống sinh viên & hình ảnh sự kiện chuẩn quốc tế cho British University Vietnam (@buv_official).',
    },
  },
  {
    id: 'fpt-brand-1',
    category: 'brands',
    aspect: 'landscape',
    folderLabel: 'FPT · Cinematic Film',
    brand: 'FPT',
    handle: 'DRIVE · FPT PROJECT',
    title: {
      en: 'FPT — Cinematic Brand & Campus Film Cut',
      vi: 'FPT — Phim Ngắn & Truyền Thông Thương Hiệu',
    },
    meta: 'DRIVE MASTER · 16:9',
    thumbnail: '/images/vault/film-fpt.jpg',
    avatar: '/images/brands/fpt-logo.svg',
    url: 'https://drive.google.com/file/d/1hSPk4SfP2QY8zVAO_7CgWPNB8vhcZsgD/view',
    embedType: 'drive',
    embedId: '1hSPk4SfP2QY8zVAO_7CgWPNB8vhcZsgD',
    description: {
      en: 'Cinematic storytelling cut for FPT featuring narrative pacing, sound layering, and clean visual rhythm.',
      vi: 'Sản phẩm quay dựng điện ảnh cho FPT với nhịp kể chuyện cuốn hút, xử lý âm thanh đa lớp và màu sắc sắc nét.',
    },
  },
  {
    id: 'classup-brand-1',
    category: 'brands',
    aspect: 'landscape',
    folderLabel: 'ClassUp · Brand Film',
    brand: 'ClassUp',
    handle: 'DRIVE · CLASSUP',
    title: {
      en: 'ClassUp — Creative Brand Concept Film',
      vi: 'ClassUp — Video Ý Tưởng & Truyền Thông Sáng Tạo',
    },
    meta: 'DRIVE MASTER · 16:9',
    thumbnail: '/images/vault/film-classup.jpg',
    avatar: '/images/brands/classup-logo.svg',
    url: 'https://drive.google.com/file/d/1jhEk100-kkhPigtym6OxMneHv--iEzPW/view',
    embedType: 'drive',
    embedId: '1jhEk100-kkhPigtym6OxMneHv--iEzPW',
    description: {
      en: 'Creative concept video production crafted for ClassUp with sharp pacing and modern editorial polish.',
      vi: 'Video sáng tạo dựng riêng cho ClassUp với nhịp cắt hiện đại và phong cách kể chuyện giàu cảm xúc.',
    },
  },
  {
    id: 'haianh-2',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: '3. BR HẢI ANH',
    brand: 'Dong Phuc Hai Anh',
    handle: '@aolop.haianh',
    title: {
      en: 'Dong Phuc Hai Anh — Viral Reels Cut (VD15)',
      vi: 'Đồng Phục Hải Anh — Bản Dựng Viral Reels (VD15)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/haianh-vd15.jpg',
    avatar: '/images/brands/haianh-logo.png',
    avatarOnLight: true,
    url: 'https://drive.google.com/file/d/12GBe9CdioCgF-DXMVI7lX8gfIODwU-jS/view',
    embedType: 'drive',
    embedId: '12GBe9CdioCgF-DXMVI7lX8gfIODwU-jS',
    description: {
      en: 'Original master edit from folder 3. BR HAI ANH — dynamic framing and fast rhythmic cuts.',
      vi: 'Bản dựng gốc từ thư mục 3. BR HẢI ANH — cắt dựng bắt nhịp và chuyển cảnh cuốn hút.',
    },
  },
  {
    id: 'vcs-2',
    category: 'brands',
    aspect: 'vertical',
    folderLabel: 'Viettel Cyber Security',
    brand: 'Viettel Cyber Security',
    handle: '@viettelsecurity',
    title: {
      en: '300B Balance Scam Alert — Cyber Insider Podcast',
      vi: 'Khoe số dư 300 tỷ? Cảnh báo chiêu trò lừa đảo tinh vi',
    },
    meta: 'TIKTOK · 9:16',
    thumbnail: '/images/tiktok/post-4-300ty.jpg',
    avatar: '/images/tiktok/avatar.jpg',
    url: 'https://www.tiktok.com/@viettelsecurity/video/7698299921887169800',
    embedType: 'tiktok',
    embedId: '7698299921887169800',
    description: {
      en: 'Anti-fraud cybersecurity short produced for Viettel Cyber Security’s official TikTok channel.',
      vi: 'Video ngắn cảnh báo an toàn thông tin trên kênh TikTok chính thức của Viettel Cyber Security.',
    },
  },

  // ── MARKETING & TECH ─────────────────────────────────────────────────────
  {
    id: 'mkt-1',
    category: 'mkt',
    aspect: 'landscape',
    folderLabel: '1. SP MKT',
    brand: 'Marketing Campaign',
    handle: 'DRIVE · 1. SP MKT',
    title: {
      en: 'Performance Marketing Master Cut (0417-3)',
      vi: 'Video Marketing Chuyển đổi — Master Cut (0417-3)',
    },
    meta: 'DRIVE MASTER · 16:9',
    thumbnail: '/images/vault/mkt-0417.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1jtRXSKIbX_SnSwt0GwmdGYnzN_86zuFx/view',
    embedType: 'drive',
    embedId: '1jtRXSKIbX_SnSwt0GwmdGYnzN_86zuFx',
    description: {
      en: 'Master commercial marketing edit from folder 1. SP MKT engineered for 3-second hook retention and visual clarity.',
      vi: 'Bản dựng marketing thương hiệu từ thư mục 1. SP MKT tối ưu hook 3 giây đầu và nhịp truyền tải rõ ràng.',
    },
  },
  {
    id: 'mkt-2',
    category: 'mkt',
    aspect: 'landscape',
    folderLabel: '1. SP MKT',
    brand: 'Marketing Campaign',
    handle: 'DRIVE · 1. SP MKT',
    title: {
      en: 'Commercial Motion & Product Spotlight (0508)',
      vi: 'Motion Thương mại & Tiêu điểm Sản phẩm (0508)',
    },
    meta: 'DRIVE MASTER · 16:9',
    thumbnail: '/images/vault/mkt-0508.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1Iyh2RZ6jDwSWAuUOG7VexIdAjMrnlOiq/view',
    embedType: 'drive',
    embedId: '1Iyh2RZ6jDwSWAuUOG7VexIdAjMrnlOiq',
    description: {
      en: 'Dynamic promotional video from 1. SP MKT with clean kinetic typography and structured CTA pacing.',
      vi: 'Video quảng bá sản phẩm trong kho 1. SP MKT kết hợp typography động sắc nét và nhịp dẫn dắt chuyển đổi.',
    },
  },
  {
    id: 'mkt-3',
    category: 'mkt',
    aspect: 'landscape',
    folderLabel: '1. SP MKT',
    brand: 'Marketing Campaign',
    handle: 'DRIVE · 1. SP MKT',
    title: {
      en: 'Brand Story Final Cut (Director Polish)',
      vi: 'Bản Dựng Hoàn Thiện Chiến dịch MKT (Final Cut)',
    },
    meta: 'DRIVE MASTER · 16:9',
    thumbnail: '/images/vault/mkt-fixxx.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1k6fq2p5c8kn_Sn2wTPIURNJPcR-ZvuLs/view',
    embedType: 'drive',
    embedId: '1k6fq2p5c8kn_Sn2wTPIURNJPcR-ZvuLs',
    description: {
      en: 'Polished final client delivery from folder 1. SP MKT with refined sound effects and color consistency.',
      vi: 'Bản giao khách hoàn chỉnh trong thư mục 1. SP MKT với thiết kế âm thanh và đồng bộ màu sắc chỉn chu.',
    },
  },
  {
    id: 'pc-1',
    category: 'mkt',
    aspect: 'vertical',
    folderLabel: '7. SP MÁY TÍNH',
    brand: 'PC & Hardware Channel',
    handle: 'DRIVE · 7. SP MÁY TÍNH',
    title: {
      en: 'PC Hardware & Setup Showcase — Cut #01',
      vi: 'Review PC & Công nghệ — Nhịp cắt tốc độ cao (#01)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/pc-0405.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1cqtDY627ggTakNZ2T53hacawyBy2wz5E/view',
    embedType: 'drive',
    embedId: '1cqtDY627ggTakNZ2T53hacawyBy2wz5E',
    description: {
      en: 'Selected from 10 tech/PC hardware shorts in folder 7. SP MÁY TÍNH — crisp spec callouts and punchy zoom transitions.',
      vi: 'Trích từ bộ 10 video công nghệ/máy tính trong thư mục 7. SP MÁY TÍNH — hiển thị thông số rõ nét và hiệu ứng zoom cuốn hút.',
    },
  },
  {
    id: 'pc-2',
    category: 'mkt',
    aspect: 'vertical',
    folderLabel: '7. SP MÁY TÍNH',
    brand: 'PC & Hardware Channel',
    handle: 'DRIVE · 7. SP MÁY TÍNH',
    title: {
      en: 'Tech Channel Retention Edit — Cut #02 (VD21)',
      vi: 'Kênh Công nghệ & Laptop — Dựng giữ chân (#02)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/pc-vd21.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1L_1yKhlZpxZ22lBzCWhL29SGSrWHlVAw/view',
    embedType: 'drive',
    embedId: '1L_1yKhlZpxZ22lBzCWhL29SGSrWHlVAw',
    description: {
      en: 'Fast-paced tech explainer edit from folder 7. SP MÁY TÍNH built for TikTok & Reels algorithm retention.',
      vi: 'Video công nghệ cắt dựng gọn nhịp từ kho 7. SP MÁY TÍNH tối ưu thời lượng xem trên TikTok & Reels.',
    },
  },
  {
    id: 'auto-1',
    category: 'mkt',
    aspect: 'vertical',
    folderLabel: '4. BR SỬA XE',
    brand: 'Automotive & Garage Brand',
    handle: 'DRIVE · 4. BR SỬA XE',
    title: {
      en: 'Automotive Service Brand Reel (0608)',
      vi: 'Thương hiệu Dịch vụ Xe — Video Chuyển đổi (0608)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/auto-0608.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1Wk0TmddvjoHImcvrlA2R0EEh_Til2Zu2/view',
    embedType: 'drive',
    embedId: '1Wk0TmddvjoHImcvrlA2R0EEh_Til2Zu2',
    description: {
      en: 'High-impact automotive brand short from folder 4. BR SỬA XE with snappy beat-synced cuts.',
      vi: 'Video xây kênh thương hiệu dịch vụ xe từ thư mục 4. BR SỬA XE với nhịp cắt dứt khoát.',
    },
  },

  // ── DOCTORS & EXPERTS ────────────────────────────────────────────────────
  {
    id: 'bs-retinol',
    category: 'medical',
    aspect: 'vertical',
    folderLabel: '8. SP BÁC SỸ / BS Hảo',
    brand: 'Dr. Hảo Dermatology',
    handle: 'DRIVE · BS HẢO (12 CLIPS)',
    title: {
      en: 'Dr. Hảo — Retinol Science Breakdown',
      vi: 'Bác sĩ Hảo — Giải mã Hoạt chất Retinol Chuẩn Khoa học',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/bs-retinol.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1W3lhVEJuEca1N1ug4VVFxciESDWt4bGf/view',
    embedType: 'drive',
    embedId: '1W3lhVEJuEca1N1ug4VVFxciESDWt4bGf',
    description: {
      en: 'Medical expert personal-branding cut from the 12-video Dr. Hảo dermatology series — clean visual illustrations & authoritative pacing.',
      vi: 'Trích từ series 12 video xây kênh chuyên gia da liễu BS Hảo — minh họa trực quan sạch đẹp, tăng độ uy tín chuyên môn.',
    },
  },
  {
    id: 'bs-mun-lung',
    category: 'medical',
    aspect: 'vertical',
    folderLabel: '8. SP BÁC SỸ / BS Hảo',
    brand: 'Dr. Hảo Dermatology',
    handle: 'DRIVE · BS HẢO (12 CLIPS)',
    title: {
      en: '7 Mistakes Preventing Back Acne Recovery',
      vi: '7 Sai lầm khiến mụn lưng mãi không khỏi — BS Hảo',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/bs-mun-lung.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1UdfoLRdhJFtQZVz68sy1jddvMqSt5xht/view',
    embedType: 'drive',
    embedId: '1UdfoLRdhJFtQZVz68sy1jddvMqSt5xht',
    description: {
      en: 'High-retention educational listicle edit with clear numbered chapters and medical B-roll overlays.',
      vi: 'Dựng dạng chia mục rõ ràng kèm B-roll minh họa giúp giữ chân người xem xuyên suốt video giáo dục da liễu.',
    },
  },
  {
    id: 'bs-retinal',
    category: 'medical',
    aspect: 'vertical',
    folderLabel: '8. SP BÁC SỸ / BS Hảo',
    brand: 'Dr. Hảo Dermatology',
    handle: 'DRIVE · BS HẢO (12 CLIPS)',
    title: {
      en: '30 Seconds Exposing Retinal Truths',
      vi: '30 Giây Bóc Trần Sự Thật Về Retinal — BS Hảo',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/bs-retinal-30s.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1AeETsAjmBHPTgIJ3gE1bSyMFyLxPzTBl/view',
    embedType: 'drive',
    embedId: '1AeETsAjmBHPTgIJ3gE1bSyMFyLxPzTBl',
    description: {
      en: 'Tight 30-second high-hook skincare debunk short from folder 8. SP BÁC SỸ.',
      vi: 'Video 30 giây mở đầu sắc bén, nhịp cắt nhanh gọn trong chuỗi xây kênh chuyên gia 8. SP BÁC SỸ.',
    },
  },
  {
    id: 'bs-oanh',
    category: 'medical',
    aspect: 'vertical',
    folderLabel: '8. SP BÁC SỸ / Bác Oanh',
    brand: 'Medical Experts Series',
    handle: 'DRIVE · 8. SP BÁC SỸ',
    title: {
      en: 'Dr. Oanh — Health Advisory Episode (KB 5.1)',
      vi: 'Bác sĩ Oanh — Tư vấn Sức khỏe Chuyên sâu (KB 5.1)',
    },
    meta: 'DRIVE MASTER · 9:16',
    thumbnail: '/images/vault/bs-oanh.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1I_qbqOBX06hI0lROoGxtg0Vuh0KWSPWx/view',
    embedType: 'drive',
    embedId: '1I_qbqOBX06hI0lROoGxtg0Vuh0KWSPWx',
    description: {
      en: 'Trusted health advisory short edited for clean audio clarity and effortless viewer comprehension.',
      vi: 'Video chuyên gia y tế xử lý âm thanh trong trẻo và chèn điểm nhấn kiến thức rõ ràng.',
    },
  },

  // ── TRAVEL, F&B & LIFESTYLE ──────────────────────────────────────────────
  {
    id: 'travel-caobang',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: '10. Video du lịch',
    brand: 'Vietnam Travel Cinematic',
    handle: 'DRIVE · 10. DU LỊCH',
    title: {
      en: 'Cao Bằng — Northern Highlands Travel Film',
      vi: 'Du lịch Cao Bằng — Thước Phim Thiên Nhiên Điện Ảnh',
    },
    meta: 'DRIVE MASTER · TRAVEL',
    thumbnail: '/images/vault/travel-caobang.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1KxB50z7PE68n9Gq6_Pbe0nrh56DHDUss/view',
    embedType: 'drive',
    embedId: '1KxB50z7PE68n9Gq6_Pbe0nrh56DHDUss',
    description: {
      en: 'Cinematic landscape grading and music-synced travel montage from folder 10. Video du lịch.',
      vi: 'Dựng màu thiên nhiên điện ảnh và chuyển cảnh ăn khớp giai điệu từ thư mục 10. Video du lịch.',
    },
  },
  {
    id: 'travel-coto',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: '10. Video du lịch',
    brand: 'Vietnam Travel Cinematic',
    handle: 'DRIVE · 10. DU LỊCH',
    title: {
      en: 'Cô Tô Island — Summer Escape Reel',
      vi: 'Đảo Cô Tô — Travel Reel Mùa Hè Rực Rỡ',
    },
    meta: 'DRIVE MASTER · TRAVEL',
    thumbnail: '/images/vault/travel-coto.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1vXCkvn3Cx51Eb32ytJBlzAP9WjBtZ1VU/view',
    embedType: 'drive',
    embedId: '1vXCkvn3Cx51Eb32ytJBlzAP9WjBtZ1VU',
    description: {
      en: 'Vibrant island travel highlight reel edited with smooth speed-ramps and crisp ocean tones.',
      vi: 'Thước phim biển đảo với hiệu ứng speed-ramp mượt mà và gam màu trong trẻo.',
    },
  },
  {
    id: 'travel-mientrung',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: '10. Video du lịch',
    brand: 'Central Vietnam Tour',
    handle: 'DRIVE · 10. DU LỊCH',
    title: {
      en: 'Central Vietnam Paradise Tour Highlight',
      vi: 'Tour Thiên Đường Miền Trung — Highlight Du lịch',
    },
    meta: 'DRIVE MASTER · TRAVEL',
    thumbnail: '/images/vault/travel-mientrung.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1w50m5wl4KLLWHsKXJVi3p3x3wZFOOIZ7/view',
    embedType: 'drive',
    embedId: '1w50m5wl4KLLWHsKXJVi3p3x3wZFOOIZ7',
    description: {
      en: 'Full commercial tour promo cut with custom thumbnail design and energetic destination pacing.',
      vi: 'Video quảng bá tour du lịch trọn gói với nhịp dựng cuốn hút và thiết kế đồng bộ.',
    },
  },
  {
    id: 'cafe-1',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: 'QUÁN CÀ PHÊ',
    brand: 'Coffee & F&B Aesthetic',
    handle: 'DRIVE · QUÁN CÀ PHÊ',
    title: {
      en: 'Specialty Coffee Shop — Mood & Atmosphere Reel',
      vi: 'Quán Cà Phê — Video Không gian & Trải nghiệm F&B',
    },
    meta: 'DRIVE MASTER · F&B',
    thumbnail: '/images/vault/cafe-0616.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1N-2IHUboQOg29UoLKX-yFfpmq-rOEGm0/view',
    embedType: 'drive',
    embedId: '1N-2IHUboQOg29UoLKX-yFfpmq-rOEGm0',
    description: {
      en: 'Warm aesthetic F&B reel from folder QUÁN CÀ PHÊ crafted for local discovery & cafe ambiance.',
      vi: 'Thước phim F&B giàu cảm xúc từ kho QUÁN CÀ PHÊ tôn lên ánh sáng và không gian thưởng thức.',
    },
  },
  {
    id: 'gym-1',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: '5. VD GYM',
    brand: 'Fitness & Gym Studio',
    handle: 'DRIVE · 5. VD GYM',
    title: {
      en: 'High-Intensity Gym & Fitness Promo Cut',
      vi: 'Fitness & Gym — Video Năng lượng & Tốc độ (GYM)',
    },
    meta: 'DRIVE MASTER · FITNESS',
    thumbnail: '/images/vault/gym-reel.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1G7kHsHcNtdGtwlRNcBPC0oEPTxOUKBzg/view',
    embedType: 'drive',
    embedId: '1G7kHsHcNtdGtwlRNcBPC0oEPTxOUKBzg',
    description: {
      en: 'Adrenaline-driven gym edit with hard beat-drops, speed ramping, and crisp motion blur.',
      vi: 'Bản dựng thể hình bùng nổ kết hợp cắt khớp beat mạnh và hiệu ứng chuyển tốc ấn tượng.',
    },
  },
  {
    id: 'tattoo-1',
    category: 'lifestyle',
    aspect: 'vertical',
    folderLabel: '9. VIDEO XĂM',
    brand: 'Tattoo Art Studio',
    handle: 'DRIVE · 9. VIDEO XĂM (7 CLIPS)',
    title: {
      en: 'First-Time Tattoo — Visual Storytelling Cut',
      vi: 'Mới Xăm Lần Đầu — Series Studio Nghệ Thuật (7 Clips)',
    },
    meta: 'DRIVE MASTER · STUDIO',
    thumbnail: '/images/vault/tattoo-first.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1Rc8rdC826liwXfOjc3h5hPM1Q0ZJnTIy/view',
    embedType: 'drive',
    embedId: '1Rc8rdC826liwXfOjc3h5hPM1Q0ZJnTIy',
    description: {
      en: 'Selected from 7 studio reels in folder 9. VIDEO XĂM — high-contrast moody grading and sharp detail close-ups.',
      vi: 'Trích từ bộ 7 video trong thư mục 9. VIDEO XĂM với tông màu tương phản cá tính và cận cảnh sắc nét.',
    },
  },

  // ── SHORT FILMS & CREATIVE ───────────────────────────────────────────────
  {
    id: 'film-fpt',
    category: 'cinema',
    aspect: 'landscape',
    folderLabel: '12. Phim ngắn Duy TK',
    brand: 'Duy TK Filmmaking',
    handle: 'DRIVE · 12. PHIM NGẮN',
    title: {
      en: 'FPT Campus — Cinematic Short Film Cut',
      vi: 'Phim ngắn FPT — Kể chuyện & Quay dựng Điện ảnh',
    },
    meta: 'DRIVE MASTER · FILM',
    thumbnail: '/images/vault/film-fpt.jpg',
    avatar: '/images/portrait/duy-studio-sunglasses.jpg',
    url: 'https://drive.google.com/file/d/1hSPk4SfP2QY8zVAO_7CgWPNB8vhcZsgD/view',
    embedType: 'drive',
    embedId: '1hSPk4SfP2QY8zVAO_7CgWPNB8vhcZsgD',
    description: {
      en: 'Personal narrative filmmaking project showcasing dramatic pacing, atmosphere, and sound layering.',
      vi: 'Dự án phim ngắn cá nhân của Duy TK thể hiện tư duy kể chuyện, nhịp cảm xúc và xử lý âm thanh đa lớp.',
    },
  },
  {
    id: 'film-classup',
    category: 'cinema',
    aspect: 'landscape',
    folderLabel: '12. Phim ngắn Duy TK',
    brand: 'Duy TK Filmmaking',
    handle: 'DRIVE · 12. PHIM NGẮN',
    title: {
      en: 'CLASSUP — Creative Concept Film',
      vi: 'CLASSUP — Phim Ngắn Ý Tưởng Sáng Tạo',
    },
    meta: 'DRIVE MASTER · FILM',
    thumbnail: '/images/vault/film-classup.jpg',
    avatar: '/images/portrait/duy-studio-sunglasses.jpg',
    url: 'https://drive.google.com/file/d/1jhEk100-kkhPigtym6OxMneHv--iEzPW/view',
    embedType: 'drive',
    embedId: '1jhEk100-kkhPigtym6OxMneHv--iEzPW',
    description: {
      en: 'Creative storytelling production from Duy TK’s filmmaking archive.',
      vi: 'Sản phẩm dựng phim sáng tạo trong bộ sưu tập phim ngắn của Duy TK.',
    },
  },
  {
    id: 'viral-2h',
    category: 'cinema',
    aspect: 'vertical',
    folderLabel: 'Video Vui nhộn',
    brand: 'Viral Comedy & Office',
    handle: 'DRIVE · VIRAL COMEDY',
    title: {
      en: 'Up Till 2 AM Writing Proposals — Viral Skit',
      vi: 'Đêm qua thức đến 2h sáng soạn tờ trình — Viral Skit',
    },
    meta: 'DRIVE MASTER · VIRAL',
    thumbnail: '/images/vault/viral-2h-sang.jpg',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/file/d/1Wb7m72LdXabI4N9zhUnnYoHZokfi58lL/view',
    embedType: 'drive',
    embedId: '1Wb7m72LdXabI4N9zhUnnYoHZokfi58lL',
    description: {
      en: 'Relatable comedic timing edit with punchy meme SFX and expressive subtitle design.',
      vi: 'Video hài hước bắt trend công sở với nhịp cắt chớp nhoáng, SFX chuẩn timing và phụ đề giàu biểu cảm.',
    },
  },
  {
    id: 'creative-tudo',
    category: 'cinema',
    aspect: 'vertical',
    folderLabel: 'Những vd bên ngoài',
    brand: 'Freelance Creative',
    handle: 'DRIVE · FREELANCE',
    title: {
      en: 'Freestyle Experimental Motion Edit',
      vi: 'Video Tự Do — Dựng Sáng Tạo & Hiệu Ứng Thị Giác',
    },
    meta: 'DRIVE MASTER · CREATIVE',
    thumbnail: '/images/vault/creative-tudo.jpg',
    avatar: '/images/portrait/duy-studio-sunglasses.jpg',
    url: 'https://drive.google.com/file/d/1jm26qyngP-yZRxbFHXrgyE2B22ipS896/view',
    embedType: 'drive',
    embedId: '1jm26qyngP-yZRxbFHXrgyE2B22ipS896',
    description: {
      en: 'Freestyle motion graphics & visual rhythm showcase from external freelance productions.',
      vi: 'Bản dựng sáng tạo tự do phô diễn nhịp chuyển cảnh và hiệu ứng đồ họa chuyển động.',
    },
  },
]

export const BRAND_ROSTER = [
  {
    name: 'Viettel Cyber Security',
    handle: '@viettelsecurity',
    role: { en: 'Cyber Insider Podcast & Short-Form', vi: 'Podcast #CyberInsider & Video ngắn' },
    stat: '120.2K Pinned Views',
    avatar: '/images/tiktok/avatar.jpg',
    url: 'https://www.tiktok.com/@viettelsecurity',
  },
  {
    name: 'Vinmec Healthcare',
    handle: 'DRIVE · 6. BR VINMEC',
    role: { en: 'Healthcare Brand Communication', vi: 'Truyền thông Thương hiệu Y tế' },
    stat: 'BR Vinmec Archive',
    avatar: '/images/brands/vinmec-logo.svg',
    url: 'https://drive.google.com/drive/folders/1VQGXI_PnPhxQVuNxU829tfCB9e_OUflu',
  },
  {
    name: 'Goldsun Media',
    handle: 'DRIVE · 2. GOLDSUN',
    role: { en: 'Commercial Motion & Brand Reels', vi: 'Video Thương mại & Motion Brand' },
    stat: 'Goldsun Archive',
    avatar: '/images/brands/goldsun-logo.svg',
    url: 'https://drive.google.com/drive/folders/1F9ggiWskKBhI1Cvve8Qc8z7kmSRifLaF',
  },
  {
    name: 'FPT',
    handle: 'DRIVE · FPT FILM',
    role: { en: 'Cinematic Brand & Narrative Cut', vi: 'Phim Ngắn & Truyền thông FPT' },
    stat: 'Master Film Cut',
    avatar: '/images/brands/fpt-logo.svg',
    url: 'https://drive.google.com/file/d/1hSPk4SfP2QY8zVAO_7CgWPNB8vhcZsgD/view',
  },
  {
    name: 'ClassUp',
    handle: 'DRIVE · CLASSUP',
    role: { en: 'Creative Concept & EdTech Film', vi: 'Video Ý tưởng & EdTech Sáng tạo' },
    stat: 'Concept Master',
    avatar: '/images/brands/classup-logo.svg',
    url: 'https://drive.google.com/file/d/1jhEk100-kkhPigtym6OxMneHv--iEzPW/view',
  },
  {
    name: 'British University Vietnam',
    handle: '@buv_official',
    role: { en: 'Campus Storytelling & Motion', vi: 'Nội dung Campus & Motion quốc tế' },
    stat: 'Official Channel',
    avatar: '/images/brands/buv-logo.jpg',
    url: 'https://www.tiktok.com/@buv_official',
  },
  {
    name: 'Dong Phuc Hai Anh',
    handle: '@aolop.haianh',
    role: { en: 'Commercial Reels & Gen-Z Cuts', vi: 'Reels Thương hiệu & Trend Gen Z' },
    stat: 'BR Hai Anh Archive',
    avatar: '/images/brands/haianh-logo.png',
    avatarOnLight: true,
    url: 'https://www.tiktok.com/@aolop.haianh',
  },
  {
    name: '122+ TikTok Channels',
    handle: 'TK MEDIA · 1,000+ CUTS',
    role: { en: 'Full 16-Folder Master Drive Vault', vi: 'Trọn bộ 16 Thư mục Master Drive' },
    stat: '58 Master Files',
    avatar: '/images/brand/tk-crown-white.png',
    url: 'https://drive.google.com/drive/folders/12dQzwYAWYsSr9sdESgtBj5CeMYqKpUjM',
  },
]

export const DRIVE_CLIENT_FOLDERS = [
  { name: '01 · SP MKT', count: 5, url: 'https://drive.google.com/drive/folders/14IX0cp-OuYW8fi4GYHWxAVbalA2sD67C' },
  { name: '02 · GOLDSUN', count: 1, url: 'https://drive.google.com/drive/folders/1F9ggiWskKBhI1Cvve8Qc8z7kmSRifLaF' },
  { name: '03 · BR HẢI ANH', count: 2, url: 'https://drive.google.com/drive/folders/1HKQ7Zvl41PvXXRHrKHQbt_VCrpGu4kUZ' },
  { name: '04 · BR SỬA XE', count: 2, url: 'https://drive.google.com/drive/folders/1RQMChaowypEAUApdxdtQjjRj0zQL2r5Z' },
  { name: '05 · VD GYM', count: 1, url: 'https://drive.google.com/drive/folders/19mRZ3AMoKI4rim4rjrTWZaKxOj259dHr' },
  { name: '06 · BR VINMEC', count: 1, url: 'https://drive.google.com/drive/folders/1VQGXI_PnPhxQVuNxU829tfCB9e_OUflu' },
  { name: '07 · SP MÁY TÍNH', count: 10, url: 'https://drive.google.com/drive/folders/1707_FPT2e6PzLcpgQkt9xKaUhFpWLc0g' },
  { name: '08 · SP BÁC SỸ', count: 14, url: 'https://drive.google.com/drive/folders/1bkMhD6KXusj2v5dFh9qLq6DapHBbLQYj' },
  { name: '09 · VIDEO XĂM', count: 7, url: 'https://drive.google.com/drive/folders/1j2O5_4Eh96rxoW587G0vdHJiypAabnPy' },
  { name: '10 · DU LỊCH', count: 4, url: 'https://drive.google.com/drive/folders/1Qk5zB6F6E3SBJdeOsu62IhWTsdT_3-gI' },
  { name: '11 · ĐỒ ĂN / F&B', count: 1, url: 'https://drive.google.com/drive/folders/1LyxgwDguTeHzRhg1IcQmPz64qtKyOLyA' },
  { name: '12 · PHIM NGẮN', count: 3, url: 'https://drive.google.com/drive/folders/1uLvWw9xSrksc2Efvz9UVF1cnMJE4WKaa' },
  { name: '13 · QUÁN CÀ PHÊ', count: 2, url: 'https://drive.google.com/drive/folders/164hi6P1J6RruggTSfGM6NBmPtHjOvr6W' },
  { name: '14 · VIRAL / VUI NHỘN', count: 2, url: 'https://drive.google.com/drive/folders/1_Sy4aLphc8Qos2-t0UHaIrqZ43IbeBur' },
  { name: '15 · FREELANCE', count: 3, url: 'https://drive.google.com/drive/folders/1r8kpe8WIiLDQdWv1wKWUpzKuVwhgfBdL' },
]

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'edu-startup',
    index: '01',
    source: 'thptdongthuyanh.hungyen.edu.vn · HYTV',
    badge: { en: 'OFFICIAL .EDU.VN & TV', vi: 'CỔNG GD&ĐT .EDU.VN & HYTV' },
    date: '30/11/2026',
    title: {
      en: 'Dong Thuy Anh High School Wins 3rd Prize at 2026 Hung Yen Startup Ideas Competition — Featuring HYTV Interview',
      vi: 'Trường THPT Đông Thuỵ Anh đạt Giải Ba Cuộc thi Học sinh phổ thông với ý tưởng khởi nghiệp tỉnh Hưng Yên năm 2026',
    },
    excerpt: {
      en: 'Official portal report recognizing the Elec AI team (Nguyen The Duy, Pham Quang Duc, Vu Thi Minh Thu — 11A7 & Nguyen Bui Minh Nguyet — 10A1; advisor Ms. Nguyen Thi Thanh Ha), featuring Hung Yen Television (HYTV) interviewing Nguyen The Duy at the exhibition booth.',
      vi: 'Ghi nhận chính thức thành tích Giải Ba cấp tỉnh ngày 27/11/2026 của đội dự án Elec AI (Nguyễn Thế Duy, Phạm Quang Đức, Vũ Thị Minh Thư lớp 11A7 và Nguyễn Bùi Minh Nguyệt lớp 10A1; GVHD: cô Nguyễn Thị Thanh Hà), kèm hình ảnh Nguyễn Thế Duy trả lời phỏng vấn Đài Truyền hình Hưng Yên (HYTV).',
    },
    url: 'https://thptdongthuyanh.hungyen.edu.vn/thong-bao/thong-bao-pho-bien/truong-thpt-dong-thuy-anh-dat-giai-ba-cuoc-thi-hoc-sinh-pho-thong-voi-y-tuong-khoi-nghiep-tinh-hung-yen-nam-2026.html',
    actionLabel: { en: 'READ .EDU.VN REPORT', vi: 'ĐỌC BÀI TRÊN .EDU.VN' },
    featured: true,
  },
  {
    id: 'edu-teachers',
    index: '02',
    source: 'thptdongthuyanh.hungyen.edu.vn',
    badge: { en: 'FACULTY AI DEMO · .EDU.VN', vi: 'CHUYÊN MÔN GD&ĐT · .EDU.VN' },
    date: '30/11/2026',
    title: {
      en: 'Natural Sciences Faculty Advances AI in Teaching — Live ELEC AI Operational Demo Before 21 Teachers',
      vi: 'Tổ Khoa học tự nhiên đẩy mạnh ứng dụng trí tuệ nhân tạo (AI) trong dạy học — Vận hành trực tiếp ELEC AI',
    },
    excerpt: {
      en: 'Coverage of the Nov 30, 2026 faculty seminar with 21 Physics, Chemistry, Biology & Technology teachers — highlighting Nguyen The Duy’s live presentation and real-time testing of ELEC AI for guided problem-solving and personalized self-study.',
      vi: 'Tường thuật buổi sinh hoạt chuyên môn chiều 30/11/2026 của 21 giáo viên Lý, Hóa, Sinh, Công nghệ — nổi bật phần thuyết trình và vận hành thử nghiệm trực tiếp ELEC AI của nhóm tác giả Nguyễn Thế Duy.',
    },
    url: 'https://thptdongthuyanh.hungyen.edu.vn/thong-bao/thong-bao-pho-bien/truong-thpt-dong-thuy-anh-to-khoa-hoc-tu-nhien-day-manh-ung-dung-tri-tue-nhan-tao-ai-trong-day-hoc.html',
    actionLabel: { en: 'READ FACULTY COVERAGE', vi: 'ĐỌC BÀI CHUYÊN MÔN' },
    featured: true,
  },
  {
    id: 'zenodo-cern',
    index: '03',
    source: 'Zenodo (CERN)',
    badge: { en: 'SCHOLARLY DOI', vi: 'ẤN PHẨM HỌC THUẬT DOI' },
    date: '2026',
    title: {
      en: 'ELEC Science AI: A Tool-Verified Neuro-Symbolic AI Assistant and Online Assessment Platform for Secondary Natural Sciences',
      vi: 'Ấn phẩm học thuật Zenodo (CERN) — Mã định danh quốc tế DOI 10.5281/zenodo.24627147',
    },
    excerpt: {
      en: 'Permanently archived scholarly technical paper at CERN’s Zenodo repository documenting the Hybrid Neuro-Symbolic architecture, BigInt Gaussian verification, and browser-side exam integrity.',
      vi: 'Ấn phẩm khoa học được lưu trữ vĩnh viễn tại kho lưu trữ Zenodo (CERN) với mã DOI quốc tế 10.5281/zenodo.24627147, công bố kiến trúc Hybrid Neuro-Symbolic của ELEC Science AI.',
    },
    url: 'https://doi.org/10.5281/zenodo.24627147',
    actionLabel: { en: 'VIEW ZENODO DOI', vi: 'XEM MÃ DOI ZENODO' },
  },
  {
    id: 'viblo-tech',
    index: '04',
    source: 'Viblo Asia',
    badge: { en: 'ENGINEERING ARTICLE', vi: 'BÀI KỸ THUẬT CHUYÊN SÂU' },
    date: '2026',
    title: {
      en: 'Hybrid Neuro-Symbolic Architecture in ELEC Science AI: Solving Arithmetic Hallucinations of LLMs for Physics, Chemistry & Biology',
      vi: 'Kiến trúc Hybrid Neuro-Symbolic trong ELEC Science AI: Giải bài toán chống ảo giác số học của LLM cho Lý – Hóa – Sinh',
    },
    excerpt: {
      en: 'Deep technical engineering breakdown published on Viblo detailing deterministic post-verification against LLM math errors in high school STEM.',
      vi: 'Bài viết kỹ thuật chuyên sâu trên Viblo phân tích cách kết hợp LLM đa phương thức với bộ giải xác định để loại bỏ ảo giác số học trong Khoa học Tự nhiên.',
    },
    url: PROFILE.links.viblo,
    actionLabel: { en: 'READ ON VIBLO', vi: 'ĐỌC TRÊN VIBLO' },
  },
  {
    id: 'wikipedia-vi',
    index: '05',
    source: 'Wikipedia Tiếng Việt',
    badge: { en: 'ENCYCLOPEDIA', vi: 'BÁCH KHOA TOÀN THƯ' },
    date: '2026',
    title: {
      en: 'ELEC Science AI — Vietnamese Wikipedia Encyclopedia Entry',
      vi: 'ELEC Science AI — Trang Bách khoa Toàn thư Wikipedia Tiếng Việt',
    },
    excerpt: {
      en: 'Public encyclopedia documentation covering origin, release history (Sep 1, 2025), 6 pedagogical modes, 7 virtual physics labs, and 9 verified citations.',
      vi: 'Hồ sơ bách khoa công khai ghi nhận tác giả Nguyễn Thế Duy, lịch sử phát hành (01/09/2025), 6 chế độ sư phạm, 7 thí nghiệm vật lý ảo và 9 nguồn trích dẫn.',
    },
    url: PROFILE.links.wikipedia,
    actionLabel: { en: 'OPEN WIKIPEDIA', vi: 'MỞ WIKIPEDIA' },
  },
  {
    id: 'product-hunt',
    index: '06',
    source: 'Product Hunt',
    badge: { en: 'GLOBAL LAUNCH', vi: 'RA MẮT QUỐC TẾ' },
    date: '2026',
    title: {
      en: 'ELEC Science AI — Official Product Hunt Launch Profile',
      vi: 'ELEC Science AI — Hồ sơ Sản phẩm trên Product Hunt',
    },
    excerpt: {
      en: 'International product launch page showcasing ELEC Science AI to the global builder & EdTech community.',
      vi: 'Trang giới thiệu sản phẩm quốc tế đưa nền tảng EdTech do học sinh Việt Nam phát triển tới cộng đồng công nghệ toàn cầu.',
    },
    url: PROFILE.links.productHunt,
    actionLabel: { en: 'VIEW PRODUCT HUNT', vi: 'XEM PRODUCT HUNT' },
  },
]

export const FIELD_GALLERY_PHOTOS = [
  {
    src: '/images/events/hytv-interview.jpg',
    tag: 'HYTV BROADCAST',
    title: { en: 'Hung Yen Television (HYTV) Interview', vi: 'Phỏng vấn Đài PT&TH Hưng Yên (HYTV)' },
  },
  {
    src: '/images/events/vex-robotics-arena-2024.jpg',
    tag: 'VEX ROBOTICS 2024',
    title: { en: 'Team 3617A — National Arena Field', vi: 'Team 3617A trên sa bàn Quốc gia' },
  },
  {
    src: '/images/portrait/duy-khkt-team-camera.jpg',
    tag: 'KHKT 2ND PRIZE',
    title: { en: 'Provincial KHKT 2026–2027 Team', vi: 'Đội thi Giải Nhì KHKT Cấp Tỉnh' },
  },
  {
    src: '/images/events/presenting-module3-mediapipe.jpg',
    tag: 'LIVE TECH PITCH',
    title: { en: 'Module 3: MediaPipe & SuperMemo SM-2', vi: 'Thuyết trình Module 3: MediaPipe & SRS' },
  },
  {
    src: '/images/events/judging-pitch.jpg',
    tag: 'JUDGING PANEL',
    title: { en: 'Defending ELEC AI Before Provincial Judges', vi: 'Bảo vệ ELEC AI trước Ban Giám Khảo' },
  },
  {
    src: '/images/events/elecai-booth.jpg',
    tag: 'EXHIBITION BOOTH',
    title: { en: 'ELEC Science AI Live Demo Booth', vi: 'Gian hàng trải nghiệm ELEC Science AI' },
  },
  {
    src: '/images/events/team-stage-2026.jpg',
    tag: 'AWARD STAGE',
    title: { en: '2026 Startup Award Ceremony Stage', vi: 'Sân khấu trao giải Khởi nghiệp 2026' },
  },
  {
    src: '/images/portrait/duy-night-harbor.png',
    tag: 'DUY TK · 2026',
    title: { en: 'Off-Screen Moments — Duy TK', vi: 'Khoảnh khắc đời thường — Duy TK' },
  },
]

export const AWARDS_LIST = [
  {
    index: '01',
    rank: { en: '2ND PRIZE · PROVINCIAL', vi: 'GIẢI NHÌ · CẤP TỈNH' },
    date: 'DEC 13, 2026',
    title: {
      en: 'Hung Yen Science & Engineering Fair (KHKT 2026–2027)',
      vi: 'Cuộc thi Nghiên cứu Khoa học, Kỹ thuật (KHKT) 2026–2027',
    },
    org: {
      en: 'Hung Yen Department of Education & Training',
      vi: 'Sở Giáo dục và Đào tạo Hưng Yên',
    },
    summary: {
      en: 'Awarded for ELEC Science AI with teammate Nguyen Bui Nguyet Minh under advisor Ms. Nguyen Thi Thanh Ha.',
      vi: 'Trao cho dự án ELEC Science AI cùng đồng đội Nguyễn Bùi Nguyệt Minh, dưới sự hướng dẫn của cô Nguyễn Thị Thanh Hà.',
    },
    cert: '/images/awards/cert-giai-nhi-khkt-2026.jpg',
    photo: '/images/portrait/duy-khkt-team-camera.jpg',
  },
  {
    index: '02',
    rank: { en: '3RD PRIZE · PROVINCIAL', vi: 'GIẢI BA · CẤP TỈNH' },
    date: 'NOV 27, 2026',
    title: {
      en: 'High School Startup Ideas Competition 2026',
      vi: 'Học sinh Phổ thông với Ý tưởng Khởi nghiệp 2026',
    },
    org: {
      en: 'Hung Yen DOET · Featured on HYTV Television',
      vi: 'Sở GD&ĐT Hưng Yên · Phỏng vấn Đài Truyền hình HYTV',
    },
    summary: {
      en: 'Recognized for Elec AI Chemistry Assistant, televised by Hung Yen TV and live-tested before 21 science teachers.',
      vi: 'Ghi nhận phần mềm trợ lý học tập số môn Hóa học Elec AI, lên sóng HYTV và vận hành kiểm thử trước 21 giáo viên KHTN.',
    },
    cert: '/images/awards/cert-giai-ba-khoi-nghiep-2026.jpg',
    photo: '/images/events/hytv-interview.jpg',
  },
  {
    index: '03',
    rank: { en: '1ST PLACE · VEXCODE', vi: 'GIẢI NHẤT · VEXCODE' },
    date: 'JAN 20–21, 2024',
    title: {
      en: 'Vietnam VEX Robotics National Championship 2024',
      vi: 'Giải Vô địch Quốc gia VEX Robotics Việt Nam 2024',
    },
    org: {
      en: 'NIC · HUST · American Spaces · STEAM for Vietnam',
      vi: 'NIC · ĐH Bách khoa Hà Nội · American Spaces · STEAM for Vietnam',
    },
    summary: {
      en: 'Team 3617A — Bien Vo Cuc. Programmed and competed live on the national robotics field.',
      vi: 'Đội tuyển Team 3617A — Biển Vô Cực. Trực tiếp lập trình và điều khiển robot thi đấu trên sa bàn toàn quốc.',
    },
    cert: '/images/awards/cert-vex-robotics-2024.jpg',
    photo: '/images/events/vex-robotics-arena-2024.jpg',
  },
]

export const ENTITY_FAQ: { q: BilingualText; a: BilingualText }[] = [
  {
    q: {
      en: 'Who is Nguyen The Duy (Duy TK)?',
      vi: 'Nguyễn Thế Duy (Duy TK) là ai?',
    },
    a: {
      en: 'Nguyen The Duy (professionally known as Duy TK / Tk Media, born 2010 in Thai Binh, Vietnam) is a Class 11A7 student at Dong Thuy Anh High School, Founder & Lead Developer of PhotobothNe™ (350,000+ users) and ELEC Science AI (elecai.id.vn — 30,000+ users & 1,000+ teachers), and a commercial Video Editor behind 122+ TikTok channels and 1,000+ delivered videos.',
      vi: 'Nguyễn Thế Duy (nghệ danh Duy TK / Tk Media, sinh năm 2010 tại Thái Bình) là học sinh lớp 11A7 Trường THPT Đông Thụy Anh, Nhà sáng lập & Kỹ sư phát triển chính nền tảng PhotobothNe™ (hơn 350.000 người dùng) và ELEC Science AI (elecai.id.vn — hơn 30.000 người dùng & 1.000+ giáo viên), đồng thời là Video Editor chuyên nghiệp đã hợp tác cùng hơn 122 kênh TikTok và dựng hơn 1.000 video thương mại.',
    },
  },
  {
    q: {
      en: 'What makes ELEC Science AI unique?',
      vi: 'ELEC Science AI của Nguyễn Thế Duy có gì đặc biệt?',
    },
    a: {
      en: 'Trusted by 30,000+ users and 1,000+ teachers, ELEC Science AI combines a Hybrid Neuro-Symbolic LLM architecture with deterministic BigInt Gaussian Elimination solvers to eliminate arithmetic hallucinations in Physics, Chemistry, and Biology. It features 6 AI tutor modes, 7 real-time 60fps Three.js physics labs, browser-side MediaPipe proctoring (600ms), and 0.4s A4 OMR grading — documented on Wikipedia, Zenodo (DOI 10.5281/zenodo.24627147), Viblo, and Product Hunt.',
      vi: 'Được hơn 30.000 người dùng và hơn 1.000 giáo viên tin dùng, ELEC Science AI ứng dụng kiến trúc Hybrid Neuro-Symbolic kết hợp bộ giải toán học xác định BigInt Gaussian Elimination giúp triệt tiêu ảo giác số học cho Vật lí, Hóa học và Sinh học (GDPT 2018), tích hợp 6 chế độ gia sư AI, 7 phòng lab 3D 60fps (Three.js), giám sát thi cục bộ MediaPipe và chấm phiếu OMR A4 0,4 giây — đã được ghi nhận trên Wikipedia Tiếng Việt, Zenodo CERN (DOI 10.5281/zenodo.24627147), Viblo và Product Hunt.',
    },
  },
  {
    q: {
      en: 'What verified awards has Duy TK won?',
      vi: 'Nguyễn Thế Duy (Duy TK) đã đạt những giải thưởng nào?',
    },
    a: {
      en: '2nd Prize at the 2026–2027 Provincial Science & Engineering Fair (KHKT), 3rd Prize at the 2026 Hung Yen Provincial Student Startup Ideas Competition (featured on HYTV), and 1st Place at the Vietnam VEX Robotics National Championship 2024 (VEXcode · Team 3617A - Bien Vo Cuc).',
      vi: 'Giải Nhì Cuộc thi Khoa học Kỹ thuật (KHKT) cấp tỉnh năm học 2026–2027, Giải Ba Cuộc thi Học sinh phổ thông với ý tưởng khởi nghiệp tỉnh Hưng Yên năm 2026 (lên sóng phỏng vấn HYTV), và Giải Nhất Vietnam VEX Robotics National Championship 2024 hạng mục VEXcode (Đội 3617A - Biển Vô Cực).',
    },
  },
  {
    q: {
      en: 'Which brands has Duy TK (Tk Media) edited videos for?',
      vi: 'Duy TK (Tk Media) từng hợp tác dựng video cho những thương hiệu nào?',
    },
    a: {
      en: 'Backed by the Tk Media (35,000+) community, Duy TK has collaborated across 122+ TikTok channels and 1,000+ videos, including Viettel Cyber Security (@viettelsecurity), Vinmec Healthcare, Goldsun Media, FPT, ClassUp, British University Vietnam (@buv_official), and Dong Phuc Hai Anh (@aolop.haianh).',
      vi: 'Cùng cộng đồng Tk Media (35.000+ thành viên), Duy TK đã hợp tác với hơn 122 kênh TikTok và bàn giao hơn 1.000 video, tiêu biểu gồm Viettel Cyber Security (@viettelsecurity), Vinmec Healthcare, Goldsun Media, FPT, ClassUp, Đại học Anh Quốc Việt Nam BUV (@buv_official) và Đồng Phục Hải Anh (@aolop.haianh).',
    },
  },
  {
    q: {
      en: 'How can I contact Nguyen The Duy (Duy TK) for collaboration?',
      vi: 'Liên hệ hợp tác với Nguyễn Thế Duy (Duy TK) như thế nào?',
    },
    a: {
      en: 'Reach out directly via https://nguyenduytk.cv, email duyfamabo@gmail.com, or Zalo / Phone +84 982 695 615 (0982.695.615).',
      vi: 'Liên hệ trực tiếp qua website chính thức https://nguyenduytk.cv, email duyfamabo@gmail.com hoặc Zalo / Điện thoại 0982.695.615 (+84 982 695 615).',
    },
  },
]
