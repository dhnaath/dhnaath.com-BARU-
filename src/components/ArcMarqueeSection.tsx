import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Check, Copy } from 'lucide-react';
import ArcMarquee, { type ArcMarqueeImage } from './ArcMarquee';
import type { AppLanguage } from '../data/studioData';
import worksBookCoverImg from '../assets/images/works_book_cover_1796490687302.jpg';
import worksObjectStudyImg from '../assets/images/works_object_study_1796490689099.jpg';
import projectFleetNetworkImg from '../assets/images/project_fleet_network_1795534585692.jpg';
import projectWmsWarehouseImg from '../assets/images/project_wms_warehouse_1795534585963.jpg';

interface ArcCategoryItem {
  subTabId: string;
  title: Record<AppLanguage, string>;
  cards: ArcMarqueeImage[];
}

const AFFILIATE_CATEGORIES: ArcCategoryItem[] = [
  {
    subTabId: 'affiliate-tools',
    title: { en: 'Tools & SaaS', id: 'Alat & SaaS' },
    cards: [
      {
        id: 'aff-notion',
        title: 'Notion Workspace',
        subtitle: 'Knowledge & Ops Hub',
        code: 'DIMAS-NOTION',
        note: 'Sistem catatan, basis data proyek logistik, dan dokumentasi terstruktur.',
        color: '#202020',
      },
      {
        id: 'aff-figma',
        title: 'Figma Pro Studio',
        subtitle: 'Interface & Prototyping',
        isGradient: true,
        gradientColors: ['#04b34c', '#dcf3e6', '#5dcc8e', '#7ce4b4'],
        animationType: 'flow1',
        code: 'FIGMA-PARTNER',
        note: 'Alat utama perancangan antarmuka, komponen desain, dan prototipe interaktif.',
      },
      {
        id: 'aff-linear',
        title: 'Linear Issue Tracker',
        subtitle: 'Product & Engineering',
        color: '#34415A',
        code: 'LINEAR-OPS',
        note: 'Manajemen siklus rilis cepat tanpa kebisingan antarmuka berlebih.',
      },
      {
        id: 'aff-raycast',
        title: 'Raycast Pro',
        subtitle: 'Desktop Launcher',
        isGradient: true,
        gradientColors: ['#FF6363', '#2E1F3A', '#FF8E6E', '#573668'],
        animationType: 'flow2',
        code: 'RAYCAST-PRO',
        note: 'Ekstensi produktivitas dan otomatisasi alur kerja keyboard harian.',
      },
      {
        id: 'aff-archive',
        title: 'Editorial Studio Kit',
        subtitle: 'Publishing Workflow',
        src: worksBookCoverImg,
        alt: 'Editorial studio notebook kit',
        note: 'Referensi kurasi tata letak dan publikasi digital tenang.',
      },
    ],
  },
  {
    subTabId: 'affiliate-platforms',
    title: { en: 'Platforms', id: 'Platform' },
    cards: [
      {
        id: 'aff-vercel',
        title: 'Vercel Cloud',
        subtitle: 'Frontend Deployment',
        color: '#171717',
        code: 'DEPLOY-EDGE',
        note: 'Hosting cepat dengan pratinjau cabang otomatis untuk aplikasi web.',
      },
      {
        id: 'aff-cloudflare',
        title: 'Cloudflare Workers',
        subtitle: 'Edge & DNS Security',
        isGradient: true,
        gradientColors: ['#F38020', '#FCE4D2', '#FAAE40', '#B84D0C'],
        animationType: 'flow3',
        note: 'Jaringan DNS, R2 object storage, dan perlindungan tepi tanpa konfigurasi rumit.',
      },
      {
        id: 'aff-supabase',
        title: 'Supabase Stack',
        subtitle: 'Postgres & Auth',
        isGradient: true,
        gradientColors: ['#24B47E', '#112A22', '#3ECF8E', '#19543E'],
        animationType: 'flow4',
        note: 'Basis data relasional modern beserta autentikasi siap pakai.',
      },
      {
        id: 'aff-wms',
        title: 'Logistics SaaS Partners',
        subtitle: 'Supply Chain Stack',
        src: projectWmsWarehouseImg,
        alt: 'Warehouse platform partner workflow',
        note: 'Ekosistem manajemen gudang dan pelacakan armada terintegrasi.',
      },
    ],
  },
  {
    subTabId: 'affiliate-hardware',
    title: { en: 'Gear & Setup', id: 'Perangkat' },
    cards: [
      {
        id: 'aff-keychron',
        title: 'Mechanical Keyboard',
        subtitle: 'Tactile Desk Gear',
        color: '#3A3A38',
        note: 'Tata letak ringkas dengan switch taktil senyap untuk sesi menulis panjang.',
      },
      {
        id: 'aff-studio-object',
        title: 'Minimal Desk Essentials',
        subtitle: 'Precision Studio Craft',
        src: worksObjectStudyImg,
        alt: 'Precision desk essentials study',
        note: 'Perangkat kerja minimalis dengan material logam dan keramik matte.',
      },
      {
        id: 'aff-display',
        title: '4K Color Reference',
        subtitle: 'Monitor Calibration',
        isGradient: true,
        gradientColors: ['#2B4C7E', '#DCE6F4', '#567EBB', '#182B49'],
        animationType: 'flow5',
        note: 'Panel IPS akurat untuk desain tipografi dan pemeriksaan warna kontras.',
      },
      {
        id: 'aff-audio',
        title: 'Studio Focus Audio',
        subtitle: 'Closed-Back Acoustic',
        color: '#4F423B',
        note: 'Isolasi akustik bersih untuk bekerja mendalam di lingkungan ramai.',
      },
    ],
  },
  {
    subTabId: 'affiliate-learning',
    title: { en: 'Learning', id: 'Pembelajaran' },
    cards: [
      {
        id: 'aff-typo',
        title: 'Editorial Typography',
        subtitle: 'Design Curriculum',
        isGradient: true,
        gradientColors: ['#713C50', '#F0D5DF', '#A15A74', '#4B2433'],
        animationType: 'flow1',
        note: 'Panduan proporsi grid, ritme baca, dan hierarki tanpa bingkai berlebih.',
      },
      {
        id: 'aff-logistics-books',
        title: 'Supply Chain Systems',
        subtitle: 'Operations Library',
        src: projectFleetNetworkImg,
        alt: 'Supply chain routing illustration',
        note: 'Kurasi bacaan optimasi jaringan distribusi dan transportasi multimoda.',
      },
      {
        id: 'aff-motion-craft',
        title: 'Interactive Motion',
        subtitle: 'Animation Architecture',
        color: '#2A4340',
        note: 'Pembelajaran fisika pegas, transisi 3D, dan koreografi antarmuka.',
      },
      {
        id: 'aff-frontend',
        title: 'TypeScript Architecture',
        subtitle: 'Engineering Notes',
        isGradient: true,
        gradientColors: ['#345B96', '#D9E5F7', '#5C86C4', '#1E355A'],
        animationType: 'flow2',
        note: 'Pola arsitektur state yang jernih dan tahan regresi untuk aplikasi skala menengah.',
      },
    ],
  },
  {
    subTabId: 'affiliate-finance',
    title: { en: 'Fintech & Pay', id: 'Keuangan' },
    cards: [
      {
        id: 'aff-wise',
        title: 'Wise Multi-Currency',
        subtitle: 'Cross-Border Settlement',
        isGradient: true,
        gradientColors: ['#163300', '#9FE870', '#376618', '#D3F7B8'],
        animationType: 'flow3',
        code: 'WISE-GLOBAL',
        note: 'Penerimaan pembayaran klien internasional dengan kurs transparan.',
      },
      {
        id: 'aff-midtrans',
        title: 'Digital Invoice Flow',
        subtitle: 'Automated Billing',
        color: '#23425E',
        note: 'Alur penagihan otomatis untuk layanan konsultasi dan kontrak proyek.',
      },
      {
        id: 'aff-expense',
        title: 'Studio Ledger Kit',
        subtitle: 'Cashflow Tracking',
        isGradient: true,
        gradientColors: ['#1F5E4B', '#CBEFE2', '#3F8C74', '#0F362B'],
        animationType: 'flow4',
        note: 'Templat pembukuan operasional proyek dan arus kas bulanan.',
      },
      {
        id: 'aff-payroll',
        title: 'Partner Payout Hub',
        subtitle: 'Freelance Operations',
        color: '#3F4B3B',
        note: 'Distribusi komisi kolaborator dan pelaporan pajak terstruktur.',
      },
    ],
  },
  {
    subTabId: 'affiliate-partners',
    title: { en: 'Brand Kits', id: 'Mitra Merek' },
    cards: [
      {
        id: 'aff-kit-editorial',
        title: 'Monograph Color System',
        subtitle: 'Palette & Contrast',
        isGradient: true,
        gradientColors: ['#243B53', '#BCCCDC', '#486581', '#102A43'],
        animationType: 'flow5',
        note: 'Standar aksesibilitas warna WCAG AA untuk tema terang dan gelap.',
      },
      {
        id: 'aff-kit-icons',
        title: 'Monoline Motif Assets',
        subtitle: 'Vector Guidelines',
        color: '#4D3D54',
        note: 'Sistem ikon garis seragam berukuran 32px hingga 96px untuk navigasi katalog.',
      },
      {
        id: 'aff-kit-media',
        title: 'Curated Partner Media',
        subtitle: 'Editorial Photography',
        src: worksBookCoverImg,
        alt: 'Partner media kit sample',
        note: 'Panduan komposisi visual hangat untuk halaman profil dan pustaka.',
      },
      {
        id: 'aff-kit-links',
        title: 'Verified Partner Seal',
        subtitle: 'Disclosure Standard',
        color: '#2B5B45',
        note: 'Setiap rekomendasi affiliate diuji lebih dulu secara mandiri tanpa sponsor paksa.',
      },
    ],
  },
];

const REFERRAL_CATEGORIES: ArcCategoryItem[] = [
  {
    subTabId: 'referral-invites',
    title: { en: 'Invite Codes', id: 'Kode Undangan' },
    cards: [
      {
        id: 'ref-arc-browser',
        title: 'Arc Studio Invite',
        subtitle: 'Early Access Pass',
        isGradient: true,
        gradientColors: ['#B0533C', '#F9DBD2', '#D97B63', '#6E2D1D'],
        animationType: 'flow1',
        code: 'DIMAS-INV-01',
        note: 'Akses undangan ruang kerja tertata dengan sinkronisasi profil instan.',
      },
      {
        id: 'ref-raycast-inv',
        title: 'Raycast Team Pass',
        subtitle: '30-Day Pro Bonus',
        color: '#342628',
        code: 'RAY-DIMAS-30',
        note: 'Kode undangan uji coba Pro 30 hari penuh untuk tim desain dan developer.',
      },
      {
        id: 'ref-readwise',
        title: 'Readwise Reader',
        subtitle: 'Extended 60-Day Trial',
        isGradient: true,
        gradientColors: ['#D9822B', '#FCEAD6', '#F2A950', '#8A4B0E'],
        animationType: 'flow2',
        code: 'READ-CURATED-60',
        note: 'Tambahan masa uji coba untuk menghimpun sorotan artikel, buku, dan PDF.',
      },
      {
        id: 'ref-craft',
        title: 'Document Studio',
        subtitle: 'Shared Template',
        src: worksBookCoverImg,
        alt: 'Document studio shared template',
        code: 'DOC-STUDIO-VIP',
        note: 'Templat gratis dokumentasi proyek yang langsung dapat diduplikasi.',
      },
    ],
  },
  {
    subTabId: 'referral-credits',
    title: { en: 'Starter Credits', id: 'Kredit Awal' },
    cards: [
      {
        id: 'ref-do',
        title: 'Cloud Droplet Credit',
        subtitle: '$200 Starter Balance',
        isGradient: true,
        gradientColors: ['#0069FF', '#D6E6FF', '#4D94FF', '#003D99'],
        animationType: 'flow3',
        code: 'CLOUD-200-STARTER',
        note: 'Kredit komputasi awal untuk eksperimen server, Docker, dan basis data.',
      },
      {
        id: 'ref-railway',
        title: 'Railway App Hosting',
        subtitle: 'Instant Sandbox Credit',
        color: '#252136',
        code: 'RAIL-BUILDER',
        note: 'Deploy backend Node.js atau PostgreSQL dalam hitungan detik dari repositori.',
      },
      {
        id: 'ref-resend',
        title: 'Transactional Mail',
        subtitle: 'Free Monthly Quota',
        isGradient: true,
        gradientColors: ['#1C1B18', '#D8D4CC', '#52504A', '#0A0A09'],
        animationType: 'flow4',
        code: 'MAIL-DEV-FREE',
        note: 'Kuota pengiriman email transaksional bersih dengan API TypeScript.',
      },
      {
        id: 'ref-storage',
        title: 'Logistics API Sandbox',
        subtitle: 'Routing Quota',
        src: projectFleetNetworkImg,
        alt: 'Logistics routing network visual',
        note: 'Akses uji coba pemetaan rute distribusi dan simulasi armada.',
      },
    ],
  },
  {
    subTabId: 'referral-community',
    title: { en: 'Communities', id: 'Komunitas' },
    cards: [
      {
        id: 'ref-design-circle',
        title: 'Editorial Design Circle',
        subtitle: 'Weekly Critique',
        color: '#5C3A2E',
        code: 'CIRCLE-EDITORIAL',
        note: 'Lingkar diskusi mingguan seputar tipografi web, grid, dan penceritaan visual.',
      },
      {
        id: 'ref-logistik-id',
        title: 'Forum Logistik Terapan',
        subtitle: 'ULBI & Industry Network',
        isGradient: true,
        gradientColors: ['#32634B', '#CDE8D8', '#529472', '#1B3B2B'],
        animationType: 'flow5',
        code: 'LOGISTIK-TERAPAN',
        note: 'Pertukaran studi kasus rantai pasok, pergudangan, dan sistem informasi.',
      },
      {
        id: 'ref-indie-builders',
        title: 'Indie Web Builders',
        subtitle: 'Showcase & Demo Night',
        color: '#304352',
        code: 'INDIE-BUILD',
        note: 'Komunitas pembuat produk independen yang rutin berbagi progres bulanan.',
      },
      {
        id: 'ref-craft-room',
        title: 'Tactile Craft Archive',
        subtitle: 'Open Exhibition',
        src: worksObjectStudyImg,
        alt: 'Tactile craft archive sample',
        note: 'Arsip terbuka referensi desain industrial, buku, dan antarmuka tenang.',
      },
    ],
  },
  {
    subTabId: 'referral-perks',
    title: { en: 'Member Perks', id: 'Keuntungan' },
    cards: [
      {
        id: 'ref-perks-bundle',
        title: 'Annual Studio Bundle',
        subtitle: '20% Partner Savings',
        isGradient: true,
        gradientColors: ['#8C3B2B', '#F5D5CE', '#C76552', '#4D1D14'],
        animationType: 'flow1',
        code: 'STUDIO-SAVE20',
        note: 'Potongan langsung paket tahunan perangkat desain dan hosting kolaboratif.',
      },
      {
        id: 'ref-perks-font',
        title: 'Foundry Trial Pass',
        subtitle: 'Commercial Demo License',
        color: '#463740',
        code: 'TYPE-SPEC-PASS',
        note: 'Akses uji berkas huruf komersial lengkap untuk presentasi klien.',
      },
      {
        id: 'ref-perks-domain',
        title: 'Registrar Fee Waiver',
        subtitle: 'Zero Markup Renewal',
        isGradient: true,
        gradientColors: ['#3B6E8C', '#D7ECF7', '#669DBD', '#1E3F52'],
        animationType: 'flow2',
        code: 'DOMAIN-AT-COST',
        note: 'Registrasi domain pribadi tanpa biaya tambahan perpanjangan tahunan.',
      },
      {
        id: 'ref-perks-ops',
        title: 'Warehouse Audit Checklist',
        subtitle: 'Downloadable Pack',
        src: projectWmsWarehouseImg,
        alt: 'Warehouse audit checklist preview',
        note: 'Templat inspeksi tata letak gudang dan SOP operasional siap pakai.',
      },
    ],
  },
  {
    subTabId: 'referral-banking',
    title: { en: 'Rewards & Cash', id: 'Hadiah & Kas' },
    cards: [
      {
        id: 'ref-bank-jago',
        title: 'Smart Pocket Routing',
        subtitle: 'Zero Transfer Fee',
        isGradient: true,
        gradientColors: ['#B5482A', '#FCE1D9', '#E07456', '#692412'],
        animationType: 'flow3',
        code: 'POCKET-SHARED',
        note: 'Pemisahan anggaran proyek, pajak, dan dana operasional otomatis.',
      },
      {
        id: 'ref-bibit',
        title: 'Index Reserve Code',
        subtitle: 'Cashback Bonus',
        color: '#264D3B',
        code: 'RESERVE-BONUS',
        note: 'Tambahan saldo reksa dana pasar uang untuk pendaftaran pertama.',
      },
      {
        id: 'ref-wise-ref',
        title: 'Fee-Free Transfer Pass',
        subtitle: 'Up to £500 Covered',
        isGradient: true,
        gradientColors: ['#2E7D32', '#D9F2DA', '#5AB55E', '#164518'],
        animationType: 'flow4',
        code: 'WISE-ZERO-FEE',
        note: 'Bebas biaya administrasi transfer lintas mata uang perdana.',
      },
      {
        id: 'ref-cashback',
        title: 'Creator Merchant Perks',
        subtitle: 'Partner Rewards',
        color: '#4F352E',
        code: 'CREATOR-REWARD',
        note: 'Akumulasi poin imbal balik untuk pembelian lisensi perangkat lunak.',
      },
    ],
  },
  {
    subTabId: 'referral-travel',
    title: { en: 'Travel & Mobility', id: 'Perjalanan' },
    cards: [
      {
        id: 'ref-kai',
        title: 'Rail Commute Pass',
        subtitle: 'Bandung–Jakarta Line',
        color: '#2B3A4D',
        code: 'RAIL-COMMUTE',
        note: 'Pilihan jadwal efisien dan panduan stasiun kerja sepanjang rute kereta.',
      },
      {
        id: 'ref-esim',
        title: 'Global Travel eSIM',
        subtitle: '$5 First Data Pack',
        isGradient: true,
        gradientColors: ['#9E422E', '#F8DCD5', '#D46E59', '#572014'],
        animationType: 'flow5',
        code: 'ROAM-ESIM-5',
        note: 'Aktivasi paket data lintas negara instan sebelum mendarat.',
      },
      {
        id: 'ref-stay',
        title: 'Workstation Stay Voucher',
        subtitle: 'Verified Wi-Fi Stays',
        isGradient: true,
        gradientColors: ['#805A3B', '#EFE1D5', '#B08460', '#4A311D'],
        animationType: 'flow1',
        code: 'STAY-FOCUS-15',
        note: 'Kurasi penginapan tenang dengan meja ergonomis dan internet stabil.',
      },
      {
        id: 'ref-fleet',
        title: 'City Mobility Credits',
        subtitle: 'Ride Voucher Pack',
        src: projectFleetNetworkImg,
        alt: 'City mobility network',
        code: 'MOVE-CITY-20',
        note: 'Potongan perjalanan harian menuju pertemuan klien atau kampus.',
      },
    ],
  },
];

interface ArcMarqueeSectionProps {
  tabId: 'affiliate' | 'referral';
  activeLevel2Id: string | null;
  language: AppLanguage;
  isLightSurface: boolean;
}

export default function ArcMarqueeSection({
  tabId,
  activeLevel2Id,
  language,
  isLightSurface,
}: ArcMarqueeSectionProps) {
  const categories =
    tabId === 'affiliate' ? AFFILIATE_CATEGORIES : REFERRAL_CATEGORIES;

  const [index, setIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<ArcMarqueeImage | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setSelectedCard(null);
    if (!activeLevel2Id) {
      setIndex(0);
      return;
    }
    const matchedIdx = categories.findIndex((c) => c.subTabId === activeLevel2Id);
    setIndex(matchedIdx >= 0 ? matchedIdx : 0);
  }, [tabId, activeLevel2Id, categories]);

  const current = categories[index] ?? categories[0];
  const cardWidth = isDesktop ? 315 : 210;
  const cardHeight = isDesktop ? 417 : 280;
  const verticalPadding = isDesktop ? 350 : 210;
  const gap = isDesktop ? 45 : 28;

  const handleCopyCode = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 1800);
  };

  const themeVars = {
    '--color-bg': 'transparent',
    '--color-text': isLightSurface ? '#141413' : '#FAF8F4',
    '--color-border': isLightSurface
      ? 'rgba(0, 0, 0, 0.14)'
      : 'rgba(255, 255, 255, 0.16)',
    '--color-icon-bg': isLightSurface
      ? 'rgba(0, 0, 0, 0.08)'
      : 'rgba(255, 255, 255, 0.14)',
    '--color-icon-bg-hover': isLightSurface
      ? 'rgba(0, 0, 0, 0.16)'
      : 'rgba(255, 255, 255, 0.24)',
  } as React.CSSProperties;

  return (
    <div
      style={themeVars}
      className="relative flex w-full flex-col items-center bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <div className="w-full" key={`${tabId}-${current.subTabId}`}>
        <ArcMarquee
          images={current.cards}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          verticalPadding={verticalPadding}
          gap={gap}
          speed={34}
          onSelectCard={(card) => setSelectedCard(card)}
        />
      </div>

      <div className="z-10 -mt-[110px] mb-6 flex items-center gap-5 md:-mt-[175pt] md:mb-[38pt] md:gap-8">
        <button
          type="button"
          onClick={() => {
            setSelectedCard(null);
            setIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
          }}
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-icon-bg)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-icon-bg-hover)] md:h-[50px] md:w-[50px]"
          aria-label={language === 'id' ? 'Kategori Sebelumnya' : 'Previous Category'}
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
        </button>

        <span className="min-w-[140px] text-center text-[19px] font-medium tracking-tight md:min-w-[175px] md:text-2xl">
          {current.title[language]}
        </span>

        <button
          type="button"
          onClick={() => {
            setSelectedCard(null);
            setIndex((prev) => (prev === categories.length - 1 ? 0 : prev + 1));
          }}
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-icon-bg)] text-[var(--color-text)] transition-colors hover:bg-[var(--color-icon-bg-hover)] md:h-[50px] md:w-[50px]"
          aria-label={language === 'id' ? 'Kategori Berikutnya' : 'Next Category'}
        >
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
        </button>
      </div>

      {selectedCard && (
        <div
          className={`mx-auto mb-8 flex max-w-[480px] flex-col items-center gap-2 px-5 text-center ${
            isLightSurface ? 'text-zinc-900' : 'text-white'
          }`}
        >
          <div className="text-[16px] font-semibold leading-snug">
            {selectedCard.title}
          </div>
          {selectedCard.note && (
            <p
              className={`text-[14px] leading-relaxed ${
                isLightSurface ? 'text-zinc-900/75' : 'text-white/80'
              }`}
            >
              {selectedCard.note}
            </p>
          )}
          {selectedCard.code && (
            <button
              type="button"
              onClick={() => handleCopyCode(selectedCard.code!)}
              className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-icon-bg)] px-3.5 py-1.5 text-[13px] font-medium tracking-wide transition-colors hover:bg-[var(--color-icon-bg-hover)]"
            >
              <span>{selectedCard.code}</span>
              {copiedCode === selectedCard.code ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
