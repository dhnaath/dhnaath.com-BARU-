import React from 'react';
import SocialGrid, { type SocialPost } from './SocialGrid';
import type { AppLanguage } from '../data/studioData';
import worksBookCoverImg from '../assets/images/works_book_cover_1796490687302.jpg';
import worksFilmStillImg from '../assets/images/works_film_still_1796490688094.jpg';
import worksObjectStudyImg from '../assets/images/works_object_study_1796490689099.jpg';
import projectFleetNetworkImg from '../assets/images/project_fleet_network_1795534585692.jpg';
import projectWmsWarehouseImg from '../assets/images/project_wms_warehouse_1795534585963.jpg';
import ulbiCourtyardImg from '../assets/images/ulbi_courtyard_ghibli_clean_1795580401808.jpg';
import ulbiPendopoImg from '../assets/images/ulbi_pendopo_pavilion_ghibli_clean_1795580405460.jpg';
import studentCenterImg from '../assets/images/student_center_ghibli_clean_1795579894758.jpg';

const SUBTAB_TO_PLATFORM: Record<string, SocialPost['platform']> = {
  'social-media-twitter': 'twitter',
  'social-media-facebook': 'facebook',
  'social-media-instagram': 'instagram',
  'social-media-tiktok': 'tiktok',
  'social-media-youtube': 'youtube',
};

const SOCIAL_POSTS: Record<AppLanguage, SocialPost[]> = {
  id: [
    {
      id: 'tw-1',
      platform: 'twitter',
      username: 'dhianajmi',
      verified: true,
      image: projectFleetNetworkImg,
      href: 'https://x.com/dhianajmi',
      caption: 'Catatan lapangan rute distribusi dan ritme pengiriman pagi hari ✨',
      timestamp: '2j',
    },
    {
      id: 'tw-2',
      platform: 'twitter',
      username: 'dhianajmi',
      verified: true,
      image: worksBookCoverImg,
      href: 'https://x.com/dhianajmi',
      caption: 'Kembali membaca esai tipografi dan struktur grid untuk antarmuka tenang.',
      timestamp: '1h',
    },
    {
      id: 'fb-1',
      platform: 'facebook',
      username: 'Dhia Najmi Athallah',
      image: ulbiCourtyardImg,
      href: 'https://facebook.com',
      caption: 'Terima kasih atas kolaborasi, diskusi riset, dan doa baik sepanjang pekan ini.',
      timestamp: '3 jam',
    },
    {
      id: 'fb-2',
      platform: 'facebook',
      username: 'Dhia Najmi Athallah',
      image: ulbiPendopoImg,
      href: 'https://facebook.com',
      caption: 'Berbagi catatan perjalanan studi logistik dan arsitektur sistem di Bandung.',
      timestamp: '2 hari',
    },
    {
      id: 'ig-1',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: worksObjectStudyImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Studi objek dan keseimbangan material.',
    },
    {
      id: 'ig-2',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: projectWmsWarehouseImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Alur gudang dan visualisasi inventori.',
    },
    {
      id: 'ig-3',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: studentCenterImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Sudut ruang baca sore hari.',
    },
    {
      id: 'tt-1',
      platform: 'tiktok',
      username: 'dhianajmi',
      image: worksFilmStillImg,
      href: 'https://tiktok.com/@dhianajmi',
      caption: 'Cuplikan proses riset visual.',
    },
    {
      id: 'tt-2',
      platform: 'tiktok',
      username: 'dhianajmi',
      image: ulbiCourtyardImg,
      href: 'https://tiktok.com/@dhianajmi',
      caption: 'Catatan singkat keseharian kampus.',
    },
    {
      id: 'yt-1',
      platform: 'youtube',
      username: 'Dhia Najmi Athallah',
      image: worksFilmStillImg,
      href: 'https://youtube.com',
      title: 'Cerita di balik penyusunan portofolio dan arsitektur informasi',
    },
    {
      id: 'yt-2',
      platform: 'youtube',
      username: 'Dhia Najmi Athallah',
      image: projectFleetNetworkImg,
      href: 'https://youtube.com',
      title: 'Bedah sistem logistik terapan: dari data operasional ke keputusan',
    },
  ],
  en: [
    {
      id: 'tw-1',
      platform: 'twitter',
      username: 'dhianajmi',
      verified: true,
      image: projectFleetNetworkImg,
      href: 'https://x.com/dhianajmi',
      caption: 'Morning field notes on distribution routing and dispatch cadence ✨',
      timestamp: '2h',
    },
    {
      id: 'tw-2',
      platform: 'twitter',
      username: 'dhianajmi',
      verified: true,
      image: worksBookCoverImg,
      href: 'https://x.com/dhianajmi',
      caption: 'Revisiting classic essays on typographic restraint and editorial grid rhythm.',
      timestamp: '1d',
    },
    {
      id: 'fb-1',
      platform: 'facebook',
      username: 'Dhia Najmi Athallah',
      image: ulbiCourtyardImg,
      href: 'https://facebook.com',
      caption: 'Grateful for every thoughtful conversation and research exchange this week.',
      timestamp: '3h',
    },
    {
      id: 'fb-2',
      platform: 'facebook',
      username: 'Dhia Najmi Athallah',
      image: ulbiPendopoImg,
      href: 'https://facebook.com',
      caption: 'Sharing reflections from applied logistics research and system design in Bandung.',
      timestamp: '2d',
    },
    {
      id: 'ig-1',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: worksObjectStudyImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Material proportions and quiet desk study.',
    },
    {
      id: 'ig-2',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: projectWmsWarehouseImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Warehouse flow and operational clarity.',
    },
    {
      id: 'ig-3',
      platform: 'instagram',
      username: 'dhianajmi',
      verified: true,
      image: studentCenterImg,
      href: 'https://instagram.com/dhianajmi',
      caption: 'Late afternoon light in the reading pavilion.',
    },
    {
      id: 'tt-1',
      platform: 'tiktok',
      username: 'dhianajmi',
      image: worksFilmStillImg,
      href: 'https://tiktok.com/@dhianajmi',
      caption: 'Visual research reel.',
    },
    {
      id: 'tt-2',
      platform: 'tiktok',
      username: 'dhianajmi',
      image: ulbiCourtyardImg,
      href: 'https://tiktok.com/@dhianajmi',
      caption: 'Quiet campus walk notes.',
    },
    {
      id: 'yt-1',
      platform: 'youtube',
      username: 'Dhia Najmi Athallah',
      image: worksFilmStillImg,
      href: 'https://youtube.com',
      title: 'Behind the Scenes: Structuring a Calm Editorial Portfolio System',
    },
    {
      id: 'yt-2',
      platform: 'youtube',
      username: 'Dhia Najmi Athallah',
      image: projectFleetNetworkImg,
      href: 'https://youtube.com',
      title: 'Applied Logistics Walkthrough: Turning Operational Signals into Decisions',
    },
  ],
};

interface SocialMediaSectionProps {
  activeLevel2Id?: string | null;
  language?: AppLanguage;
  isLightSurface?: boolean;
}

export default function SocialMediaSection({
  activeLevel2Id = null,
  language = 'en',
  isLightSurface = false,
}: SocialMediaSectionProps) {
  const isId = language === 'id';
  const activePlatform = activeLevel2Id
    ? SUBTAB_TO_PLATFORM[activeLevel2Id] ?? null
    : null;

  const surfaceVars = {
    '--color-bg': 'transparent',
    '--color-text': isLightSurface ? '#18181B' : '#FFFFFF',
    '--color-text-muted': isLightSurface
      ? 'rgba(24, 24, 27, 0.72)'
      : 'rgba(255, 255, 255, 0.72)',
    '--color-surface-strong': isLightSurface
      ? 'rgba(255, 255, 255, 0.62)'
      : 'rgba(255, 255, 255, 0.12)',
    '--color-border': isLightSurface
      ? 'rgba(24, 24, 27, 0.14)'
      : 'rgba(255, 255, 255, 0.18)',
  } as React.CSSProperties;

  return (
    <section
      style={surfaceVars}
      className="relative flex w-full flex-col items-center bg-transparent pt-6 pb-10 text-[var(--color-text)] transition-colors duration-300 md:pt-8 md:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl overflow-hidden px-5 md:px-10">
        <SocialGrid
          posts={SOCIAL_POSTS[language]}
          title={isId ? 'Media Sosial' : 'Social Media'}
          activePlatform={activePlatform}
        />
      </div>
    </section>
  );
}
