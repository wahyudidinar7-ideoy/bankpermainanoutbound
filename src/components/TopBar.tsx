import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export type ActiveView = 'bank' | 'rundown' | 'safety' | 'saved';

interface TopBarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  onOpenAiGenerator: () => void;
  rundownCount: number;
  savedCount: number;
}

export function TopBar({
  activeView,
  onChangeView,
  onOpenAiGenerator,
  rundownCount,
  savedCount,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveView; label: string; count?: number }[] = [
    { id: 'bank', label: 'Bank Permainan' },
    { id: 'rundown', label: 'Susun Rundown', count: rundownCount },
    { id: 'safety', label: 'Panduan Keselamatan' },
    { id: 'saved', label: 'Tersimpan', count: savedCount },
  ];

  const handleNavClick = (id: ActiveView) => {
    onChangeView(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E6E0] no-print">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('bank')}
          className="font-display text-xl font-bold tracking-tight text-[#1A211C] hover:text-[#1B5E3F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E3F]"
        >
          PanduLuar
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3F] ${
                  isActive
                    ? 'text-[#1B5E3F]'
                    : 'text-[#525E56] hover:text-[#1A211C]'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="ml-1.5 font-mono text-xs tabular-nums text-[#525E56]">
                    ({item.count})
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#1B5E3F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAiGenerator}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E3F] cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Buat Ide AI</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E6E0] text-[#1A211C] hover:bg-[#F1F3EF] transition-colors"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-[#E2E6E0] bg-white px-4 py-3 space-y-1"
          aria-label="Navigasi seluler"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1B5E3F]/10 text-[#1B5E3F]'
                    : 'text-[#3D4740] hover:bg-[#F7F8F6]'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="font-mono text-xs tabular-nums text-[#525E56]">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
