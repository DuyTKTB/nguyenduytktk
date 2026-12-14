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

export interface VideoPreviewItem {
  id: string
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
    elecBadgeSub: { en: '2ND KHKT 2026 · WIKIPEDIA', vi: 'GIẢI NHÌ KHKT 2026 · WIKIPEDIA' },
    cta: { en: 'START COLLABORATION', vi: 'HỢP TÁC NGAY' },
    stats: [
      { value: '122+', label: { en: 'TikTok Channels Collaborated', vi: 'Kênh TikTok đã hợp tác' } },
      { value: '1,000+', label: { en: 'Videos Edited & Shipped', vi: 'Video đã dựng & hoàn thiện' } },
      { value: '35K+', label: { en: 'Tk Media Community', vi: 'Cộng đồng Tk Media' } },
      { value: '03', label: { en: 'National & Provincial Awards', vi: 'Giải Cấp Tỉnh & Quốc gia' } },
    ],
  },
  origin: {
    heading: { en: 'THE ORIGIN', vi: 'HÀNH TRÌNH KHỞI NGUỒN' },
  },
  narrative: {
    eyebrow: { en: '// THE NARRATIVE · ROOTS', vi: '// CÂU CHUYỆN CÁ NHÂN' },
    heading: { en: 'BUILDER GEN Z.', vi: 'NGƯỜI KIẾN TẠO 2K10.' },
    sideNote: {
      en: 'Born in 2010 in Thai Binh (Dong Thuy Anh High School, 11A7). Former Gen 6 President of CEC Media & Events Club. While most treat software engineering and commercial filmmaking as opposite worlds, I ship both from one desk.',
      vi: 'Sinh năm 2010 tại Thái Bình (lớp 11A7, Trường THPT Đông Thụy Anh), cựu Chủ nhiệm Gen 6 CLB Truyền thông Sự kiện (CEC). Trong khi nhiều người tách biệt lập trình và làm phim, mình trực tiếp làm chủ cả hai từ cùng một bàn làm việc.',
    },
    leftEyebrow: { en: '[ ACCESSIBILITY FIRST ]', vi: '[ GIÁO DỤC MỞ · 0 ĐỒNG ]' },
    leftTitle: { en: 'Science Tools for $0.', vi: 'Công cụ Khoa học 0đ cho Học sinh.' },
    leftBody: {
      en: 'ELEC Science AI keeps core AI tutoring, the 118-element IUPAC 3D table, deterministic BigInt equation balancing, and 7 real-time Physics labs completely free for Vietnamese high schoolers — verified on stage before 21 science teachers.',
      vi: 'ELEC Science AI giữ hoàn toàn miễn phí lõi gia sư AI, bảng tuần hoàn 118 nguyên tố IUPAC 3D, thuật toán cân bằng phương trình BigInt và 7 phòng lab Vật lý 60fps cho học sinh THPT — đã vận hành kiểm chứng trước 21 giáo viên Khoa học Tự nhiên.',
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
  '#ELEC_SCIENCE_AI',
  '#NEURO_SYMBOLIC',
  '#VEX_ROBOTICS_3617A',
  '#KHKT_2026_2ND',
  '#PHOTOBOTHNE',
  '#ZENODO_CERN_DOI',
  '#WIKIPEDIA_VERIFIED',
]

export const MARQUEE_ROW_2 = [
  '#122_TIKTOK_CHANNELS',
  '#1000_VIDEOS_EDITED',
  '#TK_MEDIA_35K',
  '#VIETTEL_CYBER_SECURITY',
  '#BUV_OFFICIAL',
  '#DONG_PHUC_HAI_ANH',
  '#LOTTE_HANOI_SKY',
  '#DUY_TK',
]

export const ORIGIN_TIMELINE = [
  {
    period: 'JAN 2024',
    code: '01',
    title: {
      en: '1ST PLACE VEXCODE NATIONALS',
      vi: 'GIẢI NHẤT VEXCODE TOÀN QUỐC 2024',
    },
    summary: {
      en: 'Competed with Team 3617A — Bien Vo Cuc at the Vietnam VEX Robotics National Championship 2024 (Jan 20–21, 2024), co-hosted by NIC, Hanoi University of Science & Technology (HUST), American Spaces, and STEAM for Vietnam.',
      vi: 'Thi đấu cùng Đội tuyển Team 3617A — Biển Vô Cực tại Giải Vô địch Quốc gia VEX Robotics Việt Nam 2024 (20–21/01/2024), đồng tổ chức bởi NIC, ĐH Bách khoa Hà Nội (HUST), American Spaces & STEAM for Vietnam.',
    },
    meta: 'TEAM 3617A · NIC & HUST',
  },
  {
    period: '2024 — 2025',
    code: '02',
    title: {
      en: '122+ TIKTOK CHANNELS · 1,000+ EDITED VIDEOS',
      vi: '122+ KÊNH TIKTOK · HƠN 1.000 VIDEO ĐÃ DỰNG',
    },
    summary: {
      en: 'Collaborated with 122+ TikTok channels and edited over 1,000 short-form & commercial videos while growing Tk Media past 35K followers and serving as Gen 6 President of CEC Media & Events Club — cutting campaigns for Viettel Cyber Security, BUV, Dong Phuc Hai Anh, LOTTE Hanoi Sky, Goldsun & Vinmec.',
      vi: 'Hợp tác cùng hơn 122 kênh TikTok và hoàn thiện hơn 1.000 video ngắn & thương hiệu, xây dựng cộng đồng Tk Media 35K+ và đảm nhiệm Chủ nhiệm Gen 6 CLB Truyền thông Sự kiện (CEC) — hậu kỳ cho Viettel Cyber Security, BUV, Đồng Phục Hải Anh, LOTTE Hanoi Sky, Goldsun & Vinmec.',
    },
    meta: '122+ CHANNELS · 1,000+ VIDEOS · 35K+',
  },
  {
    period: 'SEP 2025',
    code: '03',
    title: {
      en: 'LAUNCHED ELEC SCIENCE AI & PHOTOBOTHNE™',
      vi: 'RA MẮT ELEC SCIENCE AI & PHOTOBOTHNE™',
    },
    summary: {
      en: 'Released v1 of ELEC Science AI (elecai.id.vn) on Sep 1, 2025 — a Hybrid Neuro-Symbolic learning, 3D lab & exam platform for Grades 10–12 STEM — alongside zero-download browser 4-cut studio PhotobothNe™.',
      vi: 'Phát hành phiên bản đầu tiên ELEC Science AI (01/09/2025) — nền tảng học tập, phòng thí nghiệm 3D & luyện thi Khoa học Tự nhiên — cùng ứng dụng photobooth 4-cut trực tuyến PhotobothNe™.',
    },
    meta: 'REACT · VITE · THREE.JS · MEDIAPIPE',
  },
  {
    period: 'NOV 2026',
    code: '04',
    title: {
      en: '3RD PRIZE STARTUP · HYTV TV · WIKIPEDIA & ZENODO',
      vi: 'GIẢI BA KHỞI NGHIỆP · LÊN SÓNG HYTV · WIKIPEDIA & ZENODO',
    },
    summary: {
      en: 'Won 3rd Prize at Hung Yen Provincial High School Startup Ideas Competition (Nov 27), interviewed on Hung Yen TV (HYTV), live-tested ELEC AI with 21 science teachers (Nov 30), published on Vietnamese Wikipedia, Zenodo CERN DOI & Viblo.',
      vi: 'Đạt Giải Ba Cuộc thi Ý tưởng Khởi nghiệp tỉnh Hưng Yên (27/11/2026), trả lời phỏng vấn Đài Truyền hình Hưng Yên (HYTV), demo thực tế trước 21 giáo viên Tổ KHTN (30/11), lên báo cổng .edu.vn, Wikipedia, Zenodo CERN DOI & Viblo.',
    },
    meta: 'HYTV · .EDU.VN · ZENODO DOI',
  },
  {
    period: 'DEC 2026',
    code: '05',
    title: {
      en: '2ND PRIZE PROVINCIAL SCIENCE & ENGINEERING (KHKT)',
      vi: 'GIẢI NHÌ KHOA HỌC KỸ THUẬT CẤP TỈNH 2026–2027',
    },
    summary: {
      en: 'Awarded 2nd Prize at the 2026–2027 Hung Yen Provincial Science & Engineering Fair (KHKT) on Dec 13, 2026 with teammate Nguyen Bui Nguyet Minh under advisor Ms. Nguyen Thi Thanh Ha.',
      vi: 'Xuất sắc đoạt Giải Nhì Cuộc thi Nghiên cứu Khoa học, Kỹ thuật (KHKT) cấp tỉnh năm học 2026–2027 (13/12/2026) cùng đồng đội Nguyễn Bùi Nguyệt Minh dưới sự hướng dẫn của cô Nguyễn Thị Thanh Hà.',
    },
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

export const BRAND_REEL_VIDEOS: VideoPreviewItem[] = [
  {
    id: 'vcs-1',
    brand: 'Viettel Cyber Security',
    handle: '@viettelsecurity',
    title: {
      en: 'Ting Ting +100M VND — Cyber Insider Podcast',
      vi: 'Ting Ting +100 Triệu, nhưng tiền đâu rồi? — Cyber Insider Podcast',
    },
    meta: 'TIKTOK · PLAYABLE',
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
    brand: 'Dong Phuc Hai Anh',
    handle: '@aolop.haianh',
    title: {
      en: 'BR Hai Anh — Commercial Short Cut (VD13.mp4)',
      vi: 'BR Đồng Phục Hải Anh — File Edit Gốc (VD13.mp4)',
    },
    meta: 'DRIVE MP4 · 238 MB',
    thumbnail: '/images/brands/haianh-yt-2.jpg',
    avatar: '/images/brands/haianh-logo.png',
    avatarOnLight: true,
    url: 'https://drive.google.com/file/d/1E-OMFCFZxGzEaX8qLJJWytv5rpCXR7gH/view',
    embedType: 'drive',
    embedId: '1E-OMFCFZxGzEaX8qLJJWytv5rpCXR7gH',
    description: {
      en: 'Original edited master from folder 3. BR HAI ANH — high-tempo Gen-Z fashion pacing, crisp transitions, and punchy sound design.',
      vi: 'Bản dựng master gốc từ thư mục 3. BR HẢI ANH (238MB) — nhịp dựng thời trang Gen Z tốc độ cao & chuyển cảnh mượt.',
    },
  },
  {
    id: 'buv-1',
    brand: 'British University Vietnam',
    handle: '@buv_official',
    title: {
      en: 'BUV — Home of the Lionhearted',
      vi: 'Đại học Anh Quốc Việt Nam (BUV) — Home of the Lionhearted',
    },
    meta: 'YOUTUBE HD · BRAND',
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
    id: 'lotte-1',
    brand: 'LOTTE Hanoi Sky',
    handle: '@lottehanoisky.official',
    title: {
      en: 'LOTTE Hanoi Sky 65F — Island in the Sky',
      vi: 'LOTTE Hanoi Sky Tầng 65 — Hòn đảo nhỏ giữa bầu trời Hà Nội',
    },
    meta: 'YOUTUBE HD · 65F',
    thumbnail: '/images/brands/lotte-yt-2.jpg',
    avatar: '/images/brands/lotte-logo.jpg',
    url: 'https://www.youtube.com/watch?v=5YKkl5xD40w',
    embedType: 'youtube',
    embedId: '5YKkl5xD40w',
    description: {
      en: 'Cinematic observation-deck visual storytelling and skyline color grading for LOTTE Hanoi Sky.',
      vi: 'Thước phim điện ảnh tại Đài quan sát tầng 65 Lotte Center Hà Nội với màu sắc trong trẻo.',
    },
  },
  {
    id: 'vcs-2',
    brand: 'Viettel Cyber Security',
    handle: '@viettelsecurity',
    title: {
      en: '300B Balance Scam Alert — Cyber Insider Podcast',
      vi: 'Khoe số dư 300 tỷ? Cảnh báo chiêu trò lừa đảo tinh vi',
    },
    meta: 'TIKTOK · PLAYABLE',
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
  {
    id: 'haianh-2',
    brand: 'Dong Phuc Hai Anh',
    handle: '@aolop.haianh',
    title: {
      en: 'BR Hai Anh — Reels Edition (VD15.mp4)',
      vi: 'BR Đồng Phục Hải Anh — Bản Reels (VD15.mp4)',
    },
    meta: 'DRIVE MP4 · 243 MB',
    thumbnail: '/images/brands/haianh-yt-1.jpg',
    avatar: '/images/brands/haianh-logo.png',
    avatarOnLight: true,
    url: 'https://drive.google.com/file/d/12GBe9CdioCgF-DXMVI7lX8gfIODwU-jS/view',
    embedType: 'drive',
    embedId: '12GBe9CdioCgF-DXMVI7lX8gfIODwU-jS',
    description: {
      en: 'Original master edit from folder 3. BR HAI ANH — dynamic framing and fast rhythmic cuts.',
      vi: 'Bản dựng gốc từ thư mục 3. BR HẢI ANH (243MB) — cắt dựng bắt nhịp và chuyển cảnh cuốn hút.',
    },
  },
  {
    id: 'mkt-1',
    brand: 'Tk Media · Commercial',
    handle: '@nguyenduytk01',
    title: {
      en: 'Marketing Campaign Master Cut (0417-3.mp4)',
      vi: 'Sản phẩm Marketing Thương hiệu — Master Cut (0417-3.mp4)',
    },
    meta: 'DRIVE MP4 · 430 MB',
    thumbnail: '/images/media/full-video-camera-portrait.webp',
    avatar: '/images/portrait/duy-studio-sunglasses.jpg',
    url: 'https://drive.google.com/file/d/1jtRXSKIbX_SnSwt0GwmdGYnzN_86zuFx/view',
    embedType: 'drive',
    embedId: '1jtRXSKIbX_SnSwt0GwmdGYnzN_86zuFx',
    description: {
      en: 'Direct master preview from Tk Media’s 1. SP MKT Google Drive archive — built for 3-second hook retention.',
      vi: 'Bản dựng trực tiếp từ thư mục 1. SP MKT trên Google Drive của Tk Media — tối ưu hook 3 giây đầu.',
    },
  },
  {
    id: 'lotte-2',
    brand: 'LOTTE Hanoi Sky',
    handle: '@lottehanoisky.official',
    title: {
      en: '2025 Countdown Party — LOTTE Hanoi Sky x SKYL',
      vi: 'Sự kiện 2025 Countdown Party — LOTTE Hanoi Sky x SKYL',
    },
    meta: 'YOUTUBE HD · EVENT',
    thumbnail: '/images/brands/lotte-yt-1.jpg',
    avatar: '/images/brands/lotte-logo.jpg',
    url: 'https://www.youtube.com/watch?v=CYb9r_8YGTI',
    embedType: 'youtube',
    embedId: 'CYb9r_8YGTI',
    description: {
      en: 'High-energy event recap at 65F Lotte Center Hanoi.',
      vi: 'Recap không khí sự kiện Countdown Party bùng nổ tại tầng 65 Lotte Center Hà Nội.',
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
    name: 'LOTTE Hanoi Sky',
    handle: '@lottehanoisky.official',
    role: { en: 'Cinematic Reels & Event Grading', vi: 'Reels Điện ảnh & Sự kiện tầng 65' },
    stat: '65F Lotte Center',
    avatar: '/images/brands/lotte-logo.jpg',
    url: 'https://www.tiktok.com/@lottehanoisky.official',
  },
]

export const DRIVE_CLIENT_FOLDERS = [
  { name: '01 / SP MKT', url: 'https://drive.google.com/drive/folders/14IX0cp-OuYW8fi4GYHWxAVbalA2sD67C' },
  { name: '02 / GOLDSUN', url: 'https://drive.google.com/drive/folders/1F9ggiWskKBhI1Cvve8Qc8z7kmSRifLaF' },
  { name: '03 / BR HAI ANH', url: 'https://drive.google.com/drive/folders/1HKQ7Zvl41PvXXRHrKHQbt_VCrpGu4kUZ' },
  { name: '04 / BR VINMEC', url: 'https://drive.google.com/drive/folders/1VQGXI_PnPhxQVuNxU829tfCB9e_OUflu' },
  { name: '05 / VD GYM', url: 'https://drive.google.com/drive/folders/19mRZ3AMoKI4rim4rjrTWZaKxOj259dHr' },
  { name: '06 / TECH & PC', url: 'https://drive.google.com/drive/folders/1707_FPT2e6PzLcpgQkt9xKaUhFpWLc0g' },
  { name: '07 / MEDICAL', url: 'https://drive.google.com/drive/folders/1bkMhD6KXusj2v5dFh9qLq6DapHBbLQYj' },
  { name: '08 / TRAVEL & FILM', url: 'https://drive.google.com/drive/folders/1uLvWw9xSrksc2Efvz9UVF1cnMJE4WKaa' },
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
