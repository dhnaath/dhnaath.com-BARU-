import type { RawCategoryEntry } from './types';

export const ABOUT_ME_CATEGORY_CONTENT: Record<string, RawCategoryEntry> = {
  profile: {
    ownerHighlight: 'Arka Pratama',
    title: {
      en: 'Arka Pratama — Independent Product Architect & Researcher',
      id: 'Arka Pratama — Arsitek Produk Independen & Peneliti',
    },
    lead: {
      en: 'Working at the intersection of calm editorial interfaces, design systems, and thoughtful software craftsmanship in Jakarta and Kyoto.',
      id: 'Bekerja pada titik temu antara antarmuka editorial yang tenang, sistem desain, dan rekayasa perangkat lunak yang cermat di Jakarta dan Kyoto.',
    },
    metaLine: {
      en: 'Based in Jakarta · Available for select advisory',
      id: 'Berbasis di Jakarta · Terbuka untuk konsultasi terpilih',
    },
    sections: [
      {
        id: 'profile-sec-1',
        heading: { en: 'Current Practice', id: 'Praktik Saat Ini' },
        dateOrMeta: { en: 'Independent Practice · 2022–Present', id: 'Praktik Independen · 2022–Sekarang' },
        paragraphs: {
          en: [
            'I help research groups, publishers, and quiet technology teams structure complex knowledge into interfaces people can read without fatigue. Every engagement begins with written inquiry before any screen is drawn.',
            'Outside client commissions, I maintain long-horizon reading notebooks, study typographic history, and collaborate with engineers building durable web tools.',
          ],
          id: [
            'Saya membantu kelompok riset, penerbit, dan tim teknologi menyusun pengetahuan yang kompleks menjadi antarmuka yang nyaman dibaca tanpa kelelahan visual. Setiap kerja sama selalu dimulai dengan catatan tertulis sebelum merancang layar.',
            'Di luar proyek klien, saya memelihara catatan bacaan jangka panjang, mempelajari sejarah tipografi, dan berkolaborasi dengan para insinyur untuk membangun perangkat web yang tahan lama.',
          ],
        },
      },
      {
        id: 'profile-sec-2',
        heading: { en: 'Languages & Correspondence', id: 'Bahasa & Korespondensi' },
        dateOrMeta: { en: 'Indonesian · English · Conversational Japanese', id: 'Bahasa Indonesia · Inggris · Jepang Percakapan' },
        paragraphs: {
          en: [
            'Written correspondence is always welcome for editorial exchanges, research dialogues, and long-term architectural reviews.',
          ],
          id: [
            'Korespondensi tertulis selalu terbuka untuk pertukaran gagasan editorial, dialog riset, maupun peninjauan arsitektur produk jangka panjang.',
          ],
        },
      },
    ],
  },

  biography: {
    title: {
      en: 'Chapters Drawn Across Three Cities',
      id: 'Bab Perjalanan Hidup di Tiga Kota',
    },
    lead: {
      en: 'Notes from a quiet childhood surrounded by drafting tables, university libraries, and the discipline of patient observation.',
      id: 'Catatan dari masa kecil yang tenang di sekitar meja gambar, perpustakaan kampus, dan kebiasaan mengamati dengan sabar.',
    },
    metaLine: {
      en: 'Personal Archive · 1994–Present',
      id: 'Arsip Pribadi · 1994–Sekarang',
    },
    sections: [
      {
        id: 'bio-sec-1',
        heading: {
          en: 'Chapter I: Paper Margins and Drafting Rulers',
          id: 'Bab I: Pinggiran Kertas dan Penggaris Gambar',
        },
        dateOrMeta: { en: '1994–2008 · Yogyakarta', id: '1994–2008 · Yogyakarta' },
        paragraphs: {
          en: [
            'My earliest memories smell faintly of ammonia blueprints and cedar pencils. Before personal computers reached our neighborhood, evenings were spent sorting bound architectural journals on the living room floor.',
            'That slow apprenticeship in looking closely taught me that generous margins are never empty space; they are the room where thought settles.',
          ],
          id: [
            'Ingatan paling awal saya selalu lekat dengan aroma cetak biru dan pensil kayu. Sebelum komputer pribadi hadir di lingkungan rumah kami, malam hari kerap dihabiskan untuk menata majalah arsitektur di lantai ruang tamu.',
            'Kebiasaan mengamati secara perlahan itu mengajarkan bahwa margin yang lega bukanlah ruang kosong; melainkan ruang tempat pikiran beristirahat.',
          ],
        },
      },
      {
        id: 'bio-sec-2',
        heading: {
          en: 'Chapter II: Discovering Human-Centered Systems',
          id: 'Bab II: Menemukan Sistem yang Berpusat pada Manusia',
        },
        dateOrMeta: { en: '2012–2019 · Bandung & Singapore', id: '2012–2019 · Bandung & Singapura' },
        paragraphs: {
          en: [
            'University coursework introduced formal information theory alongside classic book typography. Bridging those two worlds remains the core thread of my work today.',
          ],
          id: [
            'Bangku kuliah mempertemukan teori informasi formal dengan tipografi buku klasik. Menjembatani kedua dunia tersebut menjadi benang merah utama karya saya hingga hari ini.',
          ],
        },
      },
    ],
  },

  education: {
    title: {
      en: 'Academic Foundations in Information & Editorial Form',
      id: 'Fondasi Akademik dalam Informasi dan Bentuk Editorial',
    },
    lead: {
      en: 'Formal study in visual communication, computational typography, and civic archive systems.',
      id: 'Studi formal dalam komunikasi visual, tipografi komputasional, dan sistem arsip publik.',
    },
    metaLine: {
      en: 'M.Des. Information Architecture · B.Sc. Computer Science',
      id: 'Magister Arsitektur Informasi · Sarjana Ilmu Komputer',
    },
    sections: [
      {
        id: 'edu-sec-1',
        heading: {
          en: 'Master of Design in Information Systems & Editorial Computation',
          id: 'Magister Desain pada Sistem Informasi & Komputasi Editorial',
        },
        subheading: {
          en: 'Thesis: Legibility Thresholds in Bilingual Digital Reading Environments',
          id: 'Tesis: Ambang Keterbacaan dalam Lingkungan Baca Digital Dwibahasa',
        },
        dateOrMeta: { en: 'Kyoto Institute of Design · 2016–2018', id: 'Institut Desain Kyoto · 2016–2018' },
        paragraphs: {
          en: [
            'Investigated how bilingual line length, optical weights, and serif-sans pairing affect sustained comprehension across multi-script archives.',
          ],
          id: [
            'Meneliti bagaimana panjang baris dwibahasa, bobot optis huruf, serta pasangan serif dan sans-serif memengaruhi pemahaman baca jangka panjang pada arsip digital.',
          ],
        },
      },
      {
        id: 'edu-sec-2',
        heading: {
          en: 'Bachelor of Science in Computer Science & Interactive Media',
          id: 'Sarjana Ilmu Komputer & Media Interaktif',
        },
        dateOrMeta: { en: 'Institut Teknologi Bandung · 2012–2016', id: 'Institut Teknologi Bandung · 2012–2016' },
        paragraphs: {
          en: [
            'Focused on human-computer interaction, rendering performance, and structured hypertext indexing for independent journals.',
          ],
          id: [
            'Berfokus pada interaksi manusia-komputer, kinerja perenderan antarmuka, serta pengindeksan hiperteks terstruktur untuk jurnal independen.',
          ],
        },
      },
    ],
  },

  character: {
    title: {
      en: 'Values and Quiet Philosophy',
      id: 'Nilai dan Filsafat Keseharian',
    },
    lead: {
      en: 'Principles held steady across shifting tools, deadlines, and creative seasons.',
      id: 'Prinsip yang dijaga tetap ajek di tengah perubahan alat, tenggat, dan musim berkarya.',
    },
    metaLine: {
      en: 'Ethics · Temperament · Daily Discipline',
      id: 'Etika · Sikap · Disiplin Harian',
    },
    sections: [
      {
        id: 'char-sec-1',
        heading: { en: 'Values', id: 'Nilai Utama' },
        paragraphs: {
          en: [
            'Clarity precedes ornament. When a sentence or structure cannot stand calmly in plain ink on paper, visual decoration only disguises uncertainty.',
            'Respect for the reader’s attention is an ethical obligation, not merely a stylistic preference.',
          ],
          id: [
            'Kejelasan selalu mendahului hiasan. Ketika sebuah kalimat atau struktur belum mampu berdiri tenang di atas kertas, ornamen hanya menutupi keraguan.',
            'Menghormati perhatian pembaca merupakan tanggung jawab etis, bukan sekadar pilihan gaya visual.',
          ],
        },
      },
      {
        id: 'char-sec-2',
        heading: { en: 'Philosophy', id: 'Filsafat Kerja' },
        paragraphs: {
          en: [
            'Good digital rooms should feel like a quiet library after rain: warm light, clear labels, unhurried proportions, and nothing shouting for applause.',
          ],
          id: [
            'Ruang digital yang baik seharusnya terasa seperti perpustakaan yang tenang selepas hujan: cahaya lembut, penanda yang jelas, proporsi yang tidak terburu-buru, dan tanpa hal yang berteriak mencari perhatian.',
          ],
        },
      },
    ],
  },

  approach: {
    title: {
      en: 'From Ambiguous Questions to Deliberate Form',
      id: 'Dari Pertanyaan Terbuka Menuju Keputusan Terukur',
    },
    lead: {
      en: 'A structured practice balancing careful reading, system modeling, and verifiable engineering.',
      id: 'Praktik terstruktur yang memadukan pembacaan cermat, pemodelan sistem, dan rekayasa yang dapat diuji.',
    },
    metaLine: {
      en: 'Methodology · Strategy · Execution',
      id: 'Metodologi · Strategi · Eksekusi',
    },
    sections: [
      {
        id: 'app-sec-1',
        heading: {
          en: 'Pengambilan Keputusan Berbasis Bukti dan Konteks',
          id: 'Pengambilan Keputusan Berbasis Bukti dan Konteks',
        },
        dateOrMeta: { en: 'Stage 01 · Problem Framing', id: 'Tahap 01 · Perumusan Masalah' },
        paragraphs: {
          en: [
            'Every design or architectural question is translated into explicit trade-offs: latency vs. depth, density vs. legibility, flexibility vs. conceptual integrity.',
          ],
          id: [
            'Setiap persoalan desain maupun arsitektur diterjemahkan menjadi pertimbangan eksplisit: antara kedalaman dan kecepatan, kepadatan dan keterbacaan, serta keluwesan dan keutuhan konsep.',
          ],
        },
      },
      {
        id: 'app-sec-2',
        heading: {
          en: 'Iterative Prototyping & Reader Validation',
          id: 'Purwarupa Bertahap & Validasi Pembaca',
        },
        dateOrMeta: { en: 'Stage 02 · Synthesis & Build', id: 'Tahap 02 · Sintesis & Pembangunan' },
        paragraphs: {
          en: [
            'Real prototypes built in semantic HTML, CSS, and TypeScript reveal edge cases that static mockups hide—especially across 390 px mobile screens and 1440 px desktop reading panes.',
          ],
          id: [
            'Purwarupa nyata dalam HTML semantik, CSS, dan TypeScript menyingkap hal-hal detail yang kerap tersembunyi di desain statis—terutama pada layar ponsel 390 px dan layar desktop 1440 px.',
          ],
        },
      },
    ],
  },

  career: {
    title: {
      en: 'Roles Across Publishing, Research, and Product Teams',
      id: 'Perjalanan Karier di Dunia Penerbitan, Riset, dan Produk',
    },
    lead: {
      en: 'Twelve years shaping digital reading tools, scholarly archives, and resilient design systems.',
      id: 'Dua belas tahun merancang perangkat baca digital, arsip ilmiah, dan sistem desain yang tangguh.',
    },
    metaLine: {
      en: '2016–Present · Full-Time & Advisory Positions',
      id: '2016–Sekarang · Posisi Penuh Waktu & Penasihat',
    },
    sections: [
      {
        id: 'car-sec-1',
        heading: { en: 'Principal Design Technologist', id: 'Teknolog Desain Utama' },
        roleOrOrg: { en: 'Nusantara Civic Archive Foundation', id: 'Yayasan Arsip Sipil Nusantara' },
        period: { en: '2021–Present · Jakarta', id: '2021–Sekarang · Jakarta' },
        paragraphs: {
          en: [
            'Leading typographic standards, searchable bilingual manuscript pipelines, and editorial interface architecture for 40,000+ digitized historical documents.',
          ],
          id: [
            'Memimpin standar tipografi, alur pencarian manuskrip dwibahasa, serta arsitektur antarmuka editorial bagi lebih dari 40.000 dokumen sejarah terdigitalisasi.',
          ],
        },
      },
      {
        id: 'car-sec-2',
        heading: { en: 'Senior Product Designer & Systems Engineer', id: 'Perancang Produk Senior & Insinyur Sistem' },
        roleOrOrg: { en: 'Kanso Publishing Systems', id: 'Kanso Publishing Systems' },
        period: { en: '2018–2021 · Kyoto & Remote', id: '2018–2021 · Kyoto & Jarak Jauh' },
        paragraphs: {
          en: [
            'Architected multi-script typesetting primitives and collaborative annotation workflows for independent monographs and academic presses.',
          ],
          id: [
            'Merancang fondasi tata letak multi-aksara dan alur anotasi kolaboratif bagi penerbitan monograf independen dan pers akademik.',
          ],
        },
      },
    ],
  },

  portfolio: {
    title: {
      en: 'Selected Systems and Editorial Works Built',
      id: 'Karya Sistem dan Proyek Editorial Pilihan',
    },
    lead: {
      en: 'Projects where information architecture, custom typography, and tactile engineering converge.',
      id: 'Proyek tempat arsitektur informasi, tipografi khusus, dan rekayasa antarmuka yang taktil bertemu.',
    },
    metaLine: {
      en: 'Featured Case Studies · 2020–2025',
      id: 'Studi Kasus Pilihan · 2020–2025',
    },
    sections: [
      {
        id: 'port-sec-1',
        heading: {
          en: 'Arka Digital Binder & Bilingual Taxonomy System',
          id: 'Binder Kurasi Digital Arka & Sistem Taksonomi Dwibahasa',
        },
        roleOrOrg: { en: 'Architecture, Typography & Motion Engineering', id: 'Arsitektur, Tipografi & Rekayasa Gerak' },
        period: { en: '2025 · Independent Studio Release', id: '2025 · Rilis Studio Independen' },
        paragraphs: {
          en: [
            'Engineered a physical three-volume binder divider metaphor with category-specific font inheritance, zero-shift ribbon physics, and synchronized English–Indonesian navigation.',
          ],
          id: [
            'Merancang metafora pembatas binder fisik tiga jilid dengan pewarisan font per kategori, fisika pita tab presisi tinggi, serta navigasi sinkron bahasa Inggris–Indonesia.',
          ],
        },
      },
      {
        id: 'port-sec-2',
        heading: {
          en: 'Archipelago Herbarium Reading Atlas',
          id: 'Atlas Bacaan Herbarium Nusantara',
        },
        roleOrOrg: { en: 'Lead Product Architect & Front-End Lead', id: 'Arsitek Produk Utama & Pimpinan Front-End' },
        period: { en: '2023 · Cultural Research Commission', id: '2023 · Komisi Riset Budaya' },
        paragraphs: {
          en: [
            'Paired historical botanical plates with calm long-form commentary, keyboard-navigable index cards, and dual-script taxonomy search.',
          ],
          id: [
            'Memadukan ilustrasi botani bersejarah dengan esai panjang yang tenang, kartu indeks ramah papan ketik, serta pencarian taksonomi dwibahasa.',
          ],
        },
      },
    ],
  },

  // PAGE 2 — LIBRARY
};

export const ABOUT_ME_DETAIL_CONTENT: Record<string, RawCategoryEntry> = {
  'biography-early-life': {
    title: {
      en: 'Childhood: Blueprints, Notebooks, and Slow Reading',
      id: 'Masa Kecil: Cetak Biru, Buku Catatan, dan Membaca Perlahan',
    },
    lead: {
      en: 'Growing up in Yogyakarta taught me to look closely at margins, paper grain, and quiet craftsmanship before screens arrived.',
      id: 'Tumbuh di Yogyakarta mengajarkan saya memperhatikan garis tepi, serat kertas, dan ketelitian kerja sebelum hadirnya layar digital.',
    },
    metaLine: {
      en: 'Biography · Childhood · 1994–2008',
      id: 'Biografi · Masa Kecil · 1994–2008',
    },
    sections: [
      {
        id: 'childhood-1',
        heading: {
          en: 'The Cedar Desk and Afternoon Sun',
          id: 'Meja Kayu Jati dan Cahaya Sore',
        },
        dateOrMeta: { en: '1999–2004 · Kotabaru, Yogyakarta', id: '1999–2004 · Kotabaru, Yogyakarta' },
        paragraphs: {
          en: [
            'Every afternoon after school, a stack of discarded engineering trace paper became my playground. Rather than drawing scenes, I preferred indexing imagined libraries—numbering small spine labels in careful ink and arranging notebooks by subject color.',
            'Those quiet hours established a lifelong preference for calm structure: titles clearly set apart from dates, generous space around every paragraph, and tools chosen for durability rather than novelty.',
          ],
          id: [
            'Setiap sore sepulang sekolah, tumpukan kertas kalkir bekas gambar teknik menjadi tempat bermain saya. Alih-alih menggambar bebas, saya lebih senang menyusun indeks perpustakaan khayalan—menomori label punggung buku dengan tinta dan mengelompokkannya menurut warna.',
            'Jam-jam sunyi itu menanamkan kegemaran seumur hidup pada struktur yang tenang: judul yang terpisah jelas dari tanggal, ruang lega di sekeliling paragraf, serta perkakas yang dipilih karena ketahanannya.',
          ],
        },
      },
      {
        id: 'childhood-2',
        heading: {
          en: 'Saturday Walks to the Corner Reading Room',
          id: 'Jalan Kaki Sabtu Pagi ke Taman Bacaan',
        },
        dateOrMeta: { en: '2005–2008 · Taman Bacaan Rakyat', id: '2005–2008 · Taman Bacaan Rakyat' },
        paragraphs: {
          en: [
            'Comparing translated Indonesian paperbacks alongside original English essays first sparked my interest in bilingual editing—noticing how the exact same idea requires different line rhythms in each language.',
          ],
          id: [
            'Membandingkan buku saku terjemahan Indonesia berdampingan dengan esai berbahasa Inggris memantik minat pertama saya pada penyuntingan dwibahasa—melihat bagaimana gagasan yang sama membutuhkan ritme baris yang berbeda.',
          ],
        },
      },
    ],
  },

  'biography-roots': {
    title: {
      en: 'Roots: Pontianak and the Environment That Shaped Me',
      id: 'Asal: Pontianak dan Lingkungan yang Membentuk Diri',
    },
    lead: {
      en: 'The place where I was raised, the family atmosphere, and the neighborhood rhythms that left a lasting imprint.',
      id: 'Tempat dibesarkan, suasana keluarga, serta lingkungan keseharian di Kalimantan Barat yang meninggalkan kesan mendalam.',
    },
    metaLine: {
      en: 'Biography · Roots · Pontianak, West Kalimantan',
      id: 'Biografi · Asal · Pontianak, Kalimantan Barat',
    },
    sections: [
      {
        id: 'roots-1',
        heading: {
          en: 'Growing Up by the Kapuas',
          id: 'Tumbuh di Kota Khatulistiwa',
        },
        dateOrMeta: { en: 'Pontianak · Early Environment', id: 'Pontianak · Lingkungan Awal' },
        paragraphs: {
          en: [
            'Growing up in Pontianak taught me early on how geography shapes daily rhythm—from river crossings and port logistics to warm, practical family conversations at home.',
            'Those early surroundings nurtured a quiet steadiness: observing how things move, caring for small details, and staying grounded regardless of how far later journeys reach.',
          ],
          id: [
            'Tumbuh besar di Pontianak mengenalkan saya sejak dini pada bagaimana geografi membentuk ritme hidup—dari jalur sungai dan distribusi barang hingga suasana keluarga yang hangat dan bersahaja di rumah.',
            'Lingkungan awal tersebut menumbuhkan ketenangan yang membumi: terbiasa mengamati bagaimana segala sesuatu bergerak, merawat hal-hal kecil, dan menjaga pijakan ke mana pun langkah pergi.',
          ],
        },
      },
    ],
  },

  'biography-chapters': {
    title: {
      en: 'Chapters: Moving Away, Studying Logistics, and Living Independently',
      id: 'Babak: Saat Mulai Merantau hingga Hidup Mandiri',
    },
    lead: {
      en: 'Distinct seasons of life—from leaving West Kalimantan for Bandung to stepping into independent operational work.',
      id: 'Fase-fase kehidupan dengan tema tersendiri—mulai dari Saat Mulai Merantau ke Bandung hingga Tahun Pertama Hidup Mandiri.',
    },
    metaLine: {
      en: 'Biography · Chapters · 2022–Present',
      id: 'Biografi · Babak · 2022–Sekarang',
    },
    sections: [
      {
        id: 'chapters-1',
        heading: {
          en: 'Chapter I: Saat Mulai Merantau (Bandung, 2022)',
          id: 'Babak I: Saat Mulai Merantau (Bandung, 2022)',
        },
        dateOrMeta: { en: '2022–2025 · Bandung, West Java', id: '2022–2025 · Bandung, Jawa Barat' },
        paragraphs: {
          en: [
            'Moving from Pontianak to Bandung to pursue D4 Business Logistics at ULBI marked my first extended season away from home—learning to manage daily routines, academic rigor, and unfamiliar city streets on my own.',
          ],
          id: [
            'Berangkat dari Pontianak menuju Bandung untuk menempuh studi D4 Logistik Bisnis di ULBI menjadi fase pertama hidup jauh dari keluarga—belajar mengatur rutinitas, tuntutan kuliah, dan ritme kota baru secara mandiri.',
          ],
        },
      },
      {
        id: 'chapters-2',
        heading: {
          en: 'Chapter II: Tahun Pertama Hidup Mandiri & Penempatan Lapangan',
          id: 'Babak II: Tahun Pertama Hidup Mandiri & Penempatan Lapangan',
        },
        dateOrMeta: { en: '2024–Present · Bandung · Kapuas Hulu · Sintang · Pontianak', id: '2024–Sekarang · Bandung · Kapuas Hulu · Sintang · Pontianak' },
        paragraphs: {
          en: [
            'Stepping from university classrooms into dealership warehousing at Auto2000 Pasteur, border-region postal counters in Lanjak and Putussibau, and regional supervision in Sintang turned independence from an abstract idea into daily practice.',
          ],
          id: [
            'Melangkah dari ruang kuliah menuju gudang suku cadang Auto2000 Pasteur, loket pos wilayah perbatasan di Lanjak dan Putussibau, hingga pengawasan wilayah di Sintang menjadikan kemandirian sebuah praktik nyata sehari-hari.',
          ],
        },
      },
    ],
  },

  'biography-influences': {
    title: {
      en: 'Influences: People, Craft, and Moments That Shaped My Perspective',
      id: 'Pengaruh: Sosok, Karya, dan Momen yang Membentuk Cara Pandang',
    },
    lead: {
      en: 'Mentors, quiet operational practitioners, and pivotal field moments that reshaped how I look at work and service.',
      id: 'Sosok pembimbing, praktisi lapangan, dan satu momen penentu yang mengubah cara saya memandang ketelitian kerja dan pelayanan.',
    },
    metaLine: {
      en: 'Biography · Influences · Perspective & Mentorship',
      id: 'Biografi · Pengaruh · Cara Pandang & Pembelajaran',
    },
    sections: [
      {
        id: 'influences-1',
        heading: {
          en: 'Learning Discipline from Frontline Practitioners',
          id: 'Belajar Ketelitian dari Praktisi Garis Depan',
        },
        dateOrMeta: { en: 'Field Mentorship · 2024–2025', id: 'Pembelajaran Lapangan · 2024–2025' },
        paragraphs: {
          en: [
            'Working alongside senior parts technicians and branch managers showed me that reliability is never loud. One afternoon reconciling physical spare-part bins and daily cash backsheets to the exact rupiah taught me that patience and accuracy are forms of respect for everyone down the line.',
          ],
          id: [
            'Bekerja bersama Partman senior dan pimpinan cabang mengajarkan bahwa keandalan kerja tidak pernah berisik. Satu sore saat mencocokkan rak fisik suku cadang dan laporan backsheet kas hingga selisih nol rupiah menyadarkan saya bahwa kesabaran dan ketelitian adalah bentuk penghormatan bagi semua orang dalam sistem.',
          ],
        },
      },
    ],
  },

  'biography-milestones': {
    title: {
      en: 'Milestones: Key Turning Points Along the Timeline',
      id: 'Tonggak: Peristiwa Penting dalam Linimasa Hidup',
    },
    lead: {
      en: 'Each entry marks a year, a turning point, and what shifted afterward.',
      id: 'Keputusan dan peristiwa penting dalam linimasa—memuat tahun, kejadian, serta apa yang berubah setelahnya.',
    },
    metaLine: {
      en: 'Biography · Milestones · 2022–2026',
      id: 'Biografi · Tonggak · 2022–2026',
    },
    sections: [
      {
        id: 'milestones-2022',
        heading: {
          en: '2022 — Beginning D4 Business Logistics at ULBI Bandung',
          id: '2022 — Memulai Studi D4 Logistik Bisnis di ULBI Bandung',
        },
        dateOrMeta: { en: '2022/2023 Odd Intake · Bandung', id: 'Angkatan 2022/2023 Ganjil · Bandung' },
        paragraphs: {
          en: [
            'Left Pontianak to pursue applied logistics in Bandung. Shifted my daily horizon from familiar home routines to supply chain analysis, operations research, and independent student life.',
          ],
          id: [
            'Merantau ke Bandung untuk mendalami logistik terapan di ULBI. Mengubah cara pandang dari keseharian di daerah asal menuju pemetaan rantai pasok, riset operasional, dan kemandirian penuh.',
          ],
        },
      },
      {
        id: 'milestones-2024',
        heading: {
          en: '2024–2025 — Industry Placements at Auto2000 & PT Pos Indonesia',
          id: '2024–2025 — Praktik Lapangan di Auto2000 & PT Pos Indonesia',
        },
        dateOrMeta: { en: 'Oct 2024 – Jun 2025 · Bandung & West Kalimantan', id: 'Okt 2024 – Jun 2025 · Bandung & Kalimantan Barat' },
        paragraphs: {
          en: [
            'Completed consecutive operational internships in automotive WMS warehousing and state postal counter/field supervision—transforming classroom theory into verified frontline execution.',
          ],
          id: [
            'Menuntaskan magang beruntun di gudang suku cadang berbasis WMS dan operasional loket serta pengawasan pos—mengubah teori kuliah menjadi eksekusi lapangan yang teruji.',
          ],
        },
      },
      {
        id: 'milestones-2025',
        heading: {
          en: '2025 — Graduating S.Tr.Log. & First Contract Role in Putussibau',
          id: '2025 — Lulus S.Tr.Log. & Penugasan Kontrak di Putussibau',
        },
        dateOrMeta: { en: 'August 29, 2025 · GPA 3.26 / 149 Credits', id: '29 Agustus 2025 · IPK 3,26 / 149 SKS' },
        paragraphs: {
          en: [
            'Completed 54 courses and ServQual–IPA–CSI thesis research with predicate Sangat Memuaskan, then stepped directly into lending operations at KopnusPos KCP Putussibau.',
          ],
          id: [
            'Menyelesaikan 54 mata kuliah (149 SKS) dan skripsi ServQual–IPA–CSI dengan predikat Sangat Memuaskan, lalu langsung terjun ke peran kontrak Account Officer Lending di KopnusPos KCP Putussibau.',
          ],
        },
      },
    ],
  },

  'biography-places': {
    title: {
      en: 'Places: Rooms, Campuses, and Streets That Stay With Me',
      id: 'Tempat: Ruang, Kampus, dan Kota yang Punya Arti',
    },
    lead: {
      en: 'Specific corners of cities, campuses, and workplaces tied to distinct chapters of my life.',
      id: 'Sudut sekolah, kampus, tempat tinggal, dan kota penugasan yang lekat dengan fase-fase tertentu dalam perjalanan hidup.',
    },
    metaLine: {
      en: 'Biography · Places · Pontianak · Bandung · Kapuas Hulu',
      id: 'Biografi · Tempat · Pontianak · Bandung · Kapuas Hulu',
    },
    sections: [
      {
        id: 'places-1',
        heading: {
          en: 'Selasar Kampus ULBI, Sarijadi — Bandung',
          id: 'Selasar Kampus ULBI, Sarijadi — Bandung',
        },
        dateOrMeta: { en: '2022–2025 · Academic Home', id: '2022–2025 · Ruang Akademik' },
        paragraphs: {
          en: [
            'The open third-floor courtyard and orange-white corridors of ULBI remain the backdrop to late-afternoon thesis revisions, group logistics simulations, and long conversations with classmates.',
          ],
          id: [
            'Selasar lantai tiga serta koridor oranye-putih kampus ULBI menjadi latar bagi revisi skripsi sore hari, simulasi rantai pasok, dan diskusi panjang bersama rekan seangkatan.',
          ],
        },
      },
      {
        id: 'places-2',
        heading: {
          en: 'Auto2000 Pasteur & Border Service Counters in West Kalimantan',
          id: 'Bengkel Suku Cadang Pasteur & Loket Pos Pedalaman Kalbar',
        },
        dateOrMeta: { en: '2024–2025 · Field Workplaces', id: '2024–2025 · Ruang Kerja Lapangan' },
        paragraphs: {
          en: [
            'From neat coded spare-part racks on Jalan Djunjunan to quiet morning preparations at KCP Lanjak and Putussibau, each workspace left a distinct sense of purpose.',
          ],
          id: [
            'Dari deretan rak suku cadang berkode rapi di Jalan Djunjunan hingga persiapan pagi di KCP Lanjak dan Putussibau, setiap tempat kerja menyisakan makna dan ritme tersendiri.',
          ],
        },
      },
    ],
  },

  'biography-firsts': {
    title: {
      en: 'Firsts: Memorable Beginnings on My Own Terms',
      id: 'Permulaan: Pengalaman Pertama yang Berkesan',
    },
    lead: {
      en: 'First time moving away from home, first real operational shift, and first commitments chosen independently.',
      id: 'Pengalaman pertama kali merantau, bekerja di lapangan, maupun memulai sesuatu atas keputusan sendiri.',
    },
    metaLine: {
      en: 'Biography · Firsts · Stepping Out',
      id: 'Biografi · Permulaan · Langkah Pertama',
    },
    sections: [
      {
        id: 'firsts-1',
        heading: {
          en: 'First Solo Flight Across Islands, First Warehouse Shift',
          id: 'Merantau Lintas Pulau Pertama & Shift Gudang Pertama',
        },
        dateOrMeta: { en: '2022 & 2024 · Bandung', id: '2022 & 2024 · Bandung' },
        paragraphs: {
          en: [
            'Packing a single suitcase from Pontianak to Bandung in 2022 was my first lesson in building a life from scratch. Two years later, stepping onto the Auto2000 Pasteur parts floor for my first real shift turned years of reading into tangible responsibility.',
          ],
          id: [
            'Mengemas koper dari Pontianak menuju Bandung pada 2022 menjadi pelajaran pertama membangun keseharian dari nol. Dua tahun berselang, memasuki lantai gudang Auto2000 Pasteur untuk shift pertama mengubah catatan kuliah menjadi tanggung jawab nyata.',
          ],
        },
      },
    ],
  },

  'biography-decisions': {
    title: {
      en: 'Decisions: Choices That Redirected My Path',
      id: 'Keputusan: Pilihan yang Mengubah Arah Hidup',
    },
    lead: {
      en: 'Moments where weighing options carefully reshaped my direction—including how I think about future second-degree study.',
      id: 'Pilihan-pilihan penting yang mengubah arah perjalanan—termasuk pertimbangan apabila kelak menempuh S1 kedua.',
    },
    metaLine: {
      en: 'Biography · Decisions · Deliberate Crossroads',
      id: 'Biografi · Keputusan · Persimpangan Terukur',
    },
    sections: [
      {
        id: 'decisions-1',
        heading: {
          en: 'Choosing Applied Logistics—and Leaving Room for a Second Degree',
          id: 'Memilih Vokasi Logistik & Ruang untuk Studi Lanjut / S1 Kedua',
        },
        dateOrMeta: { en: '2022–Present · Academic & Career Crossroads', id: '2022–Sekarang · Pilihan Akademik & Karier' },
        paragraphs: {
          en: [
            'Choosing a vocational D4 track over a purely theoretical path grounded my thinking in real operations. Looking ahead, if I ever pursue a second bachelor’s degree, this space holds the reasoning—what fields I weighed, what gaps experience revealed, and why returning to study makes sense.',
          ],
          id: [
            'Memilih jalur sarjana terapan D4 dibanding jalur teoretis murni menambatkan cara berpikir saya pada praktik operasional nyata. Ke depan, apabila kelak memutuskan mengambil S1 kedua, bagian ini mencatat pertimbangan yang diambil—celah keilmuan yang ditemui di lapangan dan alasan kuat untuk kembali duduk di bangku kuliah.',
          ],
        },
      },
    ],
  },

  'biography-memories': {
    title: {
      en: 'Memories: Small Moments That Outlast Timelines',
      id: 'Kenangan: Momen Kecil yang Masih Terjaga Jelas',
    },
    lead: {
      en: 'Quiet conversations, family habits, and small everyday scenes that reveal parts of life no resume timeline can hold.',
      id: 'Satu percakapan, kebiasaan keluarga, atau kejadian sederhana yang memperlihatkan sisi diri di luar linimasa formal.',
    },
    metaLine: {
      en: 'Biography · Memories · Quiet Details',
      id: 'Biografi · Kenangan · Detail Keseharian',
    },
    sections: [
      {
        id: 'memories-1',
        heading: {
          en: 'Morning Tea, Rain on Tin Roofs, and Late-Night Notebooks',
          id: 'Obrolan Pagi, Hujan Sore, dan Catatan Tengah Malam',
        },
        dateOrMeta: { en: 'Everyday Recollections', id: 'Ingatan Keseharian' },
        paragraphs: {
          en: [
            'Between formal dates and job titles live smaller scenes: unhurried family mornings in Pontianak, rain drumming across Bandung rooftops while reviewing survey tables, and brief conversations with customers who remembered a name.',
            'Those quiet fragments explain far more about how I work and care than any single line on a transcript.',
          ],
          id: [
            'Di sela tanggal resmi dan jabatan kerja tersimpan potongan yang lebih sunyi: pagi santai bersama keluarga di Pontianak, derai hujan di atap Bandung saat menelaah tabel kuesioner, hingga obrolan singkat di loket bersama warga yang mengingat nama kita.',
            'Potongan-potongan sederhana itulah yang kerap bercerita lebih jujur tentang siapa saya dibanding sebaris angka di transkrip.',
          ],
        },
      },
    ],
  },

  // Page 2 Verification: Works -> Film

  'career-internships': {
    title: {
      en: 'Internships: Operations, Counter Reconciliation & Parts Warehousing',
      id: 'Magang: Operasional Kantor Pos & Gudang Suku Cadang Otomotif',
    },
    lead: {
      en: 'Field operational placements across state postal services at PT Pos Indonesia (Persero) and automotive spare-parts inventory management at TSO–Auto2000 (PT Astra International Tbk).',
      id: 'Pengalaman praktik kerja langsung di layanan loket, keuangan, dan distribusi PT Pos Indonesia (Persero) serta pengelolaan gudang suku cadang otomotif di TSO–Auto2000 (PT Astra International Tbk).',
    },
    metaLine: {
      en: 'Career · Internships · October 2024 – June 2025',
      id: 'Karier · Magang · Oktober 2024 – Juni 2025',
    },
    sections: [
      {
        id: 'car-intern-pos-abm',
        heading: {
          en: 'Assistant Branch Manager',
          id: 'Assistant Branch Manager',
        },
        roleOrOrg: {
          en: 'PosIND — PT Pos Indonesia (Persero) · Kantor PosIND KCP Lanjak 78766',
          id: 'PosIND — PT Pos Indonesia (Persero) · Kantor PosIND KCP Lanjak 78766',
        },
        period: {
          en: 'March 3 – April 9, 2025 · Internship',
          id: '3 Maret s.d. 9 April 2025 · Magang (Internship)',
        },
        dateOrMeta: {
          en: 'Focus: State-Owned Enterprise · Danantara · Administration · Operations · Marketing',
          id: 'Fokus: BUMN · Danantara · Administrasi · Operasional · Marketing',
        },
        externalUrl:
          'https://drive.google.com/file/d/1KOLOerblpTaKTIVoJdEpZKFegU5Yg4Kz/view?usp=sharing',
        paragraphs: {
          en: [
            'Handled daily branch counter operations, cash custody, PosPay transactions, customer identity verification, and government social assistance disbursement under branch leadership.',
          ],
          id: [
            'Menjalankan operasional loket harian cabang, pengelolaan kas, transaksi PosPay, verifikasi identitas nasabah, serta penyaluran bantuan sosial pemerintah bersama Branch Manager.',
          ],
        },
        bullets: {
          en: [
            'Prepared cash for bank deposits, filled out deposit slips, and conducted daily cash reconciliation to ensure physical cash matched system records.',
            'Closed the cashier counter system daily by preparing backsheet reports, and investigated and resolved any fund discrepancies.',
            'Processed and recorded various customer bill payments through the PosPay Loket system and issued valid transaction receipts.',
            'Verified the authenticity and completeness of customer identity documents (ID card/Family Card) for account reactivation or dormant accounts.',
            'Verified documents for the distribution of Ministry of Social Affairs Cash Social Assistance (BST), disbursed funds according to procedures, and maintained the document audit trail with the Branch Manager.',
          ],
          id: [
            'Mempersiapkan uang tunai untuk setoran bank, mengisi slip setoran, serta melakukan rekonsiliasi kas harian guna memastikan kesesuaian fisik uang dengan catatan sistem.',
            'Menutup sistem loket kasir secara harian dengan menyusun laporan backsheet, serta menyelidiki dan menyelesaikan apabila terjadi selidih dana.',
            'Memproses dan mencatat pembayaran berbagai tagihan pelanggan melalui sistem PosPay Loket serta menerbitkan bukti transaksi/tanda terima yang sah.',
            'Memeriksa keaslian dan kelengkapan dokumen identitas pelanggan (KTP/KK) untuk keperluan reaktivasi akun atau rekening tidak aktif.',
            'Memverifikasi dokumen penyaluran Bantuan Sosial Tunai (BST) Kemensos, mencairkan dana sesuai prosedur, serta menjaga jejak audit dokumen bersama Branch Manager.',
          ],
        },
      },
      {
        id: 'car-intern-pos-spv',
        heading: {
          en: 'Assistant Supervisor',
          id: 'Assistant Supervisor',
        },
        roleOrOrg: {
          en: 'PosIND — PT Pos Indonesia (Persero) · Kantor PosIND KPRK Sintang 78600',
          id: 'PosIND — PT Pos Indonesia (Persero) · Kantor PosIND KPRK Sintang 78600',
        },
        period: {
          en: 'April 10 – June 1, 2025 · Internship',
          id: '10 April s.d. 1 Juni 2025 · Magang (Internship)',
        },
        dateOrMeta: {
          en: 'Focus: Field Logistics · Beneficiary Verification · Archive & Device Maintenance',
          id: 'Fokus: Logistik Lapangan · Verifikasi Data · Arsip & Pemeliharaan Perangkat',
        },
        externalUrl:
          'https://drive.google.com/file/d/1KOLOerblpTaKTIVoJdEpZKFegU5Yg4Kz/view?usp=sharing',
        paragraphs: {
          en: [
            'Supported regional supervision in geospatial beneficiary verification, warehouse parcel sorting, equipment readiness, and cross-division distribution coordination.',
          ],
          id: [
            'Mendukung pengawasan wilayah dalam verifikasi geospasial penerima manfaat, penyortiran paket gudang, kesiapan perangkat kerja, serta koordinasi distribusi lintas divisi.',
          ],
        },
        bullets: {
          en: [
            'Printed and verified beneficiary data for the Ministry of Social Affairs social assistance program, while also tagging home location coordinates for field data accuracy.',
            'Organized and archived field photo documentation systematically by region to maintain record accuracy and report readiness.',
            'Picked up customer packages, managed the sorting process in the warehouse area, and printed and attached shipping labels according to standards.',
            'Performed routine maintenance on team inventory devices, and conducted basic installation and troubleshooting of hardware and software.',
            'Coordinated actively with the internal team and other divisions to support smooth distribution, sales, and documented socialization activities in the field.',
          ],
          id: [
            'Mencetak serta memverifikasi data penerima manfaat program bantuan sosial Kemensos, sekaligus melakukan penandaan koordinat lokasi rumah untuk akurasi data lapangan.',
            'Mengorganisir dan mengarsipkan dokumentasi foto lapangan secara sistematis berdasarkan wilayah guna menjaga keakuratan catatan dan kesiapan laporan.',
            'Melakukan penjemputan (pickup) paket pelanggan, mengelola proses penyortiran di area gudang, serta mencetak dan menempelkan label pengiriman sesuai standar.',
            'Melakukan pemeliharaan rutin pada perangkat inventaris tim, serta melakukan instalasi dan penanganan masalah (troubleshooting) dasar pada perangkat keras dan lunak.',
            'Berkoordinasi aktif dengan tim internal maupun divisi lain untuk mendukung kelancaran kegiatan distribusi, penjualan, serta sosialisasi terdokumentasi di lapangan.',
          ],
        },
      },
      {
        id: 'car-intern-auto2000',
        heading: {
          en: 'Assistant Partman',
          id: 'Assistant Partman',
        },
        roleOrOrg: {
          en: 'TSO–Auto2000 · Toyota Sales Operation · PT Astra International Tbk',
          id: 'TSO–Auto2000 · Toyota Sales Operation · PT Astra International Tbk',
        },
        period: {
          en: 'October 7, 2024 – January 5, 2025 · Auto2000 Pasteur, Bandung · Internship',
          id: '7 Oktober 2024 s.d. 5 Januari 2025 · Auto2000 Pasteur, Bandung · Magang (Internship)',
        },
        dateOrMeta: {
          en: 'Focus: Warehousing · Inventory · Spare Parts · Automotive · Dealership',
          id: 'Fokus: Pergudangan · Persediaan · Suku Cadang · Otomotif · Dealer',
        },
        externalUrl:
          'https://drive.google.com/file/d/1WnY9lj2eNExOMzY-hYszUR9plnWXxuiJ/view?usp=sharing',
        paragraphs: {
          en: [
            'Assisted dealership spare-parts operations at Auto2000 Pasteur (Jl. Djunjunan No. 192, Bandung), keeping WMS stock counts, inbound/outbound GRN–PO reconciliation, and workshop distribution aligned.',
          ],
          id: [
            'Mendukung operasional gudang suku cadang di Auto2000 Pasteur (Jl. Djunjunan No. 192, Kota Bandung), menjaga akurasi data Warehouse Management System (WMS), pencocokan inbound/outbound GRN–PO, serta distribusi ke bengkel.',
          ],
        },
        bullets: {
          en: [
            'Optimized the arrangement of spare parts storage racks based on standard codes so that the warehouse workflow became neater and more efficient.',
            'Managed the accuracy of stock data in the warehouse through regular stock opname and directly updated the data in the Warehouse Management System (WMS).',
            'Managed the inbound and outbound processes of spare parts, starting from matching the Goods Received Note (GRN) with the Purchase Order (PO), to the picking, packing, labeling, and distribution processes to the workshop area.',
            'Reconciled Special Service Tools (SST) and spare parts data in the system, and monitored the movement of tool utilization by technicians to minimize the risk of loss according to operational standards.',
            'Coordinated actively with cashiers, technicians, and Service Advisors (SA) under the direction of the main Partman to maintain operational and service standards as well as compliance with dealer cleanliness and safety rules.',
          ],
          id: [
            'Mengoptimalkan penataan rak penyimpanan suku cadang berdasarkan kode standar agar alur kerja gudang jadi lebih rapi dan efisien.',
            'Mengelola keakuratan data stok di gudang lewat stock opname berkala dan langsung memperbarui datanya di sistem Warehouse Management System (WMS).',
            'Mengelola proses inbound dan outbound suku cadang, mulai dari pencocokan Goods Received Note (GRN) dengan Purchase Order (PO), hingga proses picking, packing, labeling, dan distribusi ke area bengkel.',
            'Melakukan rekonsiliasi data Special Service Tools (SST) dan suku cadang pada sistem, serta memantau pergerakan utilisasi alat oleh teknisi untuk meminimalisir risiko kehilangan sesuai standar operasional.',
            'Berkoordinasi aktif dengan kasir, teknisi, dan Service Advisor (SA) di bawah arahan Partman utama untuk menjaga standar operasional dan layanan serta kepatuhan aturan kebersihan dan keselamatan dealer.',
          ],
        },
      },
    ],
  },

  'career-freelance': {
    title: {
      en: 'Freelance: Independent Vehicle Financing & Mobility Courier',
      id: 'Pekerja Lepas: Mitra Pembiayaan & Pengemudi Kurir',
    },
    lead: {
      en: 'Independent commission-based financing partnership with Mandiri Utama Finance and flexible app-based passenger and delivery services.',
      id: 'Kemitraan independen berbasis komisi bersama PT Mandiri Utama Finance serta layanan transportasi dan pesan-antar berbasis aplikasi.',
    },
    metaLine: {
      en: 'Career · Freelance · February 2026 – Present',
      id: 'Karier · Pekerja Lepas · Februari 2026 – Sekarang',
    },
    sections: [
      {
        id: 'car-free-muf',
        heading: {
          en: 'Mitra MUF Dana',
          id: 'Mitra MUF Dana',
        },
        roleOrOrg: {
          en: 'MUF · PT Mandiri Utama Finance',
          id: 'MUF · PT Mandiri Utama Finance',
        },
        period: {
          en: 'Mar 2026 – Present · Pontianak, West Kalimantan',
          id: 'Mar 2026 s.d. Sekarang · Pontianak, Kalimantan Barat',
        },
        paragraphs: {
          en: [
            'Independent commission-based partner marketing BPKB-collateral cash loan financing and guiding applicants through document submission and disbursement.',
          ],
          id: [
            'Mitra independen berbasis komisi yang memasarkan pembiayaan dana tunai jaminan BPKB serta mendampingi proses pengajuan hingga pencairan.',
          ],
        },
      },
      {
        id: 'car-free-mobility',
        heading: {
          en: 'Driver & Courier',
          id: 'Driver & Courier',
        },
        roleOrOrg: {
          en: 'Grab · Shopee · Maxim',
          id: 'Grab · Shopee · Maxim',
        },
        period: {
          en: 'Feb 2026 – Present · Pontianak',
          id: 'Feb 2026 s.d. Sekarang · Pontianak',
        },
        paragraphs: {
          en: [
            'Independent app-based passenger mobility, food delivery, and parcel courier operations managing routing, vehicle upkeep, and service punctuality.',
          ],
          id: [
            'Layanan transportasi penumpang dan pesan-antar makanan serta paket secara mandiri dengan pengelolaan rute, ketepatan waktu, dan perawatan kendaraan.',
          ],
        },
      },
    ],
  },

  'career-remote': {
    title: {
      en: 'Remote Experience: Global Sourcing, Program Coordination & HR',
      id: 'Kerja Jarak Jauh: Pengadaan Global, Koordinasi Program & SDM',
    },
    lead: {
      en: 'Distributed remote roles across international trade facilitation, project assistance, and global human resources screening.',
      id: 'Pengalaman kerja jarak jauh lintas platform dalam pengadaan B2B internasional, asistensi proyek, dan rekrutmen sumber daya manusia global.',
    },
    metaLine: {
      en: 'Career · Remote · August 2024 – February 2025',
      id: 'Karier · Jarak Jauh · Agustus 2024 – Februari 2025',
    },
    sections: [
      {
        id: 'car-remote-tisce',
        heading: {
          en: 'Import – Export',
          id: 'Import – Export',
        },
        roleOrOrg: {
          en: 'TISCE – Ever Trust Tools · Huachuang Singapore Pte. Ltd.',
          id: 'TISCE – Ever Trust Tools · Huachuang Singapore Pte. Ltd.',
        },
        period: {
          en: 'November 2024 – February 2025 · Singapore (Remote)',
          id: 'November 2024 s.d. Februari 2025 · Singapore (Remote)',
        },
        paragraphs: {
          en: [
            'Independent commission-based B2B sourcing facilitator connecting local industrial buyers with Chinese suppliers.',
          ],
          id: [
            'Mandiri berbasis komisi (freelancer) dalam menjaring calon pembeli lokal dan pengadaan barang industri melalui platform B2B.',
          ],
        },
      },
      {
        id: 'car-remote-govokasi',
        heading: {
          en: 'Project Assistant',
          id: 'Project Assistant',
        },
        roleOrOrg: {
          en: 'GOVOKASi Indonesia',
          id: 'GOVOKASi Indonesia',
        },
        period: {
          en: 'September 2024 · Remote',
          id: 'September 2024 · Remote',
        },
        paragraphs: {
          en: [
            'Supported audience research, marketing strategy development, and cross-campus team coordination for batch programming.',
          ],
          id: [
            'Mendukung riset pasar dan audiens, pengembangan strategi pemasaran program, serta koordinasi tim mahasiswa lintas kampus.',
          ],
        },
      },
      {
        id: 'car-remote-gaotek',
        heading: {
          en: 'Human Resources',
          id: 'Human Resources',
        },
        roleOrOrg: {
          en: 'GAO Tek Inc. & GAO RFID Inc. · Global Advanced Operations',
          id: 'GAO Tek Inc. & GAO RFID Inc. · Global Advanced Operations',
        },
        period: {
          en: 'August 2024 · Remote',
          id: 'Agustus 2024 · Remote',
        },
        paragraphs: {
          en: [
            'Executed candidate resume screening, LinkedIn/Glints job postings, interview scheduling, and distributed team communications.',
          ],
          id: [
            'Menjalankan penyaringan resume pelamar, publikasi lowongan di LinkedIn dan Glints, penjadwalan diskusi, serta komunikasi lintas tim secara daring.',
          ],
        },
      },
    ],
  },

  'career-licensed': {
    title: {
      en: 'Licensed Practice: Life & Sharia Financial Advisory',
      id: 'Praktik Berlisensi: Agen Asuransi Jiwa & Syariah',
    },
    lead: {
      en: 'AAJI–AASI licensed agency representation across conventional life and sharia insurance protection under OJK regulations.',
      id: 'Keagenan resmi berlisensi AAJI–AASI untuk perlindungan asuransi jiwa, kesehatan, dan takaful keluarga sesuai regulasi OJK.',
    },
    metaLine: {
      en: 'Career · Licensed · February – December 2024',
      id: 'Karier · Berlisensi · Februari – Desember 2024',
    },
    sections: [
      {
        id: 'car-lic-prudential',
        heading: {
          en: 'Insurance Agent',
          id: 'Insurance Agent',
        },
        roleOrOrg: {
          en: 'Prudential Life Assurance (PLA) · Prudential Sharia Life Assurance (PSLA)',
          id: 'Prudential Life Assurance (PLA) · Prudential Sharia Life Assurance (PSLA)',
        },
        period: {
          en: 'February – December 2024 · KPM BD 21 – Malabar, Bandung',
          id: 'Februari s.d. Desember 2024 · KPM BD 21 – Malabar, Kota Bandung, Jawa Barat',
        },
        paragraphs: {
          en: [
            'Independent commission-based licensed insurance agent advising clients on risk profile analysis, SPAJ preparation, and AAJI–AASI ethical compliance.',
          ],
          id: [
            'Agen berlisensi AAJI–AASI (mandiri berbasis komisi) yang membantu nasabah menyusun ilustrasi proteksi, dokumen SPAJ, serta edukasi literasi keuangan sesuai regulasi OJK.',
          ],
        },
      },
    ],
  },

  'career-workshop': {
    title: {
      en: 'Workshop: Competency-Based Motorcycle Injection Training',
      id: 'Lokakarya: Service Sepeda Motor Sistem Injeksi',
    },
    lead: {
      en: 'Competency-based vocational training in electronic fuel injection diagnosis, scanner analysis, and automotive workshop K3 safety.',
      id: 'Pelatihan Kerja Berbasis Kompetensi di bidang diagnosis, kalibrasi scanner, perawatan berkala, dan perbaikan sistem injeksi sepeda motor.',
    },
    metaLine: {
      en: 'Career · Workshop · Pontianak, West Kalimantan',
      id: 'Karier · Lokakarya · Pontianak, Kalimantan Barat',
    },
    sections: [
      {
        id: 'car-workshop-upt',
        heading: {
          en: 'Service Sepeda Motor Sistem Injeksi',
          id: 'Service Sepeda Motor Sistem Injeksi',
        },
        roleOrOrg: {
          en: 'UPT Pelatihan Kerja dan Produktivitas Tenaga Kerja Provinsi Kalimantan Barat',
          id: 'UPT Pelatihan Kerja dan Produktivitas Tenaga Kerja Provinsi Kalimantan Barat',
        },
        period: {
          en: 'Competency-Based Vocational Training · Pontianak, West Kalimantan',
          id: 'Pelatihan Berbasis Kompetensi · Pontianak, Kalimantan Barat',
        },
        paragraphs: {
          en: [
            'Practiced EFI diagnosis, periodic maintenance, scan tool parameter analysis, and automotive workshop safety standards.',
          ],
          id: [
            'Mempraktikkan diagnosis Electronic Fuel Injection, pembacaan scanner sensor/aktuator, kalibrasi injeksi, dan prosedur K3 bengkel otomotif.',
          ],
        },
      },
    ],
  },

  'career-fixed-indefinite-term': {
    title: {
      en: 'Fixed- & Indefinite-Term: Pension Financing & Lending',
      id: 'Kontrak / Tetap: Pembiayaan Pensiun & Koperasi',
    },
    lead: {
      en: 'Contract and ongoing lending acquisition roles at KopnusPos (KSP Nusantara) supporting pensioner financing across regional service points.',
      id: 'Peran kontrak dan kemitraan berkelanjutan di KopnusPos (KSP Nusantara) untuk pemasaran dan pemrosesan pembiayaan pensiun.',
    },
    metaLine: {
      en: 'Career · Fixed-/Indefinite-Term · September 2025 – Present',
      id: 'Karier · Kontrak / Tetap · September 2025 – Sekarang',
    },
    sections: [
      {
        id: 'car-term-ksp-agen',
        heading: {
          en: 'Agen Oren by KOPNUS',
          id: 'Agen Oren by KOPNUS',
        },
        roleOrOrg: {
          en: 'KopnusPos · KSP Nusantara',
          id: 'KopnusPos · KSP Nusantara',
        },
        period: {
          en: 'November 2025 – Present · KSP Nusantara – KopnusPos',
          id: 'November 2025 s.d. Sekarang · KSP Nusantara – KopnusPos',
        },
        paragraphs: {
          en: [
            'Independent commission-based representative performing marketing and client acquisition aligned with updated regulatory direction.',
          ],
          id: [
            'Melaksanakan tugas pemasaran dan akuisisi klien setara peran Account Officer Lending sesuai arah kebijakan terbaru pemerintah dan perusahaan.',
          ],
        },
      },
      {
        id: 'car-term-ksp-aol',
        heading: {
          en: 'Account Officer Lending',
          id: 'Account Officer Lending',
        },
        roleOrOrg: {
          en: 'KopnusPos · KSP Nusantara · Kantor PosIND KCP Putussibau 78711',
          id: 'KopnusPos · KSP Nusantara · Kantor PosIND KCP Putussibau 78711',
        },
        period: {
          en: 'September – November 2025 · Contract',
          id: 'September s.d. November 2025 · Kontrak (Contract)',
        },
        paragraphs: {
          en: [
            'Managed full-cycle pension loan acquisition, document verification, insurance coordination, disbursement, and partner relations across Putussibau.',
          ],
          id: [
            'Mengelola seluruh siklus pemasaran kredit pensiun (PNS, TNI, Polri), verifikasi dokumen, koordinasi asuransi, pencairan dana, serta kemitraan bersama staf PosIND di Putussibau.',
          ],
        },
      },
    ],
  },
};
