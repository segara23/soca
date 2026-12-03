import { photos } from './photos.js'

const contact = {
  whatsapp: '62800000000' /* PLACEHOLDER — ganti dengan data asli */,
  whatsappDisplay: '+62 800-0000-0000' /* PLACEHOLDER — ganti dengan data asli */,
  whatsappMessage: 'Halo Soca, saya mau tanya soal ' /* PLACEHOLDER — ganti dengan data asli */,
  instagramDisplay: '@socakamera.placeholder' /* PLACEHOLDER — ganti dengan data asli */,
  instagramUrl: 'https://instagram.com/socakamera.placeholder' /* PLACEHOLDER — ganti dengan data asli */,
  email: 'halo@socakamera.placeholder' /* PLACEHOLDER — ganti dengan data asli */,
  address: 'Jl. Contoh No. 00, Kota, Provinsi' /* PLACEHOLDER — ganti dengan data asli */,
  hours: [
    { days: 'Senin–Sabtu', time: '09.00–20.00' } /* PLACEHOLDER — ganti dengan data asli */,
    { days: 'Minggu', time: 'Dengan janji' } /* PLACEHOLDER — ganti dengan data asli */,
  ],
}

/** WhatsApp chat link with a prefilled message. */
export function waLink(text = `${contact.whatsappMessage}layanan Soca.`) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
}

/** Prefilled "Halo Soca, saya mau tanya soal {topic}." link. */
function askAbout(topic) {
  return waLink(`${contact.whatsappMessage}${topic}.`)
}

const serviceList = [
  {
    id: 'sewa-kamera',
    title: 'Sewa Kamera',
    tag: 'RENTAL',
    description:
      'Kamera DSLR dan mirrorless, lensa, serta lighting untuk project, konten, atau perjalananmu. Kamu fokus motret, urusan gear kami siapkan.',
    bullets: ['Body, lensa & lighting', 'Durasi sewa fleksibel', 'Briefing singkat cara pakai'],
    photo: photos.serviceRental,
    pos: '50% 50%',
    exif: 'f/2.8 · 1/125',
  },
  {
    id: 'foto-studio',
    title: 'Foto Studio',
    tag: 'STUDIO',
    description:
      'Studio dengan backdrop dan cahaya terkontrol untuk foto personal, keluarga, produk, sampai profil profesional.',
    bullets: ['Personal, couple & keluarga', 'Produk & katalog', 'Arahan pose dari fotografer'],
    photo: photos.serviceStudio,
    pos: '50% 50%',
    exif: 'f/8 · 1/160',
  },
  {
    id: 'wedding',
    title: 'Wedding',
    tag: 'FOTO & VIDEO',
    description:
      'Dokumentasi hari pernikahan dari persiapan, akad atau pemberkatan, sampai resepsi — rapi, hangat, dan tidak melewatkan momen kecil.',
    bullets: ['Foto & video hari H', 'Adat maupun modern', 'Album cetak & file digital'],
    photo: photos.serviceWedding,
    pos: '50% 30%',
    exif: 'f/1.8 · 1/250',
  },
  {
    id: 'pre-wedding',
    title: 'Pre-wedding',
    tag: 'KONSEP',
    description:
      'Sesi untuk cerita berdua. Lokasi, styling, dan mood kita bahas bareng sebelum hari pemotretan.',
    bullets: ['Moodboard & konsep bareng', 'Indoor atau outdoor', 'Foto & video sinematik'],
    photo: photos.servicePrewedding,
    pos: '50% 35%',
    exif: 'f/1.4 · 1/500',
  },
  {
    id: 'outdoor',
    title: 'Outdoor',
    tag: 'NATURAL LIGHT',
    description:
      'Sesi di alam atau sudut kota dengan cahaya natural — untuk portofolio, personal branding, atau sekadar merayakan diri sendiri.',
    bullets: ['Golden hour & urban', 'Personal branding', 'Arahan gaya & lokasi'],
    photo: photos.serviceOutdoor,
    pos: '50% 40%',
    exif: 'f/2.2 · 1/640',
  },
  {
    id: 'wisuda',
    title: 'Wisuda',
    tag: 'GRADUATION',
    description:
      'Rayakan toga dan perjuangan di baliknya. Sesi solo, bareng keluarga, atau satu geng di hari kelulusan.',
    bullets: ['Solo, keluarga & grup', 'Di studio atau di lokasi', 'Warna edit yang konsisten'],
    photo: photos.serviceGraduation,
    pos: '50% 30%',
    exif: 'f/2.0 · 1/320',
  },
  {
    id: 'acara',
    title: 'Acara Formal & Informal',
    tag: 'EVENT',
    description:
      'Seminar, gathering kantor, ulang tahun, sampai pertunjukan — kami merekam suasananya, bukan cuma panggungnya.',
    bullets: ['Formal & informal', 'Dokumentasi foto & video', 'Highlight siap unggah'],
    photo: photos.serviceEvent,
    pos: '50% 50%',
    exif: 'f/2.8 · 1/200',
  },
  {
    id: 'video',
    title: 'Video & Sinematik',
    tag: 'MOTION',
    description:
      'Videografi untuk wedding, event, dan konten: dari teaser pendek sampai film highlight dengan grading sinematik.',
    bullets: ['Teaser & highlight film', 'Konten vertikal untuk sosmed', 'Color grading sinematik'],
    photo: photos.serviceVideo,
    pos: '45% 50%',
    exif: 'f/1.8 · 1/50',
  },
  {
    id: 'undangan',
    title: 'Surat Undangan',
    tag: 'CETAK & DIGITAL',
    description:
      'Undangan cetak dan digital yang senada dengan tema acaramu, dari pilihan kertas sampai tautan undangan online.',
    bullets: ['Cetak & digital', 'Desain custom sesuai tema', 'Mudah dibagikan via WhatsApp'],
    photo: photos.serviceInvitation,
    pos: '50% 100%',
    // Zooms into the tray, stamps and flowers so the invitation's English text block stays out of frame.
    imgClassName: 'origin-bottom-right scale-[1.45]',
    exif: 'f/4.0 · 1/125',
  },
  {
    id: 'desain',
    title: 'Desain Grafis',
    tag: 'DESIGN',
    description:
      'Identitas visual, konten media sosial, poster, dan materi cetak untuk brand, komunitas, atau acara kampus.',
    bullets: ['Logo & identitas visual', 'Konten media sosial', 'Poster & materi cetak'],
    photo: photos.serviceDesign,
    pos: '50% 50%',
    exif: 'f/5.6 · 1/100',
  },
].map((service, index) => ({
  ...service,
  number: String(index + 1).padStart(2, '0'),
  waHref: askAbout(service.title),
}))

// desktop.colStart / colEnd are CSS grid lines (end is exclusive): "cols 1–5" → 1 / 6.
const galleryList = [
  { photo: photos.gallery01, category: 'Bridal', ratio: '3/4', pos: '50% 35%', desktop: { row: 1, colStart: 1, colEnd: 6, offset: '0rem' }, mobileSpan: 1 },
  { photo: photos.gallery02, category: 'Wedding Detail', ratio: '16/9', pos: '50% 50%', desktop: { row: 1, colStart: 7, colEnd: 13, offset: '6rem' }, mobileSpan: 2 },
  { photo: photos.gallery03, category: 'Pre-wedding', ratio: '4/5', pos: '45% 50%', desktop: { row: 2, colStart: 2, colEnd: 6, offset: '0rem' }, mobileSpan: 1 },
  { photo: photos.gallery04, category: 'Studio Portrait', ratio: '3/4', pos: '50% 35%', desktop: { row: 2, colStart: 6, colEnd: 9, offset: '10rem' }, mobileSpan: 1 },
  { photo: photos.gallery05, category: 'Wisuda', ratio: '16/9', pos: '50% 35%', desktop: { row: 2, colStart: 9, colEnd: 13, offset: '0rem' }, mobileSpan: 2 },
  { photo: photos.gallery06, category: 'Busana Adat', ratio: '3/4', pos: '50% 35%', desktop: { row: 3, colStart: 1, colEnd: 5, offset: '0rem' }, mobileSpan: 1 },
  { photo: photos.gallery07, category: 'Event', ratio: '16/9', pos: '50% 35%', desktop: { row: 3, colStart: 5, colEnd: 12, offset: '4rem' }, mobileSpan: 2, imgClassName: 'img-deep' },
  { photo: photos.gallery08, category: 'Monokrom', ratio: '3/4', pos: '50% 35%', desktop: { row: 4, colStart: 2, colEnd: 5, offset: '0rem' }, mobileSpan: 1, mono: true },
  { photo: photos.gallery09, category: 'Still Life', ratio: '1/1', pos: '50% 50%', desktop: { row: 4, colStart: 6, colEnd: 9, offset: '0rem' }, mobileSpan: 1 },
  { photo: photos.gallery10, category: 'Outdoor', ratio: '3/4', pos: '50% 30%', desktop: { row: 4, colStart: 10, colEnd: 13, offset: '6rem' }, mobileSpan: 1 },
  { photo: photos.gallery11, category: 'Keluarga', ratio: '16/9', pos: '50% 50%', desktop: { row: 5, colStart: 1, colEnd: 8, offset: '0rem' }, mobileSpan: 2 },
  { photo: photos.gallery12, category: 'Candid', ratio: '4/5', pos: '40% 40%', desktop: { row: 5, colStart: 9, colEnd: 13, offset: '8rem' }, mobileSpan: 1 },
].map((item, index) => {
  const number = String(index + 1).padStart(2, '0')
  return {
    id: `g${number}`,
    number,
    caption: `No. ${number} — ${item.category}`,
    mono: false,
    ...item,
  }
})

export const site = {
  brand: {
    name: 'SOCA KAMERA',
    short: 'SOCA',
    tagline: 'Mata yang melihat momen.',
  },

  contact,

  ui: {
    skipLink: 'Lewati ke konten',
    menuOpen: 'Menu',
    menuClose: 'Tutup',
    cursorLabel: 'LIHAT',
    fabLabel: 'Chat',
    close: 'Tutup',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
  },

  nav: [
    { id: 'tentang', label: 'Tentang' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'karya', label: 'Karya' },
    { id: 'sewa', label: 'Sewa' },
    { id: 'proses', label: 'Proses' },
    { id: 'faq', label: 'FAQ' },
  ],

  navCta: { label: 'Pesan Sesi', href: askAbout('pesan sesi') },

  menu: {
    cta: { label: 'Chat WhatsApp', href: waLink() },
  },

  /** The 8 frames counted by the desktop frame counter ("03 / 08 — KARYA"). */
  frames: [
    { id: 'tentang', label: 'Tentang' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'karya', label: 'Karya' },
    { id: 'sewa', label: 'Sewa' },
    { id: 'proses', label: 'Proses' },
    { id: 'alasan', label: 'Alasan' },
    { id: 'faq', label: 'FAQ' },
    { id: 'kontak', label: 'Kontak' },
  ],

  hero: {
    eyebrow: 'Vol. 01 — Foto · Video · Sewa · Desain',
    title: 'SOCA',
    subtitle: 'KAMERA',
    tagline: 'Mata yang melihat momen.',
    taglineEmphasis: 'momen',
    body: 'Studio foto, videografi, sewa kamera, undangan, dan desain untuk momen yang layak diingat — dari hari wisuda sampai hari pernikahan.',
    primary: { label: 'Pesan Sesi', href: askAbout('pesan sesi') },
    secondary: { label: 'Lihat Layanan', href: '#layanan' },
    rec: 'REC',
    exif: 'f/1.8 · 1/250 · ISO 200 · 35MM',
    image: {
      desktop: photos.hero1,
      mobile: photos.hero2,
      posDesktop: '60% 50%',
      posMobile: '45% 20%',
      mobileMono: true,
    },
  },

  about: {
    eyebrow: '01 — Tentang Soca',
    note: 'SOCA (N.) — MATA; CARA MELIHAT.',
    lead: 'Dalam bahasa lama, soca berarti mata. Kami memakainya sebagai janji sederhana: melihat dengan sabar, lalu menangkap momen yang sering terlewat — tawa di sela foto formal, tangan yang gemetar sebelum akad, langkah pertama dengan toga.',
    emphasis: 'soca',
    body: 'SOCA KAMERA adalah rumah kreatif untuk foto, video, sewa kamera, undangan, dan desain. Satu tim dan satu rasa visual, dari obrolan pertama sampai file terakhir sampai di tanganmu.',
    images: [
      { photo: photos.about1, ratio: '3/4', pos: '50% 35%', caption: 'DI BALIK VIEWFINDER', mono: true },
      { photo: photos.about2, ratio: '16/9', pos: '50% 50%', caption: 'BEHIND THE SCENES — STUDIO SOCA', mono: false },
    ],
  },

  services: {
    eyebrow: '02 — Layanan',
    title: 'Semua yang kamu butuhkan untuk diingat.',
    emphasis: 'diingat',
    intro: 'Satu pintu untuk foto, video, gear, dan desain. Pilih yang kamu butuhkan, atau gabungkan semuanya.',
    askLabel: 'Tanya via WhatsApp',
    total: '10',
    items: serviceList,
    more: {
      label: 'DAN LAINNYA',
      text: 'Kebutuhan visualmu belum ada di daftar?',
      cta: { label: 'Ceritakan saja →', href: waLink() },
    },
  },

  gallery: {
    eyebrow: '03 — Karya',
    title: 'Frame pilihan.',
    emphasis: 'pilihan',
    intro: 'Potongan cerita dari berbagai sesi — pernikahan, wisuda, studio, sampai panggung.',
    items: galleryList,
    more: { label: 'Lihat lebih banyak di Instagram ↗', href: contact.instagramUrl },
  },

  rental: {
    eyebrow: '04 — Sewa Kamera',
    title: 'Gear yang siap jalan.',
    emphasis: 'jalan',
    body: 'Butuh kamera untuk project kampus, konten, atau liburan? Pilih kategorinya, cek ketersediaan lewat WhatsApp, lalu ambil di studio.',
    columns: { category: 'Kategori', detail: 'Detail', status: 'Status' },
    rows: [
      { category: 'Body DSLR', detail: 'Full-frame & APS-C', status: 'Tanya ketersediaan' },
      { category: 'Body Mirrorless', detail: 'Untuk foto & video', status: 'Tanya ketersediaan' },
      { category: 'Lensa Prime', detail: 'Bukaan lebar untuk portrait', status: 'Tanya ketersediaan' },
      { category: 'Lensa Zoom', detail: 'Fleksibel untuk event', status: 'Tanya ketersediaan' },
      { category: 'Lighting', detail: 'Lampu kontinu & flash', status: 'Tanya ketersediaan' },
      { category: 'Aksesori', detail: 'Tripod, gimbal, baterai, memori', status: 'Tanya ketersediaan' },
    ],
    steps: [
      { number: '01', label: 'CHAT & CEK UNIT' },
      { number: '02', label: 'LENGKAPI SYARAT SEWA' },
      { number: '03', label: 'AMBIL, PAKAI, KEMBALIKAN' },
    ],
    note: 'Syarat dan ketentuan sewa dijelaskan saat konfirmasi.',
    cta: { label: 'Cek Ketersediaan', href: askAbout('Sewa Kamera') },
    photo: photos.serviceRental,
    ratio: '4/5',
    pos: '19% 50%',
    caption: 'GEAR — DICEK SEBELUM DISERAHKAN',
  },

  process: {
    eyebrow: '05 — Proses',
    title: 'Dari chat sampai file final.',
    emphasis: 'file final',
    steps: [
      {
        number: '01',
        title: 'Ngobrol',
        body: 'Chat via WhatsApp atau DM Instagram. Ceritakan acara, tanggal, lokasi, dan gaya yang kamu suka.',
      },
      {
        number: '02',
        title: 'Konsep',
        body: 'Kami susun konsep, jadwal, dan kebutuhan teknis. Moodboard bisa kita bahas bareng sampai pas.',
      },
      {
        number: '03',
        title: 'Hari H',
        body: 'Tim datang sesuai jadwal dan mengarahkan pose seperlunya. Kamu cukup menikmati momennya.',
      },
      {
        number: '04',
        title: 'Kirim',
        body: 'Foto dan video diedit dengan rasa warna khas Soca, lalu dikirim lewat tautan digital atau album cetak.',
      },
    ],
    cta: { label: 'Mulai Ngobrol', href: waLink() },
  },

  reasons: {
    eyebrow: '06 — Kenapa Soca',
    title: 'Kenapa harus Soca.',
    emphasis: 'Soca',
    mark: 'soca',
    items: [
      {
        id: 'a',
        title: 'Satu rasa visual',
        body: 'Foto, video, sampai undangan punya warna dan nuansa yang senada. Feed-mu rapi, kenanganmu konsisten.',
        size: 'lg',
      },
      {
        id: 'b',
        title: 'Satu pintu, banyak kebutuhan',
        body: 'Fotografer, videografer, undangan, desain, dan sewa gear dalam satu tempat. Tidak perlu koordinasi banyak vendor.',
        size: 'md',
      },
      {
        id: 'c',
        title: 'Diarahkan, bukan dibiarkan',
        body: 'Canggung di depan kamera? Kami bantu arahkan pose dan ekspresi dengan santai.',
        size: 'sm',
      },
      {
        id: 'd',
        title: 'Fleksibel',
        body: 'Sesi singkat atau dokumentasi seharian, kita sesuaikan dengan acara dan kebutuhanmu.',
        size: 'sm',
      },
      {
        id: 'e',
        title: 'Siap dibagikan',
        body: 'Hasil bisa disiapkan dalam rasio yang pas untuk feed dan story, tinggal unggah.',
        size: 'sm',
      },
    ],
  },

  faq: {
    eyebrow: '07 — FAQ',
    title: 'Yang sering ditanyakan.',
    emphasis: 'ditanyakan',
    note: 'Masih ada yang bingung?',
    noteCta: { label: 'Tanya langsung via WhatsApp →', href: waLink() },
    items: [
      {
        id: 'booking',
        q: 'Bagaimana cara booking?',
        a: 'Chat kami via WhatsApp dengan tanggal, lokasi, dan jenis sesi. Kami cek jadwal, kirim penawaran, lalu jadwalmu dikunci setelah konfirmasi.',
      },
      {
        id: 'dp',
        q: 'Apakah perlu DP?',
        a: 'Ketentuan pembayaran dan jadwal dijelaskan saat konsultasi, sesuai paket yang kamu pilih.',
      },
      {
        id: 'durasi',
        q: 'Berapa lama hasilnya jadi?',
        a: 'Tergantung jenis sesi dan jumlah file. Estimasi waktunya kami sampaikan di awal, sebelum kamu booking.',
      },
      {
        id: 'luar-kota',
        q: 'Bisa sesi di luar kota?',
        a: 'Bisa dibicarakan. Ceritakan lokasi dan tanggalnya, kami cek jadwal dan kebutuhan perjalanannya.',
      },
      {
        id: 'syarat-sewa',
        q: 'Apa syarat sewa kamera?',
        a: 'Syarat identitas dan ketentuan sewa kami jelaskan saat kamu cek ketersediaan unit via WhatsApp.',
      },
      {
        id: 'konsep-sendiri',
        q: 'Boleh bawa konsep sendiri?',
        a: 'Boleh banget. Kirim referensi atau moodboard, nanti kita sesuaikan dengan lokasi dan cahaya.',
      },
      {
        id: 'terpisah',
        q: 'Bisa pesan video saja, atau undangan saja?',
        a: 'Bisa. Setiap layanan bisa dipesan terpisah atau digabung sesuai kebutuhan.',
      },
    ],
  },

  cta: {
    eyebrow: '08 — Kontak',
    title: 'Ceritakan momenmu.',
    emphasis: 'momenmu',
    body: 'Tanggal, tempat, dan sedikit cerita sudah cukup untuk mulai. Kami balas secepatnya di jam kerja.',
    primary: { label: 'Chat WhatsApp', href: waLink() },
    secondary: { label: 'DM Instagram', href: contact.instagramUrl },
    labels: { whatsapp: 'WHATSAPP', instagram: 'INSTAGRAM', address: 'ALAMAT', hours: 'JAM BUKA' },
    photo: photos.ctaBg,
    pos: '50% 50%',
  },

  footer: {
    wordmark: 'SOCA KAMERA',
    columns: { nav: 'Navigasi', services: 'Layanan', contact: 'Kontak' },
    backToTop: 'Kembali ke atas ↑',
    copyright: (year) => `© ${year} SOCA KAMERA — MATA YANG MELIHAT MOMEN.`,
  },
}

export default site
