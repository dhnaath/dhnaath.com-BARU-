export type AppLanguage = 'en' | 'id';
export type BinderTabId = string;

export interface BinderSubTab {
  id: string;
  label: string;
  color: string;
  isLight?: boolean;
}

export interface BinderTab {
  id: BinderTabId;
  label: string;
  tagline?: string;
  color: string;
  isLight?: boolean;
  subTabs: BinderSubTab[];
}

export interface BinderPage {
  id: string;
  label: string;
  tabs: BinderTab[];
}

interface BilingualSubTab {
  id: string;
  label: Record<AppLanguage, string>;
  color: string;
  isLight?: boolean;
}

interface BilingualTab {
  id: BinderTabId;
  label: Record<AppLanguage, string>;
  tagline?: Record<AppLanguage, string>;
  color: string;
  isLight?: boolean;
  subTabs: BilingualSubTab[];
}

interface BilingualPage {
  id: string;
  label: Record<AppLanguage, string>;
  tabs: BilingualTab[];
}

const BILINGUAL_BINDER_PAGES: BilingualPage[] = [
  {
    id: 'about-me',
    label: { en: 'About Me', id: 'Tentang Saya' },
    tabs: [
      {
        id: 'profile',
        label: { en: 'Profile', id: 'Profil' },
        tagline: {
          en: 'Who I am today.',
          id: 'Siapa saya hari ini.',
        },
        color: '#243B53',
        subTabs: [
          { id: 'profile-snapshot', label: { en: 'Snapshot', id: 'Ringkasan' }, color: '#102A43' },
          { id: 'profile-identity', label: { en: 'Identity', id: 'Identitas' }, color: '#1B324A' },
          { id: 'profile-overview', label: { en: 'Overview', id: 'Ikhtisar' }, color: '#334E68' },
          { id: 'profile-highlights', label: { en: 'Highlights', id: 'Sorotan' }, color: '#486581' },
          { id: 'profile-languages', label: { en: 'Languages', id: 'Bahasa' }, color: '#9FB3C8', isLight: true },
          { id: 'profile-contacts', label: { en: 'Contacts', id: 'Kontak' }, color: '#BCCCDC', isLight: true },
        ],
      },
      {
        id: 'biography',
        label: { en: 'Biography', id: 'Biografi' },
        tagline: {
          en: 'The experiences that shaped me.',
          id: 'Pengalaman yang membentuk diri saya.',
        },
        color: '#805A3B',
        subTabs: [
          { id: 'biography-origins', label: { en: 'Origins', id: 'Asal-Usul' }, color: '#382617' },
          { id: 'biography-roots', label: { en: 'Roots', id: 'Asal' }, color: '#422E1C' },
          { id: 'biography-early-life', label: { en: 'Childhood', id: 'Masa Kecil' }, color: '#4A3320' },
          { id: 'biography-chapters', label: { en: 'Chapters', id: 'Babak' }, color: '#563C26' },
          { id: 'biography-journey', label: { en: 'Journey', id: 'Perjalanan' }, color: '#61452C' },
          { id: 'biography-influences', label: { en: 'Influences', id: 'Pengaruh' }, color: '#6C4D32' },
          { id: 'biography-places', label: { en: 'Places', id: 'Tempat' }, color: '#765437' },
          { id: 'biography-firsts', label: { en: 'Firsts', id: 'Permulaan' }, color: '#B08D70', isLight: true },
          { id: 'biography-milestones', label: { en: 'Milestones', id: 'Tonggak' }, color: '#B8967A', isLight: true },
          { id: 'biography-decisions', label: { en: 'Decisions', id: 'Keputusan' }, color: '#C4A48A', isLight: true },
          { id: 'biography-passions', label: { en: 'Passions', id: 'Minat' }, color: '#CFAF95', isLight: true },
          { id: 'biography-memories', label: { en: 'Memories', id: 'Kenangan' }, color: '#DABDA6', isLight: true },
          { id: 'biography-off-duty', label: { en: 'Off Duty', id: 'Waktu Luang' }, color: '#E3CCBA', isLight: true },
        ],
      },
      {
        id: 'education',
        label: { en: 'Education', id: 'Pendidikan' },
        tagline: {
          en: 'What I chose to study and why.',
          id: 'Apa yang saya pilih untuk dipelajari serta alasannya.',
        },
        color: '#32634B',
        subTabs: [
          { id: 'education-university', label: { en: 'S.Tr.Log.', id: 'S.Tr.Log.' }, color: '#1B3B2B' },
          { id: 'education-major', label: { en: 'Major', id: 'Jurusan' }, color: '#244B38' },
          { id: 'education-courses', label: { en: 'Courses', id: 'Kursus' }, color: '#2B5742' },
          { id: 'education-thesis', label: { en: 'Thesis', id: 'Skripsi' }, color: '#44795E' },
          { id: 'education-grants', label: { en: 'Grants', id: 'Beasiswa' }, color: '#8BB59E', isLight: true },
          { id: 'education-campus', label: { en: 'Campus', id: 'Kampus' }, color: '#B7D5C4', isLight: true },
        ],
      },
      {
        id: 'character',
        label: { en: 'Character', id: 'Karakter' },
        tagline: {
          en: 'The values I live by.',
          id: 'Nilai yang saya pegang dalam keseharian.',
        },
        color: '#704563',
        subTabs: [
          { id: 'character-values', label: { en: 'Values', id: 'Nilai' }, color: '#42253A' },
          { id: 'character-ethics', label: { en: 'Ethics', id: 'Etika' }, color: '#54324A' },
          { id: 'character-strengths', label: { en: 'Strengths', id: 'Keunggulan' }, color: '#633C57' },
          { id: 'character-mindset', label: { en: 'Mindset', id: 'Pola Pikir' }, color: '#865677' },
          { id: 'character-habits', label: { en: 'Habits', id: 'Kebiasaan' }, color: '#B88FAD', isLight: true },
          { id: 'character-empathy', label: { en: 'Empathy', id: 'Empati' }, color: '#D4B4CB', isLight: true },
        ],
      },
      {
        id: 'approach',
        label: { en: 'Approach', id: 'Pendekatan' },
        tagline: {
          en: 'How I turn questions into decisions.',
          id: 'Bagaimana saya mengolah pertanyaan hingga mengambil keputusan.',
        },
        color: '#216B70',
        subTabs: [
          { id: 'approach-method', label: { en: 'Method', id: 'Metode' }, color: '#114043' },
          { id: 'approach-process', label: { en: 'Process', id: 'Proses' }, color: '#175054' },
          { id: 'approach-strategy', label: { en: 'Strategy', id: 'Strategi' }, color: '#1C5E63' },
          { id: 'approach-research', label: { en: 'Research', id: 'Riset' }, color: '#2F8287' },
          { id: 'approach-execution', label: { en: 'Execution', id: 'Eksekusi' }, color: '#7AB8BC', isLight: true },
          { id: 'approach-iteration', label: { en: 'Iteration', id: 'Iterasi' }, color: '#AED5D7', isLight: true },
        ],
      },
      {
        id: 'career',
        label: { en: 'Career', id: 'Karier' },
        tagline: {
          en: 'The roles that shaped my professional life.',
          id: 'Peran yang membentuk perjalanan profesional saya.',
        },
        color: '#345B96',
        subTabs: [
          { id: 'career-internships', label: { en: 'Internships', id: 'Magang' }, color: '#1C365E' },
          { id: 'career-freelance', label: { en: 'Freelance', id: 'Pekerja Lepas' }, color: '#244373' },
          { id: 'career-remote', label: { en: 'Remote', id: 'Jarak Jauh' }, color: '#2C4F85' },
          { id: 'career-licensed', label: { en: 'Licensed', id: 'Berlisensi' }, color: '#4770AD' },
          { id: 'career-workshop', label: { en: 'Workshop', id: 'Lokakarya' }, color: '#6E94C7', isLight: true },
          { id: 'career-on-the-job-training', label: { en: 'On-the-Job Training', id: 'Pelatihan Kerja' }, color: '#8FAFD9', isLight: true },
          { id: 'career-fixed-indefinite-term', label: { en: 'Fixed-/Indefinite-Term', id: 'Kontrak / Tetap' }, color: '#B8CEE9', isLight: true },
        ],
      },
      {
        id: 'portfolio',
        label: { en: 'Portfolio', id: 'Portofolio' },
        tagline: {
          en: 'My contribution to each project.',
          id: 'Kontribusi saya dalam setiap proyek.',
        },
        color: '#A44E35',
        subTabs: [
          { id: 'portfolio-featured', label: { en: 'Featured', id: 'Pilihan' }, color: '#5E2819' },
          { id: 'portfolio-case-study', label: { en: 'Case Study', id: 'Studi Kasus' }, color: '#733321' },
          { id: 'portfolio-artifacts', label: { en: 'Artifacts', id: 'Karya' }, color: '#8A3F2A' },
          { id: 'portfolio-live-demo', label: { en: 'Live Demo', id: 'Demo Langsung' }, color: '#9B4932' },
          { id: 'portfolio-clients', label: { en: 'Clients', id: 'Klien' }, color: '#D68E79', isLight: true },
          { id: 'portfolio-reviews', label: { en: 'Reviews', id: 'Ulasan' }, color: '#EAB6A6', isLight: true },
        ],
      },
    ],
  },
  {
    id: 'library',
    label: { en: 'Library', id: 'Pustaka' },
    tabs: [
      {
        id: 'articles',
        label: { en: 'Articles', id: 'Artikel' },
        tagline: {
          en: 'My perspective, in my own words.',
          id: 'Sudut pandang saya, dengan kata-kata saya sendiri.',
        },
        color: '#713C50',
        subTabs: [
          { id: 'articles-essays', label: { en: 'Essays', id: 'Esai' }, color: '#42202D' },
          { id: 'articles-journals', label: { en: 'Journals', id: 'Jurnal' }, color: '#562B3B' },
          { id: 'articles-reviews', label: { en: 'Reviews', id: 'Ulasan' }, color: '#633345' },
          { id: 'articles-columns', label: { en: 'Columns', id: 'Kolom' }, color: '#874D63' },
          { id: 'articles-digests', label: { en: 'Digests', id: 'Intisari' }, color: '#BA8CA0', isLight: true },
          { id: 'articles-archives', label: { en: 'Archives', id: 'Arsip' }, color: '#D6B4C3', isLight: true },
        ],
      },
      {
        id: 'quotes',
        label: { en: 'Quotes', id: 'Kutipan' },
        tagline: {
          en: 'Words I return to.',
          id: 'Kata-kata yang selalu ingin saya baca kembali.',
        },
        color: '#805D20',
        subTabs: [
          { id: 'quotes-wisdom', label: { en: 'Wisdom', id: 'Hikmah' }, color: '#4A3510' },
          { id: 'quotes-design', label: { en: 'Design', id: 'Desain' }, color: '#5E4316' },
          { id: 'quotes-strategy', label: { en: 'Strategy', id: 'Strategi' }, color: '#6F501B' },
          { id: 'quotes-craft', label: { en: 'Craft', id: 'Kriya' }, color: '#C49F5E', isLight: true },
          { id: 'quotes-poetics', label: { en: 'Poetics', id: 'Puitika' }, color: '#D9BA82', isLight: true },
          { id: 'quotes-notes', label: { en: 'Notes', id: 'Catatan' }, color: '#EAD4AA', isLight: true },
        ],
      },
      {
        id: 'people',
        label: { en: 'People', id: 'Tokoh' },
        tagline: {
          en: 'People who have shaped my thinking.',
          id: 'Orang-orang yang membentuk cara berpikir saya.',
        },
        color: '#526344',
        subTabs: [
          { id: 'people-mentors', label: { en: 'Mentors', id: 'Mentor' }, color: '#2E3925' },
          { id: 'people-thinkers', label: { en: 'Thinkers', id: 'Pemikir' }, color: '#3C4A31' },
          { id: 'people-builders', label: { en: 'Builders', id: 'Perintis' }, color: '#47573B' },
          { id: 'people-artists', label: { en: 'Artists', id: 'Seniman' }, color: '#A3B394', isLight: true },
          { id: 'people-leaders', label: { en: 'Leaders', id: 'Pemimpin' }, color: '#BDCAAD', isLight: true },
          { id: 'people-peers', label: { en: 'Peers', id: 'Rekan' }, color: '#D6E0CA', isLight: true },
        ],
      },
      {
        id: 'works',
        label: { en: 'Works', id: 'Karya' },
        tagline: {
          en: 'Works by others that have stayed with me.',
          id: 'Karya orang lain yang terus melekat di ingatan saya.',
        },
        color: '#456477',
        subTabs: [
          { id: 'works-books', label: { en: 'Books', id: 'Buku' }, color: '#253844' },
          { id: 'works-films', label: { en: 'Film', id: 'Film' }, color: '#314958' },
          { id: 'works-exhibits', label: { en: 'Exhibits', id: 'Pameran' }, color: '#3B5768' },
          { id: 'works-systems', label: { en: 'Systems', id: 'Sistem' }, color: '#97B4C4', isLight: true },
          { id: 'works-music', label: { en: 'Music', id: 'Musik' }, color: '#B3CAD7', isLight: true },
          { id: 'works-objects', label: { en: 'Objects', id: 'Objek' }, color: '#CEE0EA', isLight: true },
        ],
      },
      {
        id: 'concepts',
        label: { en: 'Concepts', id: 'Konsep' },
        tagline: {
          en: 'Ideas that help me make sense of the world.',
          id: 'Gagasan yang membantu saya memahami dunia.',
        },
        color: '#655185',
        subTabs: [
          { id: 'concepts-models', label: { en: 'Models', id: 'Model' }, color: '#3B2D52' },
          { id: 'concepts-principles', label: { en: 'Principles', id: 'Prinsip' }, color: '#4A3A66' },
          { id: 'concepts-frameworks', label: { en: 'Frameworks', id: 'Kerangka' }, color: '#574575' },
          { id: 'concepts-patterns', label: { en: 'Patterns', id: 'Pola' }, color: '#79649B' },
          { id: 'concepts-theories', label: { en: 'Theories', id: 'Teori' }, color: '#B1A1CC', isLight: true },
          { id: 'concepts-manifestos', label: { en: 'Manifestos', id: 'Manifesto' }, color: '#CEC3E2', isLight: true },
        ],
      },
      {
        id: 'affiliate',
        label: { en: 'Affiliate', id: 'Affiliate' },
        tagline: {
          en: 'Trusted tools, platforms, and partner ecosystems I recommend.',
          id: 'Alat, platform, dan ekosistem mitra tepercaya yang saya rekomendasikan.',
        },
        color: '#2A6F4E',
        subTabs: [
          { id: 'affiliate-tools', label: { en: 'Tools & SaaS', id: 'Alat & SaaS' }, color: '#16422D' },
          { id: 'affiliate-platforms', label: { en: 'Platforms', id: 'Platform' }, color: '#1E543A' },
          { id: 'affiliate-hardware', label: { en: 'Gear & Setup', id: 'Perangkat' }, color: '#246244' },
          { id: 'affiliate-learning', label: { en: 'Learning', id: 'Pembelajaran' }, color: '#3C8461' },
          { id: 'affiliate-finance', label: { en: 'Fintech & Pay', id: 'Keuangan' }, color: '#8BC4A6', isLight: true },
          { id: 'affiliate-partners', label: { en: 'Brand Kits', id: 'Mitra Merek' }, color: '#B7DEC9', isLight: true },
        ],
      },
      {
        id: 'referral',
        label: { en: 'Referral', id: 'Referral' },
        tagline: {
          en: 'Curated invite links, member perks, and shared communities.',
          id: 'Tautan undangan terkurasi, keuntungan anggota, dan komunitas berbagi.',
        },
        color: '#B0533C',
        subTabs: [
          { id: 'referral-invites', label: { en: 'Invite Codes', id: 'Kode Undangan' }, color: '#662B1D' },
          { id: 'referral-credits', label: { en: 'Starter Credits', id: 'Kredit Awal' }, color: '#7D3625' },
          { id: 'referral-community', label: { en: 'Communities', id: 'Komunitas' }, color: '#96432F' },
          { id: 'referral-perks', label: { en: 'Member Perks', id: 'Keuntungan' }, color: '#C76C56' },
          { id: 'referral-banking', label: { en: 'Rewards & Cash', id: 'Hadiah & Kas' }, color: '#E3A393', isLight: true },
          { id: 'referral-travel', label: { en: 'Travel & Mobility', id: 'Perjalanan' }, color: '#F0C6BB', isLight: true },
        ],
      },
      {
        id: 'social-media',
        label: { en: 'Social Media', id: 'Media Sosial' },
        tagline: {
          en: 'Selected dispatches, snapshots, and video notes across social channels.',
          id: 'Cuplikan unggahan, catatan visual, dan video pilihan di berbagai kanal sosial.',
        },
        color: '#2E4A6E',
        subTabs: [
          { id: 'social-media-all', label: { en: 'Channels', id: 'Semua Kanal' }, color: '#1A2D45' },
          { id: 'social-media-twitter', label: { en: 'X', id: 'X' }, color: '#213854' },
          { id: 'social-media-facebook', label: { en: 'Facebook', id: 'Facebook' }, color: '#274163' },
          { id: 'social-media-instagram', label: { en: 'Instagram', id: 'Instagram' }, color: '#3B5F8A' },
          { id: 'social-media-tiktok', label: { en: 'TikTok', id: 'TikTok' }, color: '#90AED1', isLight: true },
          { id: 'social-media-youtube', label: { en: 'YouTube', id: 'YouTube' }, color: '#B8CDE6', isLight: true },
        ],
      },
    ],
  },
  {
    id: 'collaboration',
    label: { en: 'Collaboration', id: 'Kolaborasi' },
    tabs: [
      {
        id: 'exchange',
        label: { en: 'Exchange', id: 'Pertukaran' },
        tagline: {
          en: 'Your perspective in conversation with mine.',
          id: 'Sudut pandang Anda yang berdialog dengan pandangan saya.',
        },
        color: '#286B73',
        subTabs: [
          { id: 'exchange-dialogues', label: { en: 'Dialogues', id: 'Dialog' }, color: '#153E43' },
          { id: 'exchange-forums', label: { en: 'Forums', id: 'Forum' }, color: '#1C5056' },
          { id: 'exchange-seminars', label: { en: 'Seminars', id: 'Seminar' }, color: '#225F66' },
          { id: 'exchange-visits', label: { en: 'Visits', id: 'Kunjungan' }, color: '#36848D' },
          { id: 'exchange-residencies', label: { en: 'Residencies', id: 'Residensi' }, color: '#85BCC2', isLight: true },
          { id: 'exchange-networks', label: { en: 'Networks', id: 'Jejaring' }, color: '#B4D6DA', isLight: true },
        ],
      },
      {
        id: 'research',
        label: { en: 'Research', id: 'Riset' },
        tagline: {
          en: 'Questions we can investigate together.',
          id: 'Pertanyaan yang dapat kita teliti bersama.',
        },
        color: '#505C8A',
        subTabs: [
          { id: 'research-topics', label: { en: 'Topics', id: 'Topik' }, color: '#2B3352' },
          { id: 'research-findings', label: { en: 'Findings', id: 'Temuan' }, color: '#384266' },
          { id: 'research-datasets', label: { en: 'Datasets', id: 'Dataset' }, color: '#444F78' },
          { id: 'research-methods', label: { en: 'Methods', id: 'Metode' }, color: '#6572A3' },
          { id: 'research-fieldwork', label: { en: 'Fieldwork', id: 'Lapangan' }, color: '#A2ACC9', isLight: true },
          { id: 'research-labs', label: { en: 'Labs', id: 'Lab' }, color: '#C5CCE0', isLight: true },
        ],
      },
      {
        id: 'projects',
        label: { en: 'Projects', id: 'Proyek' },
        tagline: {
          en: 'Ideas we can bring to life together.',
          id: 'Gagasan yang dapat kita wujudkan bersama.',
        },
        color: '#245E50',
        subTabs: [
          { id: 'projects-active', label: { en: 'Active', id: 'Berjalan' }, color: '#12362E' },
          { id: 'projects-co-creation', label: { en: 'Co-Creation', id: 'Ko-Kreasi' }, color: '#19473C' },
          { id: 'projects-initiatives', label: { en: 'Initiatives', id: 'Inisiatif' }, color: '#1F5447' },
          { id: 'projects-prototypes', label: { en: 'Prototypes', id: 'Purwarupa' }, color: '#327565' },
          { id: 'projects-releases', label: { en: 'Releases', id: 'Rilis' }, color: '#84B3A7', isLight: true },
          { id: 'projects-roadmap', label: { en: 'Roadmap', id: 'Peta Jalan' }, color: '#B3D1C9', isLight: true },
        ],
      },
      {
        id: 'mentorship',
        label: { en: 'Mentorship', id: 'Pendampingan' },
        tagline: {
          en: 'Guidance drawn from my experience.',
          id: 'Pendampingan yang berangkat dari pengalaman saya.',
        },
        color: '#925432',
        subTabs: [
          { id: 'mentorship-coaching', label: { en: 'Coaching', id: 'Bimbingan' }, color: '#542E19' },
          { id: 'mentorship-advising', label: { en: 'Advising', id: 'Konsultasi' }, color: '#693B21' },
          { id: 'mentorship-workshops', label: { en: 'Workshops', id: 'Lokakarya' }, color: '#7E4729' },
          { id: 'mentorship-reviews', label: { en: 'Reviews', id: 'Tinjauan' }, color: '#A66440' },
          { id: 'mentorship-cohorts', label: { en: 'Cohorts', id: 'Kohort' }, color: '#CFA188', isLight: true },
          { id: 'mentorship-alumni', label: { en: 'Alumni', id: 'Alumni' }, color: '#E3C5B5', isLight: true },
        ],
      },
      {
        id: 'publications',
        label: { en: 'Publications', id: 'Publikasi' },
        tagline: {
          en: 'Work we can publish as coauthors.',
          id: 'Karya yang dapat kita terbitkan bersama.',
        },
        color: '#79465D',
        subTabs: [
          { id: 'publications-papers', label: { en: 'Papers', id: 'Makalah' }, color: '#472635' },
          { id: 'publications-books', label: { en: 'Books', id: 'Buku' }, color: '#5A3244' },
          { id: 'publications-monographs', label: { en: 'Monographs', id: 'Monograf' }, color: '#6A3C51' },
          { id: 'publications-proceedings', label: { en: 'Proceedings', id: 'Prosiding' }, color: '#8E5770' },
          { id: 'publications-preprints', label: { en: 'Preprints', id: 'Pracetak' }, color: '#C096A9', isLight: true },
          { id: 'publications-editions', label: { en: 'Editions', id: 'Edisi' }, color: '#D9BCC9', isLight: true },
        ],
      },
      {
        id: 'opportunities',
        label: { en: 'Opportunities', id: 'Peluang' },
        tagline: {
          en: 'Open roles for those who wish to contribute.',
          id: 'Peran terbuka bagi siapa saja yang ingin berkontribusi.',
        },
        color: '#5D641F',
        subTabs: [
          { id: 'opportunities-roles', label: { en: 'Jobs', id: 'Posisi' }, color: '#353910' },
          { id: 'opportunities-grants', label: { en: 'Grants', id: 'Hibah' }, color: '#444A16' },
          { id: 'opportunities-speaking', label: { en: 'Speaking', id: 'Pembicara' }, color: '#52581B' },
          { id: 'opportunities-partners', label: { en: 'Partners', id: 'Mitra' }, color: '#71792B' },
          { id: 'opportunities-fellowships', label: { en: 'Fellowships', id: 'Beasiswa' }, color: '#B2B87F', isLight: true },
          { id: 'opportunities-inquiries', label: { en: 'Inquiries', id: 'Penawaran' }, color: '#CFD4AA', isLight: true },
        ],
      },
    ],
  },
];

export function getBinderPages(lang: AppLanguage): BinderPage[] {
  return BILINGUAL_BINDER_PAGES.map((page) => ({
    id: page.id,
    label: page.label[lang],
    tabs: page.tabs.map((tab) => ({
      id: tab.id,
      label: tab.label[lang],
      tagline: tab.tagline?.[lang],
      color: tab.color,
      isLight: tab.isLight,
      subTabs: tab.subTabs.map((sub) => ({
        id: sub.id,
        label: sub.label[lang],
        color: sub.color,
        isLight: sub.isLight,
      })),
    })),
  }));
}

export const BINDER_PAGES: BinderPage[] = getBinderPages('en');
export const BINDER_TABS: BinderTab[] = BINDER_PAGES[0].tabs;

export interface ResolvedBinderRoute {
  language?: AppLanguage;
  pageIndex: number;
  pageId: string;
  slotIndex: number | null;
  tabId: string | null;
  level2Id: string | null;
  isOpen: boolean;
}

function normalizeSlug(raw: string | null | undefined): string {
  return (raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/^#\/?/, '')
    .replace(/\s+/g, '-');
}

function matchSubTabId(tab: BilingualTab, query: string): string | null {
  const slug = normalizeSlug(query);
  if (!slug) return null;

  const exact = tab.subTabs.find(
    (s) =>
      s.id.toLowerCase() === slug ||
      normalizeSlug(s.label.en) === slug ||
      normalizeSlug(s.label.id) === slug ||
      s.id.toLowerCase() === `${tab.id}-${slug}`
  );
  if (exact) return exact.id;

  // Helpful aliases so direct URLs like ?detail=early-life or ?detail=films resolve smoothly
  const aliases: Record<string, string> = {
    'early-life': 'biography-early-life',
    childhood: 'biography-early-life',
    films: 'works-films',
    film: 'works-films',
    roles: 'opportunities-roles',
    jobs: 'opportunities-roles',
    refferl: 'referral',
  };
  const mapped = aliases[slug];
  if (mapped && tab.subTabs.some((s) => s.id === mapped)) {
    return mapped;
  }
  return null;
}

export function resolveBinderRouteFromUrl(
  href?: string
): ResolvedBinderRoute {
  const defaultRoute: ResolvedBinderRoute = {
    pageIndex: 0,
    pageId: BILINGUAL_BINDER_PAGES[0].id,
    slotIndex: null,
    tabId: null,
    level2Id: null,
    isOpen: false,
  };

  if (typeof window === 'undefined' && !href) return defaultRoute;

  const url = href
    ? new URL(href, 'https://localhost')
    : new URL(window.location.href);

  const search = url.searchParams;
  const langParam = normalizeSlug(search.get('lang'));
  const resolvedLang: AppLanguage | undefined =
    langParam === 'id' || langParam === 'en' ? langParam : undefined;

  const pathSegments = url.pathname
    .split('/')
    .map((s) => normalizeSlug(s))
    .filter(Boolean);

  const pageParam =
    normalizeSlug(search.get('page')) || pathSegments[0] || '';
  const catParam =
    normalizeSlug(search.get('category') || search.get('tab')) ||
    pathSegments[1] ||
    '';
  const detailParam =
    normalizeSlug(search.get('detail') || search.get('sub')) ||
    pathSegments[2] ||
    '';

  let pageIndex = 0;
  if (pageParam) {
    const matchedPageIdx = BILINGUAL_BINDER_PAGES.findIndex(
      (p, idx) =>
        p.id === pageParam ||
        normalizeSlug(p.label.en) === pageParam ||
        normalizeSlug(p.label.id) === pageParam ||
        String(idx + 1) === pageParam ||
        `page-${idx + 1}` === pageParam
    );
    if (matchedPageIdx !== -1) {
      pageIndex = matchedPageIdx;
    }
  }

  let matchedTab: BilingualTab | null = null;
  let matchedSlotIdx: number | null = null;

  if (catParam) {
    // Allow resolving category even if page param was omitted (e.g. /biography/childhood or ?category=research&detail=findings)
    if (!pageParam) {
      for (let pIdx = 0; pIdx < BILINGUAL_BINDER_PAGES.length; pIdx++) {
        const candidatePage = BILINGUAL_BINDER_PAGES[pIdx];
        const tIdx = candidatePage.tabs.findIndex(
          (t) =>
            t.id === catParam ||
            normalizeSlug(t.label.en) === catParam ||
            normalizeSlug(t.label.id) === catParam
        );
        if (tIdx !== -1) {
          pageIndex = pIdx;
          matchedSlotIdx = tIdx;
          matchedTab = candidatePage.tabs[tIdx];
          break;
        }
      }
    } else {
      const targetPage = BILINGUAL_BINDER_PAGES[pageIndex];
      const tIdx = targetPage.tabs.findIndex(
        (t) =>
          t.id === catParam ||
          normalizeSlug(t.label.en) === catParam ||
          normalizeSlug(t.label.id) === catParam
      );
      if (tIdx !== -1) {
        matchedSlotIdx = tIdx;
        matchedTab = targetPage.tabs[tIdx];
      }
    }
  }

  const level2Id =
    matchedTab && detailParam ? matchSubTabId(matchedTab, detailParam) : null;

  return {
    language: resolvedLang,
    pageIndex,
    pageId: BILINGUAL_BINDER_PAGES[pageIndex].id,
    slotIndex: matchedSlotIdx,
    tabId: matchedTab?.id ?? null,
    level2Id,
    isOpen: Boolean(matchedTab),
  };
}

export function buildBinderSearchParams({
  pageId,
  categoryId,
  detailId,
  language,
}: {
  pageId: string;
  categoryId: string | null;
  detailId: string | null;
  language: AppLanguage;
}): string {
  const params = new URLSearchParams();
  params.set('page', pageId);
  if (categoryId) {
    params.set('category', categoryId);
    if (detailId) {
      const shortDetail = detailId.startsWith(`${categoryId}-`)
        ? detailId.slice(categoryId.length + 1)
        : detailId;
      params.set('detail', shortDetail);
    }
  }
  if (language !== 'en') {
    params.set('lang', language);
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '/';
}

