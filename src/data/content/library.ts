import type { RawCategoryEntry } from './types';
import worksBookCoverImg from '../../assets/images/works_book_cover_1796490687302.jpg';
import worksFilmStillImg from '../../assets/images/works_film_still_1796490688094.jpg';
import worksObjectStudyImg from '../../assets/images/works_object_study_1796490689099.jpg';

export const LIBRARY_CATEGORY_CONTENT: Record<string, RawCategoryEntry> = {
  articles: {
    title: {
      en: 'Essays, Criticism, and Quiet Field Dispatches',
      id: 'Esai, Kritik, dan Catatan Lapangan',
    },
    lead: {
      en: 'Long-form writing on why interfaces feel rushed, how editorial rhythm restores attention, and lessons from print margins.',
      id: 'Tulisan panjang tentang mengapa antarmuka masa kini terasa tergesa-gesa, bagaimana ritme editorial memulihkan fokus, serta pelajaran dari halaman cetak.',
    },
    metaLine: {
      en: 'Long-Form Writing · 2022–2025',
      id: 'Tulisan Panjang · 2022–2025',
    },
    sections: [
      {
        id: 'art-sec-1',
        heading: {
          en: 'Why Calm Digital Interfaces Depend on Deliberate Typographic Contrast and Unhurried White Space',
          id: 'Mengapa Antarmuka Digital yang Tenang Bergantung pada Kontras Tipografi yang Cermat dan Ruang Kosong yang Lega',
        },
        dateOrMeta: { en: 'Essay · 8 min read · January 2025', id: 'Esai · 8 menit baca · Januari 2025' },
        paragraphs: {
          en: [
            'Most modern web software treats every square centimeter of screen real estate as inventory to be monetized or filled with status badges. Yet the human eye still processes prose best within the same sixty-to-seventy-character column width perfected centuries ago.',
            'When a site assigns distinct typographic voices cleanly—holding one steady workhorse face for interface chrome while letting section headlines carry personal warmth—readers orient themselves almost effortlessly.',
          ],
          id: [
            'Sebagian besar perangkat lunak web modern memperlakukan setiap sentimeter layar sebagai ruang yang harus dipenuhi penanda dan kartu informasi. Padahal mata manusia tetap paling nyaman mencerna bacaan dalam lebar kolom enam puluh hingga tujuh puluh karakter seperti pada buku klasik.',
            'Ketika sebuah situs membagi peran tipografi secara jernih—menjaga satu huruf antarmuka yang konsisten sementara judul kategori membawa karakter personal—pembaca dapat memahami struktur halaman tanpa rasa lelah.',
          ],
        },
      },
    ],
  },

  quotes: {
    title: {
      en: 'Sentences Worth Keeping Within Reach',
      id: 'Kalimat yang Pantas Disimpan Dekat Meja Kerja',
    },
    lead: {
      en: 'Short passages on restraint, craft, and patient inquiry returned to over years of reading.',
      id: 'Kutipan ringkas tentang kesederhanaan, kriya, dan ketekunan bertanya yang terus dibaca ulang.',
    },
    metaLine: {
      en: 'Commonplace Book · Curated Marginalia',
      id: 'Buku Catatan Umum · Kutipan Terpilih',
    },
    sections: [
      {
        id: 'quo-sec-1',
        heading: { en: 'On Form and Restraint', id: 'Tentang Bentuk dan Pengendalian Diri' },
        quoteText: {
          en: '“Typography exists to honor content; when the reader notices the humility of spacing before the cleverness of ornament, the page has succeeded.”',
          id: '“Tipografi hadir untuk memuliakan isi bacaan; ketika pembaca lebih dulu merasakan ketenangan jarak dan ruang daripada kerumitan hiasan, barulah halaman itu berhasil.”',
        },
        quoteAttribution: { en: 'Robert Bringhurst', id: 'Robert Bringhurst' },
        quoteSource: {
          en: 'Adapted reflection from The Elements of Typographic Style',
          id: 'Refleksi dari The Elements of Typographic Style',
        },
        paragraphs: {
          en: [
            'Kept pinned beside every new layout study as a check against unnecessary boxes, borders, and visual noise.',
          ],
          id: [
            'Disimpan sebagai pengingat di setiap studi tata letak baru agar tidak tergelincir menambah kotak, garis, atau kebisingan visual yang tidak perlu.',
          ],
        },
      },
      {
        id: 'quo-sec-2',
        heading: { en: 'On Patient Architecture', id: 'Tentang Arsitektur yang Sabar' },
        quoteText: {
          en: '“Simplicity is about subtracting the obvious and adding the meaningful.”',
          id: '“Kesederhanaan adalah mengurangi hal yang terlalu gamblang dan menambahkan hal yang sungguh bermakna.”',
        },
        quoteAttribution: { en: 'John Maeda', id: 'John Maeda' },
        quoteSource: { en: 'The Laws of Simplicity · 2006', id: 'The Laws of Simplicity · 2006' },
        paragraphs: {
          en: [
            'A recurring measure when editing multi-level navigation down to essential human gestures.',
          ],
          id: [
            'Tolok ukur berulang saat menyederhanakan navigasi bertingkat hingga tersisa gestur yang benar-benar intuitif.',
          ],
        },
      },
    ],
  },

  people: {
    title: {
      en: 'Thinkers, Craftspeople, and Quiet Mentors',
      id: 'Pemikir, Perajin, dan Teladan Intelektual',
    },
    lead: {
      en: 'Architects, typographers, and writers whose work continues to anchor how I judge clarity.',
      id: 'Arsitek, tipografer, dan penulis yang karyanya terus menjadi jangkar dalam menilai kejernihan sebuah karya.',
    },
    metaLine: {
      en: 'Biographical Notes · 6 Portraits',
      id: 'Catatan Tokoh · 6 Profil',
    },
    sections: [
      {
        id: 'peo-sec-1',
        heading: { en: 'Josef Müller-Brockmann', id: 'Josef Müller-Brockmann' },
        dateOrMeta: {
          en: 'Swiss Graphic Designer & Educator · 1914–1996',
          id: 'Desainer Grafis & Pendidik Swiss · 1914–1996',
        },
        paragraphs: {
          en: [
            'Demonstrated that mathematical grids need never feel cold; in capable hands, proportional discipline liberates expressive typography rather than imprisoning it.',
          ],
          id: [
            'Membuktikan bahwa kisi matematis tidak pernah harus terasa kaku; di tangan yang cermat, disiplin proporsi justru membebaskan ekspresi tipografi.',
          ],
        },
      },
      {
        id: 'peo-sec-2',
        heading: { en: 'Soedjatmoko', id: 'Soedjatmoko' },
        dateOrMeta: {
          en: 'Indonesian Intellectual & Diplomat · 1922–1989',
          id: 'Pemikir & Diplomat Indonesia · 1922–1989',
        },
        paragraphs: {
          en: [
            'Showed how cosmopolitan scholarship and rooted local responsibility enrich one another through open, unhurried dialogue.',
          ],
          id: [
            'Menunjukkan bagaimana wawasan keilmuan global dan tanggung jawab budaya lokal saling memperkaya lewat dialog yang terbuka dan tenang.',
          ],
        },
      },
    ],
  },

  works: {
    title: {
      en: 'Curated Books, Cinema, Music, and Tactile Objects',
      id: 'Kurasi Buku, Film, Musik, dan Objek Pilihan',
    },
    lead: {
      en: 'Enduring creative works by others—examined slowly for pacing, framing, and material honesty.',
      id: 'Karya kreatif pilihan dari berbagai disiplin—dipelajari perlahan demi ritme, komposisi, dan kejujuran materialnya.',
    },
    metaLine: {
      en: 'Personal Library · Books, Film & Design Objects',
      id: 'Pustaka Pribadi · Buku, Film & Objek Desain',
    },
    sections: [
      {
        id: 'wor-sec-1',
        heading: { en: 'In Praise of Shadows — Tanizaki Monograph Edition', id: 'In Praise of Shadows — Edisi Monograf Tanizaki' },
        dateOrMeta: { en: 'Book · Literary Architecture · 1933 / Linen Reprint', id: 'Buku · Arsitektur Sastra · 1933 / Cetak Ulang Linen' },
        mediaImage: worksBookCoverImg,
        mediaAspect: 'book',
        mediaAlt: {
          en: 'Minimalist clothbound monograph resting on warm linen surface',
          id: 'Buku monograf bersampul kain di atas permukaan linen hangat',
        },
        mediaCaption: {
          en: 'Clothbound reading copy kept on the studio shelf.',
          id: 'Salinan bacaan bersampul kain yang disimpan di rak studio.',
        },
        paragraphs: {
          en: [
            'An enduring meditation on diffused light, natural patina, and the quiet dignity of rooms that refuse harsh illumination.',
          ],
          id: [
            'Renungan abadi tentang cahaya lembut, patina alami, dan ketenangan ruang yang menolak pencahayaan yang menyilaukan.',
          ],
        },
      },
      {
        id: 'wor-sec-2',
        heading: { en: 'After Life (Wandafuru Raifu) — Hirokazu Kore-eda', id: 'After Life (Wandafuru Raifu) — Hirokazu Kore-eda' },
        dateOrMeta: { en: 'Film · 118 min · 1998', id: 'Film · 118 menit · 1998' },
        mediaImage: worksFilmStillImg,
        mediaAspect: 'film',
        mediaAlt: {
          en: 'Quiet timber library corridor lit by natural window daylight',
          id: 'Koridor perpustakaan kayu yang tenang diterangi cahaya jendela alami',
        },
        mediaCaption: {
          en: 'Architectural stillness and natural window light in documentary cinema.',
          id: 'Ketenangan arsitektural dan cahaya jendela alami dalam sinema dokumenter.',
        },
        paragraphs: {
          en: [
            'Treats memory as careful archival stewardship: unhurried framing, intimate dialogue, and profound care for ordinary human details.',
          ],
          id: [
            'Memperlakukan ingatan layaknya pengarsipan yang penuh kehati-hatian: pembingkaian yang tenang, dialog akrab, dan perhatian tulus pada detail keseharian manusia.',
          ],
        },
      },
      {
        id: 'wor-sec-3',
        heading: { en: 'Stoneware Vessel & Brass Vernier Study', id: 'Studi Bejana Keramik & Jangka Sorong Kuningan' },
        dateOrMeta: { en: 'Object · Industrial Craft Study · Kyoto', id: 'Objek · Studi Kriya Industrial · Kyoto' },
        mediaImage: worksObjectStudyImg,
        mediaAspect: 'square',
        mediaAlt: {
          en: 'Handcrafted matte stoneware vessel beside brushed bronze caliper and linen notebook',
          id: 'Bejana keramik matte buatan tangan di samping jangka sorong perunggu dan buku catatan linen',
        },
        mediaCaption: {
          en: 'Proportion study pairing unglazed clay with precision measurement tools.',
          id: 'Studi proporsi antara tanah liat tanpa glasir dan alat ukur presisi.',
        },
        paragraphs: {
          en: [
            'Reminds digital designers that precision tools and warm organic textures belong in the same room.',
          ],
          id: [
            'Mengingatkan perancang digital bahwa alat ukur yang presisi dan tekstur organik yang hangat selaras berdampingan.',
          ],
        },
      },
    ],
  },

  concepts: {
    title: {
      en: 'Working Vocabulary and Conceptual Models',
      id: 'Kosakata Kerja dan Model Konseptual',
    },
    lead: {
      en: 'Core ideas used to diagnose interface friction, organize multi-level taxonomies, and write clear specifications.',
      id: 'Gagasan inti yang digunakan untuk membaca hambatan antarmuka, menata taksonomi bertingkat, dan menyusun spesifikasi yang jernih.',
    },
    metaLine: {
      en: 'Glossary · Mental Models & Frameworks',
      id: 'Glosarium · Model Mental & Kerangka Kerja',
    },
    sections: [
      {
        id: 'con-sec-1',
        heading: { en: 'Calm Hierarchy (Hierarki Tenang)', id: 'Hierarki Tenang (Calm Hierarchy)' },
        dateOrMeta: { en: 'Editorial Systems · Core Term', id: 'Sistem Editorial · Istilah Inti' },
        paragraphs: {
          en: [
            'A structural principle in which typographic scale, weight, and vertical rhythm communicate order completely—removing any need for flashing alerts, bordered badges, or competing panels.',
          ],
          id: [
            'Prinsip struktural ketika skala huruf, ketebalan, dan ritme vertikal sudah cukup menjelaskan urutan informasi secara utuh—tanpa perlu lencana mencolok atau kotak berlapis.',
          ],
        },
      },
      {
        id: 'con-sec-2',
        heading: { en: 'Progressive Disclosure', id: 'Penyingkapan Bertahap' },
        dateOrMeta: { en: 'Interaction Design · Structural Pattern', id: 'Desain Interaksi · Pola Struktural' },
        paragraphs: {
          en: [
            'Revealing depth layer by layer (Group → Category → Detail) so a curious visitor can scan quickly on the first sheet and immerse deeply inside focused rooms.',
          ],
          id: [
            'Menghadirkan kedalaman informasi lapis demi lapis (Kelompok → Kategori → Detail) sehingga pengunjung dapat memindai ringkas di muka lalu membaca mendalam di ruang detail.',
          ],
        },
      },
    ],
  },

  affiliate: {
    title: {
      en: 'Curated Partner Tools, Platforms, and Workflows',
      id: 'Kurasi Alat Mitra, Platform, dan Alur Kerja',
    },
    lead: {
      en: 'Software, productivity ecosystems, and studio essentials tested in real daily operations.',
      id: 'Perangkat lunak, ekosistem produktivitas, dan perlengkapan kerja yang telah teruji dalam praktik sehari-hari.',
    },
    metaLine: {
      en: 'Partner Directory · Verified Daily Tools',
      id: 'Direktori Mitra · Alat Harian Teruji',
    },
    sections: [
      {
        id: 'aff-sec-1',
        heading: {
          en: 'Interactive Arc Showcase · Tools & Partner Programs',
          id: 'Etalase Lengkung Interaktif · Alat & Program Mitra',
        },
        dateOrMeta: {
          en: 'Swipe or drag horizontally to browse partner collections',
          id: 'Geser secara horizontal untuk menelusuri koleksi mitra',
        },
        paragraphs: {
          en: [
            'Every tool listed in this collection has been adopted inside live logistics, web engineering, or editorial production workflows.',
          ],
          id: [
            'Setiap perangkat dalam koleksi ini dipilih berdasarkan pengalaman penggunaan langsung di proyek logistik, rekayasa web, dan produksi editorial.',
          ],
        },
      },
    ],
  },

  referral: {
    title: {
      en: 'Invite Codes, Starter Credits, and Community Perks',
      id: 'Kode Undangan, Kredit Awal, dan Keuntungan Komunitas',
    },
    lead: {
      en: 'Shared invitations, onboarding bonuses, and mutually beneficial membership links across trusted services.',
      id: 'Undangan berbagi, bonus awal pengguna baru, dan tautan keanggotaan yang saling menguntungkan di layanan tepercaya.',
    },
    metaLine: {
      en: 'Shared Invites · Verified Member Benefits',
      id: 'Undangan Bersama · Manfaat Anggota Terverifikasi',
    },
    sections: [
      {
        id: 'ref-sec-1',
        heading: {
          en: 'Interactive Arc Showcase · Shared Perks & Credits',
          id: 'Etalase Lengkung Interaktif · Keuntungan & Kredit Bersama',
        },
        dateOrMeta: {
          en: 'Swipe or use category arrows to explore active referral cards',
          id: 'Geser atau gunakan tombol panah untuk menjelajahi kartu referral',
        },
        paragraphs: {
          en: [
            'Use these curated referral invitations to unlock initial credits, waived onboarding fees, or extended trial perks.',
          ],
          id: [
            'Gunakan tautan undangan terkurasi ini untuk memperoleh kredit awal, bebas biaya admin perdana, atau keuntungan keanggotaan tambahan.',
          ],
        },
      },
    ],
  },

  'social-media': {
    title: {
      en: 'Social Media Feed & Cross-Platform Channels',
      id: 'Media Sosial & Kanal Lintas Platform',
    },
    lead: {
      en: 'Horizontal snapshots across X, Facebook, Instagram, TikTok, and YouTube.',
      id: 'Cuplikan unggahan horizontal dari X, Facebook, Instagram, TikTok, dan YouTube.',
    },
    metaLine: {
      en: 'Social Directory · 5 Active Platforms',
      id: 'Direktori Sosial · 5 Platform Aktif',
    },
    sections: [
      {
        id: 'soc-sec-1',
        heading: {
          en: 'Platform Highlights',
          id: 'Sorotan Platform',
        },
        paragraphs: {
          en: [
            'Browse platform-specific horizontal streams directly inside the binder sheet.',
          ],
          id: [
            'Telusuri deretan kartu unggahan setiap platform langsung di atas lembar binder.',
          ],
        },
      },
    ],
  },

  // PAGE 3 — COLLABORATION
};

export const LIBRARY_DETAIL_CONTENT: Record<string, RawCategoryEntry> = {
  'works-films': {
    title: {
      en: 'Curated Films Studied for Pacing and Visual Silence',
      id: 'Film Kurasi yang Dipelajari untuk Ritme dan Kesunyian Visual',
    },
    lead: {
      en: 'Cinema works that demonstrate how patient camera framing and natural room tone deepen emotional clarity.',
      id: 'Karya sinema yang menunjukkan bagaimana pembingkaian kamera yang sabar dan suara ruang alami memperdalam kejernihan makna.',
    },
    metaLine: {
      en: 'Works · Film Archive · 3 Curated Stills & Notes',
      id: 'Karya · Arsip Film · 3 Catatan Pilihan',
    },
    sections: [
      {
        id: 'film-1',
        heading: {
          en: 'After Life (1998) — Hirokazu Kore-eda',
          id: 'After Life (1998) — Hirokazu Kore-eda',
        },
        dateOrMeta: { en: '35mm Archival Drama · Tokyo · 118 min', id: 'Drama Arsip 35mm · Tokyo · 118 menit' },
        mediaImage: worksFilmStillImg,
        mediaAspect: 'film',
        mediaAlt: {
          en: 'Sunlit wooden library hallway evoking quiet documentary framing',
          id: 'Lorong perpustakaan kayu yang diterangi sinar matahari dengan bingkai dokumenter tenang',
        },
        mediaCaption: {
          en: 'Natural side-lighting and stationary wide frames hold space for quiet human reflection.',
          id: 'Pencahayaan samping alami dan bingkai lebar yang diam memberi ruang bagi perenungan tenang.',
        },
        paragraphs: {
          en: [
            'In Kore-eda’s modest intake office, newly departed visitors spend one week choosing a single memory to carry into eternity. The camera never rushes or dramatizes; ordinary objects carry enormous weight.',
          ],
          id: [
            'Di ruang kantor sederhana karya Kore-eda, para pendatang menghabiskan satu minggu untuk memilih satu kenangan terbaik yang ingin dibawa selamanya. Kamera tidak pernah terburu-buru; benda-benda biasa memiliki bobot makna yang dalam.',
          ],
        },
      },
      {
        id: 'film-2',
        heading: {
          en: 'Tokyo Story (1953) — Yasujiro Ozu',
          id: 'Tokyo Story (1953) — Yasujiro Ozu',
        },
        dateOrMeta: { en: 'Classic Cinema · Shochiku Studios · 136 min', id: 'Sinema Klasik · Shochiku Studios · 136 menit' },
        paragraphs: {
          en: [
            'Still pillow shots of empty hallways and drying laundry serve exactly like white space between chapters—allowing preceding conversations to linger.',
          ],
          id: [
            'Potongan adegan tenang di koridor kosong dan jemuran berfungsi persis seperti ruang kosong di antara bab buku—membiarkan percakapan sebelumnya mengendap.',
          ],
        },
      },
    ],
  },

  // Page 2 Verification: Articles -> Reviews

  'articles-reviews': {
    title: {
      en: 'Critical Book Reviews and Exhibition Dispatches',
      id: 'Ulasan Buku Kritis dan Catatan Pameran',
    },
    lead: {
      en: 'Extended critical notes evaluating how books, typography manuals, and exhibitions hold attention over time.',
      id: 'Catatan kritik mendalam yang menelaah bagaimana buku, panduan tipografi, dan pameran menjaga mutu perhatian pembaca.',
    },
    metaLine: {
      en: 'Articles · Reviews · 2024–2025',
      id: 'Artikel · Ulasan · 2024–2025',
    },
    sections: [
      {
        id: 'rev-1',
        heading: {
          en: 'Review: On Grid Systems and the Discipline of Generous Page Margins in Contemporary Independent Publishing',
          id: 'Ulasan: Tentang Sistem Kisi dan Disiplin Margin Halaman yang Lega dalam Penerbitan Independen Kontemporer',
        },
        dateOrMeta: { en: 'Book Review · 6 min read · November 2024', id: 'Ulasan Buku · 6 menit baca · November 2024' },
        paragraphs: {
          en: [
            'Revisiting classic Swiss editorial manuals today reveals how little their core advice had to do with rigid minimalism. Rather, grid proportions existed to give long headlines room to wrap gracefully alongside clear, unhurried footnotes.',
            'Independent digital publications that respect natural line wrapping avoid clipped titles and cramped card grids—two failures that persist whenever visual rhythm is sacrificed for rigid fixed heights.',
          ],
          id: [
            'Membaca ulang panduan editorial klasik Swiss masa kini menyingkap bahwa inti nasihatnya bukan kekakuan minimalis semata. Justru proporsi kisi hadir agar judul panjang dapat membungkus secara alami berdampingan dengan catatan kaki yang tertib.',
            'Penerbitan digital independen yang menghormati pembungkusan baris alami akan terhindar dari judul terpotong dan kartu yang sesak—dua kesalahan yang muncul ketika ritme visual dikorbankan demi tinggi kotak yang kaku.',
          ],
        },
      },
    ],
  },

  // Page 3 Verification: Research -> Findings
};
