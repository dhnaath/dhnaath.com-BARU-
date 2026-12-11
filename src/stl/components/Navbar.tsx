import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ACADEMIC_PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'akademik', label: 'Akademik' },
  { id: 'skripsi', label: 'Skripsi' },
  { id: 'kontak', label: 'Kontak' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-3 z-30 h-0 overflow-visible px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-[1320px] mx-auto pointer-events-auto">
        <div className="liquid-glass-nav rounded-full px-3.5 sm:px-5 h-14 flex items-center justify-between gap-6">
          {/* Left: Personal Monogram + Name */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('beranda');
            }}
            className="flex items-center gap-3 min-w-0 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-full pr-2"
          >
            <span
              className="w-8 h-8 rounded-[10px] orange-cta text-white font-display font-bold text-[13px] tracking-[-0.02em] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              {ACADEMIC_PROFILE.monogram}
            </span>
            <span className="font-display font-semibold text-[14px] sm:text-[15px] tracking-[-0.015em] text-[#1D1D1F] whitespace-nowrap truncate max-w-[210px] sm:max-w-none">
              {ACADEMIC_PROFILE.fullName}
            </span>
          </a>

          {/* Right: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-md ${
                    isActive
                      ? 'text-[#1D1D1F]'
                      : 'text-[#525257] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#F26522] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#1D1D1F] hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Floating Glass Menu */}
        {mobileOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden mt-2.5 liquid-glass rounded-[22px] p-2.5 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-4 py-3 rounded-[14px] text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F26522]/12 text-[#D95314]'
                      : 'text-[#1D1D1F] hover:bg-black/[0.04]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
