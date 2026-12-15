export type MilestoneIconKey =
  | 'cake'
  | 'handshake'
  | 'briefcase'
  | 'heartHandshake'
  | 'sparkles'
  | 'compass'
  | 'sun'
  | 'award'

export type SocialPlatformKey = 'instagram' | 'tiktok' | 'youtube'

export type SectionVariantKind =
  | 'heroGreeting'
  | 'standardStory'
  | 'influencerShowcase'
  | 'creditsOutro'

export interface SocialProfileEntry {
  readonly platformKey: SocialPlatformKey
  readonly platformLabel: string
  readonly accountHandle: string
  readonly audienceMetric: string
  readonly profileUrl: string
  readonly galleryImagePath: string
  readonly galleryImageAlt: string
  readonly solidAccentHex: string
  readonly solidBadgeInkHex: string
}

export interface JourneySectionItem {
  readonly sectionSlug: string
  readonly chapterOrder: string
  readonly eyebrowBadge: string
  readonly headlineText: string
  readonly leadMessage: string
  readonly supportingNote: string
  readonly spotlightTitle: string
  readonly spotlightNote: string
  readonly highlightChips: readonly string[]
  readonly iconKey: MilestoneIconKey
  readonly sectionKind: SectionVariantKind
}

export interface CreatorSocialLinkItem {
  readonly platformKey: SocialPlatformKey
  readonly platformLabel: string
  readonly profileUrl: string
  readonly solidAccentHex: string
  readonly solidBadgeInkHex: string
}

export interface CreditsSectionData {
  readonly profilePhotoPath: string
  readonly profilePhotoAlt: string
  readonly creatorCreditLabel: string
  readonly creatorCreditName: string
  readonly websiteCreatedDate: string
  readonly creatorSocialLinks: readonly CreatorSocialLinkItem[]
}

export interface BirthdayConfigData {
  readonly recipientDisplayName: string
  readonly socialProfiles: readonly SocialProfileEntry[]
  readonly creditsSectionData: CreditsSectionData
  readonly journeySections: readonly JourneySectionItem[]
}

export const BIRTHDAY_JOURNEY_CONFIG: BirthdayConfigData = {
  recipientDisplayName: 'Vincent Avia',
  socialProfiles: [
    {
      platformKey: 'instagram',
      platformLabel: 'Instagram',
      accountHandle: '@vincentavia',
      audienceMetric: 'Instagram',
      profileUrl: 'https://www.instagram.com/vincentavia/',
      galleryImagePath: './sosmed/instagram.webp',
      galleryImageAlt: 'Instagram Vincent Avia',
      solidAccentHex: '#e1306c',
      solidBadgeInkHex: '#ffffff',
    },
    {
      platformKey: 'tiktok',
      platformLabel: 'TikTok',
      accountHandle: '@vincentavia',
      audienceMetric: 'TikTok',
      profileUrl: 'https://www.tiktok.com/@vincentavia',
      galleryImagePath: './sosmed/tiktok.webp',
      galleryImageAlt: 'TikTok Vincent Avia',
      solidAccentHex: '#16161a',
      solidBadgeInkHex: '#fbc40f',
    },
    {
      platformKey: 'youtube',
      platformLabel: 'YouTube',
      accountHandle: 'Vincent Avia',
      audienceMetric: 'YouTube',
      profileUrl: 'https://www.youtube.com/@VincentAvia',
      galleryImagePath: './sosmed/youtube.webp',
      galleryImageAlt: 'YouTube Vincent Avia',
      solidAccentHex: '#dc2626',
      solidBadgeInkHex: '#ffffff',
    },
  ],
  creditsSectionData: {
    profilePhotoPath: './creadits/profile-creadits.webp',
    profilePhotoAlt: 'Foto profil Aku Jamal',
    creatorCreditLabel: 'Dibuat oleh',
    creatorCreditName: 'Aku Jamal',
    websiteCreatedDate: '15 Desember 2026',
    creatorSocialLinks: [
      {
        platformKey: 'instagram',
        platformLabel: 'Instagram',
        profileUrl: 'https://www.instagram.com/akujammal/',
        solidAccentHex: '#e1306c',
        solidBadgeInkHex: '#ffffff',
      },
      {
        platformKey: 'tiktok',
        platformLabel: 'TikTok',
        profileUrl: 'https://www.tiktok.com/@curanmall',
        solidAccentHex: '#16161a',
        solidBadgeInkHex: '#fbc40f',
      },
      {
        platformKey: 'youtube',
        platformLabel: 'YouTube',
        profileUrl: 'https://www.youtube.com/@akujammal',
        solidAccentHex: '#dc2626',
        solidBadgeInkHex: '#ffffff',
      },
    ],
  },
  journeySections: [
    {
      sectionSlug: 'selamat-ulang-tahun',
      chapterOrder: '01',
      eyebrowBadge: 'Chapter 01 · Birthday Greeting',
      headlineText: 'Selamat Ulang Tahun, Vingcen!',
      leadMessage:
        'Hari ini bukan cuma soal usia yang nambah, tapi perayaan atas semua perjuangan, kerja keras lu, dan ketawa bareng yang udah kita lewatin bareng bareng vin.',
      supportingNote:
        'Gulir ke kanan atau tekan tombol arah untuk menelusuri seluruh apresiasi dan doa dalam delapan layar penuh.',
      spotlightTitle: 'Hari Spesial Untukmu',
      spotlightNote:
        'Semoga ulang tahun kali ini membawa energi baru dan kebahagiaan yang utuh.',
      highlightChips: ['HBD lah vin', 'Babak baru lu', '+1 tahun lu'],
      iconKey: 'cake',
      sectionKind: 'heroGreeting',
    },
    {
      sectionSlug: 'tiga-tahun-persahabatan',
      chapterOrder: '02',
      eyebrowBadge: 'Chapter 02 · 3 Tahun Bersama',
      headlineText: 'Thnks banget udh berteman & percaya ke gua selama 3 tahun ini',
      leadMessage: 'Tiga tahun bukan waktu yang sebentar. makasih udah ttap bertahan, saling percaya, dan inget gua dari awal kita kenal.',
      supportingNote: 'kepercayaan yng lu kasih 3 tahun terakhir ini selalu jadi ruang aman yang jarang banget ada di mana pun.',
      spotlightTitle: 'emng 3 tahun ya?',
      spotlightNote:
        'Pertemanan yang dibangun dari rasa percaya selalu terasa paling mahal.',
      highlightChips: ['emng 3 tahun ya?', 'sulit percaya sbnrnya', 'solid lu'],
      iconKey: 'handshake',
      sectionKind: 'standardStory',
    },
    {
      sectionSlug: 'selalu-membawa-peluang',
      chapterOrder: '03',
      eyebrowBadge: 'Chapter 03 · Peluang & Project',
      headlineText: 'Selalu ngajak di setiap peluang/project',
      leadMessage:
        'Thnks karena tiap ada project, atau kesempatan apa pun, lu hampir selalu inget dan ngajak gua ikut bareng.',
      supportingNote:
        'ga semua orang mau buka pintu rezeki dan pengalaman buat temannya sendiri. sikap lu itu berarti besar banget buat perjalanan hidup gua.',
      spotlightTitle: 'Tumbuh & Melangkah Bareng',
      spotlightNote:
        'Selalu berbagi pintu peluang tanpa pernah merasa tersaingi.',
      highlightChips: ['Kolaborasi Project', 'Berbagi Peluang', 'Tumbuh Bareng'],
      iconKey: 'briefcase',
      sectionKind: 'standardStory',
    },
    {
      sectionSlug: 'peduli-teman-terpercaya',
      chapterOrder: '04',
      eyebrowBadge: 'Chapter 04 · Kepedulian Nyata',
      headlineText: 'Thanks ya udah peduli ke temen yang lu percaya',
      leadMessage: 'Meskipun lu tengil, tapi lu tetap bantu, dan jagain temen temen yang lu percaya.',
      supportingNote: 'Kepedulian kecil yang lu tunjukin konsisten bikin lingkaran ini selalu hangat dan saling dukung sampai hari ini.',
      spotlightTitle: 'Menjaga Lingkaran Terdekat',
      spotlightNote: 'Ketulusanmu membuat orang-orang di sekitar merasa dihargai.',
      highlightChips: ['lu Peduli. Prett ', 'geleuh dikit', 'ya tapi selalu ada'],
      iconKey: 'heartHandshake',
      sectionKind: 'standardStory',
    },
    {
      sectionSlug: 'influencer-streamer-besar',
      chapterOrder: '05',
      eyebrowBadge: 'Chapter 05 · Creator & Streamer Milestone',
      headlineText: 'Selamat!!! lu udah Berhasil Jadi YouTuber/Streamer besar',
      leadMessage: 'semua konten dan live yang panjang, ide konten, dan konsistensi lu akhirnya terbayar lunas. Bangga banget liat nama lu sekarang dikenal luas jadi kreator/streamer besar!',
      supportingNote: 'Galeri pencapaianmu di Instagram, TikTok, dan YouTube.',
      spotlightTitle: 'Resmi Jadi Kreator Besar',
      spotlightNote: 'Konsistensi membangun karya lintas tiga platform besar.',
      highlightChips: ['Instagram', 'TikTok', 'YouTube'],
      iconKey: 'sparkles',
      sectionKind: 'influencerShowcase',
    },
    {
      sectionSlug: 'tetap-rendah-hati',
      chapterOrder: '06',
      eyebrowBadge: 'Chapter 06 · Pesan Sahabat Lama',
      headlineText: 'Jangan Berubah Sifat & Jangan Lupa Teman Lama Lainnya',
      leadMessage: 'Makin besar nama lu di medsos dan internet, semoga sifat baik, ketulusan, dan cara lu ngargai orang di sekitar lu nggak pernah berubah.',
      supportingNote:
        'Sejauh apa pun sorotan membawamu melangkah nanti, jangan pernah lupa sama teman-teman lama yang tulus menemani sebelum semuanya ramai.',
      spotlightTitle: 'Tetap Rendah Hati',
      spotlightNote:
        'Nama besar akan selalu bersinar lebih lama jika dijaga dengan sifat baik.',
      highlightChips: ['Tetap Humble', 'Ingat Akar', 'Teman Lama'],
      iconKey: 'compass',
      sectionKind: 'standardStory',
    },
    {
      sectionSlug: 'doa-umur-baru',
      chapterOrder: '07',
      eyebrowBadge: 'Chapter 07 · Doa di Umur Baru',
      headlineText: 'Doa Terbaik untuk Di Umur yang Baru Lu Ini',
      leadMessage: 'Semoga di usia baru lu ini, lu selalu dikasih kesehatan, ketenangan hati, rezeki yang lapang dan berkah, plus karya karya yang makin nginspirasi banyak orang.',
      supportingNote: 'Semoga setiap langkah yang kamu pilih dijauhkan dari lelah yang sia-sia dan didekatkan dengan orang-orang yang tulus menjaga.',
      spotlightTitle: 'Sehat, Berkah & Tenang',
      spotlightNote:
        'Doa terbaik menyertai setiap proyek dan pencapaian di tahun barumu.',
      highlightChips: ['Sehat Selalu', 'Rezeki Berkah', 'Karya Makin Bersinar'],
      iconKey: 'sun',
      sectionKind: 'standardStory',
    },
    {
      sectionSlug: 'credits-perjalanan',
      chapterOrder: '08',
      eyebrowBadge: 'Chapter 08 · Credits',
      headlineText: 'Credits',
      leadMessage: 'Aku Jamal',
      supportingNote: '15 Desember 2026',
      spotlightTitle: 'Dibuatnya oleh',
      spotlightNote: '15 Desember 2026',
      highlightChips: [],
      iconKey: 'award',
      sectionKind: 'creditsOutro',
    },
  ],
}
