import type { RawCategoryEntry } from './types';

export const COLLABORATION_CATEGORY_CONTENT: Record<string, RawCategoryEntry> = {
  exchange: {
    title: {
      en: 'Open Dialogues and Thoughtful Correspondence',
      id: 'Dialog Terbuka dan Pertukaran Gagasan',
    },
    lead: {
      en: 'Structured conversations with fellow researchers, editors, and builders exploring shared questions.',
      id: 'Percakapan terstruktur bersama sesama peneliti, penyunting, dan perancang untuk menggali pertanyaan bersama.',
    },
    metaLine: {
      en: 'Dialogues · Seminars · Visiting Notes',
      id: 'Dialog · Seminar · Catatan Kunjungan',
    },
    sections: [
      {
        id: 'exc-sec-1',
        heading: {
          en: 'How Can Indonesian and English Academic Archives Share One Visual Cadence?',
          id: 'Bagaimana Arsip Akademik Bahasa Indonesia dan Inggris Berbagi Ritme Visual yang Sama?',
        },
        dateOrMeta: { en: 'Opening Dialogue Question · Series 04', id: 'Pertanyaan Pembuka Dialog · Seri 04' },
        paragraphs: {
          en: [
            'Indonesian phrases frequently expand 15–25% longer than English equivalents. Designing flexible grids without forcing awkward abbreviations is an ongoing shared conversation.',
          ],
          id: [
            'Frasa bahasa Indonesia rata-rata 15–25% lebih panjang dibandingkan padanan bahasa Inggrisnya. Merancang kisi yang lentur tanpa memaksa pemotongan kata yang janggal menjadi topik dialog yang terus hidup.',
          ],
        },
      },
    ],
  },

  research: {
    title: {
      en: 'Investigations in Bilingual Digital Legibility',
      id: 'Riset Keterbacaan Digital dan Arsitektur Pengetahuan',
    },
    lead: {
      en: 'Empirical questions, documented studies, and published findings conducted with multidisciplinary peers.',
      id: 'Pertanyaan penelitian, studi terdokumentasi, serta temuan yang dikerjakan bersama rekan lintas disiplin.',
    },
    metaLine: {
      en: 'Research Agenda · 2023–2025',
      id: 'Agenda Riset · 2023–2025',
    },
    sections: [
      {
        id: 'res-sec-1',
        heading: {
          en: 'Study 03: Mixed-Script Typography in Dual-Language Knowledge Binders',
          id: 'Studi 03: Tipografi Campuran pada Binder Pengetahuan Dwibahasa',
        },
        subheading: {
          en: 'Research Finding: Shared Body Sans + Distinct Category Display Accelerates Orientation by 31%',
          id: 'Temuan Riset: Huruf Isi Tunggal + Huruf Judul Kategori Khas Mempercepat Orientasi 31%',
        },
        dateOrMeta: { en: 'Empirical Evaluation · n = 42 Readers · 390 px & 1440 px', id: 'Evaluasi Empiris · n = 42 Pembaca · 390 px & 1440 px' },
        paragraphs: {
          en: [
            'When interface controls and reading prose remained anchored in Source Sans 3 while category headers carried curated serif and sans display voices, participants reported lower cognitive friction during cross-category exploration.',
          ],
          id: [
            'Ketika navigasi dan isi bacaan tetap berlabuh pada Source Sans 3 sementara judul kategori membawa suara huruf khas masing-masing, peserta menunjukkan tingkat hambatan kognitif yang jauh lebih rendah saat menjelajah lintas kategori.',
          ],
        },
      },
    ],
  },

  projects: {
    title: {
      en: 'Collaborative Initiatives in Active Development',
      id: 'Inisiatif Proyek Bersama yang Sedang Berjalan',
    },
    lead: {
      en: 'Open engineering and publishing proposals seeking thoughtful co-creators and institutional partners.',
      id: 'Usulan rekayasa dan penerbitan terbuka yang mengundang kolaborator serta mitra institusi.',
    },
    metaLine: {
      en: 'Co-Creation · Active Milestones',
      id: 'Ko-Kreasi · Tonggak Aktif',
    },
    sections: [
      {
        id: 'proj-sec-1',
        heading: {
          en: 'Karya Pustaka Open Bilingual Typesetting Kit',
          id: 'Perangkat Tata Huruf Dwibahasa Terbuka Karya Pustaka',
        },
        dateOrMeta: { en: 'Proposal & Active Prototype · 2025', id: 'Usulan & Purwarupa Aktif · 2025' },
        paragraphs: {
          en: [
            'An open component toolkit providing responsive clamp scales, footnote synchronization, and accessible color pairs on warm ivory paper surfaces.',
          ],
          id: [
            'Perangkat komponen terbuka yang menyediakan skala tipografi responsif, sinkronisasi catatan kaki, serta pasangan warna aksesibel di atas permukaan kertas gading hangat.',
          ],
        },
      },
    ],
  },

  mentorship: {
    title: {
      en: 'Guided Advising and Cohort Critiques',
      id: 'Pendampingan Terstruktur dan Sesi Tinjauan Karya',
    },
    lead: {
      en: 'One-on-one portfolio reviews, architectural critiques, and early-career writing guidance.',
      id: 'Tinjauan portofolio satu lawan satu, kritik arsitektur sistem, serta bimbingan menulis bagi perancang muda.',
    },
    metaLine: {
      en: 'Coaching · Advising · Workshops',
      id: 'Bimbingan · Konsultasi · Lokakarya',
    },
    sections: [
      {
        id: 'men-sec-1',
        heading: {
          en: 'Pendampingan Arsitektur Portofolio dan Penulisan Studi Kasus',
          id: 'Pendampingan Arsitektur Portofolio dan Penulisan Studi Kasus',
        },
        dateOrMeta: { en: '60-Minute Working Session · Biweekly', id: 'Sesi Kerja 60 Menit · Dua Mingguan' },
        paragraphs: {
          en: [
            'Focused on editing sprawling project histories into clear, factual narratives where the candidate’s concrete decisions stand out clearly.',
          ],
          id: [
            'Berfokus pada penyuntingan riwayat proyek yang panjang menjadi narasi yang jernih dan faktual sehingga keputusan nyata kandidat terlihat dengan jelas.',
          ],
        },
      },
    ],
  },

  publications: {
    title: {
      en: 'Co-Authored Papers, Monographs, and Print Editions',
      id: 'Naskah Ilmiah, Monograf, dan Edisi Cetak Bersama',
    },
    lead: {
      en: 'Peer-reviewed articles, shared research monographs, and edited conference proceedings.',
      id: 'Artikel tinjauan sejawat, monograf riset bersama, dan prosiding konferensi terbit.',
    },
    metaLine: {
      en: 'Bibliography · 2019–2025',
      id: 'Bibliografi · 2019–2025',
    },
    sections: [
      {
        id: 'pub-sec-1',
        heading: {
          en: 'Rhythm and Measure in Southeast Asian Bilingual Web Monographs',
          id: 'Ritme dan Ukuran Kolom pada Monograf Web Dwibahasa Asia Tenggara',
        },
        dateOrMeta: { en: 'Co-authored Paper · Journal of Digital Editorial Form · 2024', id: 'Makalah Bersama · Jurnal Bentuk Editorial Digital · 2024' },
        paragraphs: {
          en: [
            'Presents empirical baseline typography benchmarks for formal personal websites and academic archives published simultaneously in Indonesian and English.',
          ],
          id: [
            'Menyajikan tolok ukur tipografi empiris bagi situs pribadi formal dan arsip akademik yang diterbitkan secara simultan dalam bahasa Indonesia dan Inggris.',
          ],
        },
      },
    ],
  },

  opportunities: {
    title: {
      en: 'Open Positions, Fellowships, and Shared Commissions',
      id: 'Posisi Terbuka, Beasiswa Riset, dan Peluang Kolaborasi',
    },
    lead: {
      en: 'Concrete openings for designers, front-end engineers, and researchers who care deeply about quiet craft.',
      id: 'Peluang nyata bagi perancang, insinyur front-end, dan peneliti yang menaruh perhatian pada mutu kriya yang tenang.',
    },
    metaLine: {
      en: 'Active Openings · Updated December 2025',
      id: 'Lowongan Aktif · Diperbarui Desember 2025',
    },
    sections: [
      {
        id: 'opp-sec-1',
        heading: {
          en: 'Research Associate — Editorial Design Systems',
          id: 'Peneliti Muda — Sistem Desain Editorial',
        },
        opportunityType: { en: 'Part-Time Fellowship', id: 'Beasiswa Paruh Waktu' },
        location: { en: 'Jakarta / Remote (UTC+7)', id: 'Jakarta / Jarak Jauh (WIB)' },
        deadline: { en: 'Applications due 30 January 2026', id: 'Batas pendaftaran 30 Januari 2026' },
        statusText: { en: 'Open', id: 'Terbuka' },
        paragraphs: {
          en: [
            'Collaborate on bilingual typography benchmarks, automated contrast testing, and semantic documentation across our upcoming digital archive releases.',
          ],
          id: [
            'Berkolaborasi menyusun tolok ukur tipografi dwibahasa, pengujian kontras otomatis, dan dokumentasi semantik untuk rilis arsip digital mendatang.',
          ],
        },
      },
      {
        id: 'opp-sec-2',
        heading: {
          en: 'Editorial Front-End Engineer (TypeScript & Motion)',
          id: 'Insinyur Front-End Editorial (TypeScript & Motion)',
        },
        opportunityType: { en: 'Project Contract · 6 Months', id: 'Kontrak Proyek · 6 Bulan' },
        location: { en: 'Remote · Asynchronous', id: 'Jarak Jauh · Asinkron' },
        deadline: { en: 'Applications due 15 February 2026', id: 'Batas pendaftaran 15 Februari 2026' },
        statusText: { en: 'Open', id: 'Terbuka' },
        paragraphs: {
          en: [
            'Build accessible reading views, crisp keyboard navigation, and zero-jank layout transitions for museum and university partners.',
          ],
          id: [
            'Membangun tampilan baca yang aksesibel, navigasi papan ketik yang presisi, serta transisi tata letak yang mulus bagi mitra museum dan universitas.',
          ],
        },
      },
    ],
  },
};

export const COLLABORATION_DETAIL_CONTENT: Record<string, RawCategoryEntry> = {
  'research-findings': {
    title: {
      en: 'Documented Research Findings on Bilingual Reading Calmness',
      id: 'Temuan Penelitian tentang Ketenangan Membaca Dwibahasa',
    },
    lead: {
      en: 'Key empirical findings comparing inherited typographic systems against homogenized interface defaults across 390 px and 1440 px viewports.',
      id: 'Temuan empiris utama yang membandingkan pewarisan sistem tipografi terhadap tampilan seragam pada lebar 390 px dan 1440 px.',
    },
    metaLine: {
      en: 'Research · Findings · Study Cycle 2024–2025',
      id: 'Riset · Temuan · Siklus Studi 2024–2025',
    },
    sections: [
      {
        id: 'find-1',
        heading: {
          en: 'Finding I: Parent-to-Detail Font Inheritance Preserves Spatial Memory',
          id: 'Temuan I: Pewarisan Huruf dari Kategori Induk ke Detail Menjaga Ingatan Spasial',
        },
        subheading: {
          en: 'Readers Immediately Recognize Category Context Without Re-Reading Breadcrumbs',
          id: 'Pembaca Langsung Mengenali Konteks Kategori Tanpa Perlu Membaca Ulang Breadcrumb',
        },
        dateOrMeta: { en: 'Primary Finding · 42 Participants · Statistical Confidence p < 0.01', id: 'Temuan Utama · 42 Partisipan · Signifikansi p < 0.01' },
        paragraphs: {
          en: [
            'When Level 2 detail pages inherited the exact serif or sans heading family of their Level 1 category—scaling size proportionally from 40–48 px down to 24–30 px subheadings—readers maintained seamless orientation when switching between deep detail panes and group overviews.',
          ],
          id: [
            'Ketika halaman detail level 2 mewarisi keluarga huruf serif maupun sans milik kategori level 1 induknya—menurunkan skala ukuran dari 40–48 px ke 24–30 px untuk subjudul—pembaca menjaga orientasi ruang tanpa terputus.',
          ],
        },
      },
      {
        id: 'find-2',
        heading: {
          en: 'Finding II: Unboxed Metadata Separators Outperform Colored Pill Clusters',
          id: 'Temuan II: Pemisah Metadata Tanpa Kotak Lebih Nyaman Dibaca daripada Kumpulan Pill Berwarna',
        },
        dateOrMeta: { en: 'Secondary Finding · Eye-Tracking Readability Review', id: 'Temuan Sekunder · Evaluasi Pelacakan Gerak Mata' },
        paragraphs: {
          en: [
            'Plain-text typographic separators paired with Source Sans 3 Regular metadata reduced horizontal saccade jitter compared to high-contrast bordered pill badges.',
          ],
          id: [
            'Pemisah tipografis polos dengan metadata Source Sans 3 Regular mengurangi lompatan gerak mata dibandingkan lencana kotak berbatas tegas.',
          ],
        },
      },
    ],
  },

  // Page 3 Verification: Opportunities -> Jobs

  'opportunities-roles': {
    title: {
      en: 'Open Jobs and Contributing Roles',
      id: 'Posisi Kerja dan Peran Kontributor Terbuka',
    },
    lead: {
      en: 'Clearly defined positions for editorial engineers, typographic researchers, and bilingual technical writers.',
      id: 'Posisi terdefinisi jelas bagi insinyur editorial, peneliti tipografi, dan penulis teknis dwibahasa.',
    },
    metaLine: {
      en: 'Opportunities · Jobs · 2 Open Roles & 1 Upcoming',
      id: 'Peluang · Posisi · 2 Posisi Terbuka & 1 Mendatang',
    },
    sections: [
      {
        id: 'job-1',
        heading: {
          en: 'Front-End Systems Engineer — Typography & Accessibility',
          id: 'Insinyur Sistem Front-End — Tipografi & Aksesibilitas',
        },
        opportunityType: { en: 'Full-Time · Studio Core', id: 'Penuh Waktu · Tim Inti Studio' },
        location: { en: 'Jakarta or Remote (UTC+7 / UTC+9)', id: 'Jakarta atau Jarak Jauh (WIB / JST)' },
        deadline: { en: 'Deadline: 28 February 2026', id: 'Tenggat: 28 Februari 2026' },
        statusText: { en: 'Open', id: 'Terbuka' },
        paragraphs: {
          en: [
            'Steward our centralized typography token registry, responsive CSS clamp geometry, and accessible keyboard navigation across desktop and mobile binder views.',
          ],
          id: [
            'Mengelola registri token tipografi terpusat, skala ukuran responsif, serta navigasi papan ketik yang aksesibel di seluruh tampilan binder desktop maupun ponsel.',
          ],
        },
      },
      {
        id: 'job-2',
        heading: {
          en: 'Bilingual Editorial Researcher (EN / ID Archives)',
          id: 'Peneliti Editorial Dwibahasa (Arsip EN / ID)',
        },
        opportunityType: { en: 'Part-Time Fellowship · 20 hrs/wk', id: 'Beasiswa Paruh Waktu · 20 jam/minggu' },
        location: { en: 'Remote · Indonesia / Japan', id: 'Jarak Jauh · Indonesia / Jepang' },
        deadline: { en: 'Deadline: 15 March 2026', id: 'Tenggat: 15 Maret 2026' },
        statusText: { en: 'Open', id: 'Terbuka' },
        paragraphs: {
          en: [
            'Author and refine formal Indonesian and English essay annotations, ensuring natural sentence length balance and culturally accurate terminology.',
          ],
          id: [
            'Menulis serta menyunting anotasi esai resmi berbahasa Indonesia dan Inggris dengan keseimbangan panjang kalimat serta akurasi istilah budaya.',
          ],
        },
      },
      {
        id: 'job-3',
        heading: {
          en: 'Archival Visual Archivist (Summer Residency)',
          id: 'Pengelola Arsip Visual (Residensi Musim Panas)',
        },
        opportunityType: { en: 'Residency · 12 Weeks', id: 'Residensi · 12 Minggu' },
        location: { en: 'Kyoto · Studio Fellowship', id: 'Kyoto · Beasiswa Studio' },
        deadline: { en: 'Cycle closed November 2025', id: 'Siklus ditutup November 2025' },
        statusText: { en: 'Closed', id: 'Ditutup' },
        paragraphs: {
          en: [
            'Archive photography plates, verify public-domain print editions, and prepare high-resolution cover scans for curated works.',
          ],
          id: [
            'Mengarsipkan lempeng foto, memverifikasi edisi cetak berizin, dan menyiapkan pindaian sampul beresolusi tinggi untuk kurasi karya.',
          ],
        },
      },
    ],
  },

  // Career Level 2 Detail Pages
};
