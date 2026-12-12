import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
  Compass,
  Bookmark,
} from 'lucide-react';
import { CURATED_GAMES } from './data/curatedGames';
import {
  AGE_CATEGORIES,
  DIFFICULTY_LEVELS,
  EQUIPMENT_TIERS,
  GAME_FUNCTIONS,
  type AgeCategory,
  type DifficultyLevel,
  type EquipmentTier,
  type GameFunction,
  type OutboundGame,
} from './types/game';
import { TopBar, type ActiveView } from './components/TopBar';
import { GameCard } from './components/GameCard';
import { GameDetailModal } from './components/GameDetailModal';
import { AiGeneratorModal } from './components/AiGeneratorModal';
import { RundownView } from './components/RundownView';
import { SafetyProtocolView } from './components/SafetyProtocolView';

type DurationBucket = 'Semua' | 'Singkat' | 'Sedang' | 'Panjang';
type SourceFilter = 'Semua' | 'kurasi' | 'ai';
type SortOption =
  | 'standar'
  | 'durasi-asc'
  | 'durasi-desc'
  | 'kesulitan-asc'
  | 'ai-terbaru';

const STORAGE_KEYS = {
  aiGames: 'panduluar_ai_games_v1',
  savedIds: 'panduluar_saved_ids_v1',
  rundownIds: 'panduluar_rundown_ids_v1',
  sessionTitle: 'panduluar_session_title_v1',
};

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('bank');
  const [aiGames, setAiGames] = useState<OutboundGame[]>(() =>
    loadJsonStorage<OutboundGame[]>(STORAGE_KEYS.aiGames, [])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadJsonStorage<string[]>(STORAGE_KEYS.savedIds, [])
  );
  const [rundownIds, setRundownIds] = useState<string[]>(() =>
    loadJsonStorage<string[]>(STORAGE_KEYS.rundownIds, [
      'curated-human-knot',
      'curated-pipa-bocor',
    ])
  );
  const [sessionTitle, setSessionTitle] = useState<string>(() =>
    loadJsonStorage<string>(
      STORAGE_KEYS.sessionTitle,
      'Sesi Outbound Pengembangan Tim'
    )
  );

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [ageFilter, setAgeFilter] = useState<'Semua' | AgeCategory>('Semua');
  const [functionFilter, setFunctionFilter] = useState<'Semua' | GameFunction>('Semua');
  const [difficultyFilter, setDifficultyFilter] = useState<'Semua' | DifficultyLevel>('Semua');
  const [durationFilter, setDurationFilter] = useState<DurationBucket>('Semua');
  const [equipmentFilter, setEquipmentFilter] = useState<'Semua' | EquipmentTier>('Semua');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('standar');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Modals & media
  const [selectedGame, setSelectedGame] = useState<OutboundGame | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.aiGames, JSON.stringify(aiGames));
    } catch {
      // Ignore storage quota errors
    }
  }, [aiGames]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedIds));
    } catch {
      // Ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.rundownIds, JSON.stringify(rundownIds));
    } catch {
      // Ignore
    }
  }, [rundownIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.sessionTitle, JSON.stringify(sessionTitle));
    } catch {
      // Ignore
    }
  }, [sessionTitle]);

  const allGames = useMemo(() => [...aiGames, ...CURATED_GAMES], [aiGames]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = allGames.filter((game) => {
      if (q) {
        const haystack = [
          game.title,
          game.summary,
          game.purpose,
          game.ageCategory,
          game.functions.join(' '),
          game.equipment.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (ageFilter !== 'Semua') {
        if (game.ageCategory !== ageFilter && game.ageCategory !== 'Semua Usia') {
          return false;
        }
      }

      if (functionFilter !== 'Semua' && !game.functions.includes(functionFilter)) {
        return false;
      }

      if (difficultyFilter !== 'Semua' && game.difficulty !== difficultyFilter) {
        return false;
      }

      if (durationFilter !== 'Semua') {
        const avg = (game.durationMinutes.min + game.durationMinutes.max) / 2;
        if (durationFilter === 'Singkat' && avg > 20) return false;
        if (durationFilter === 'Sedang' && (avg <= 20 || avg > 40)) return false;
        if (durationFilter === 'Panjang' && avg <= 40) return false;
      }

      if (equipmentFilter !== 'Semua' && game.equipmentTier !== equipmentFilter) {
        return false;
      }

      if (sourceFilter !== 'Semua' && game.source !== sourceFilter) {
        return false;
      }

      return true;
    });

    const difficultyOrder: Record<DifficultyLevel, number> = {
      Mudah: 1,
      Menengah: 2,
      Menantang: 3,
    };

    const sorted = [...list];
    if (sortBy === 'durasi-asc') {
      sorted.sort((a, b) => a.durationMinutes.min - b.durationMinutes.min);
    } else if (sortBy === 'durasi-desc') {
      sorted.sort((a, b) => b.durationMinutes.max - a.durationMinutes.max);
    } else if (sortBy === 'kesulitan-asc') {
      sorted.sort(
        (a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
      );
    } else if (sortBy === 'ai-terbaru') {
      sorted.sort((a, b) => {
        if (a.source !== b.source) return a.source === 'ai' ? -1 : 1;
        return b.createdAt.localeCompare(a.createdAt);
      });
    }

    return sorted;
  }, [
    allGames,
    searchQuery,
    ageFilter,
    functionFilter,
    difficultyFilter,
    durationFilter,
    equipmentFilter,
    sourceFilter,
    sortBy,
  ]);

  const activeFilterCount =
    (ageFilter !== 'Semua' ? 1 : 0) +
    (functionFilter !== 'Semua' ? 1 : 0) +
    (difficultyFilter !== 'Semua' ? 1 : 0) +
    (durationFilter !== 'Semua' ? 1 : 0) +
    (equipmentFilter !== 'Semua' ? 1 : 0) +
    (sourceFilter !== 'Semua' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setAgeFilter('Semua');
    setFunctionFilter('Semua');
    setDifficultyFilter('Semua');
    setDurationFilter('Semua');
    setEquipmentFilter('Semua');
    setSourceFilter('Semua');
    setSortBy('standar');
  };

  const toggleSave = (gameId: string) => {
    setSavedIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const toggleRundown = (gameId: string) => {
    setRundownIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const handleSaveAiGame = (game: OutboundGame, addToRundown: boolean) => {
    setAiGames((prev) => [game, ...prev]);
    setSavedIds((prev) => (prev.includes(game.id) ? prev : [game.id, ...prev]));
    if (addToRundown) {
      setRundownIds((prev) => (prev.includes(game.id) ? prev : [...prev, game.id]));
    }
    setActiveView('bank');
    setSelectedGame(game);
  };

  const handleDeleteAiGame = (gameId: string) => {
    setAiGames((prev) => prev.filter((g) => g.id !== gameId));
    setSavedIds((prev) => prev.filter((id) => id !== gameId));
    setRundownIds((prev) => prev.filter((id) => id !== gameId));
  };

  const rundownGames = useMemo(
    () =>
      rundownIds
        .map((id) => allGames.find((g) => g.id === id))
        .filter((g): g is OutboundGame => Boolean(g)),
    [rundownIds, allGames]
  );

  const savedGames = useMemo(
    () =>
      allGames.filter(
        (g) => savedIds.includes(g.id) || g.source === 'ai'
      ),
    [allGames, savedIds]
  );

  const handleMoveRundown = (index: number, direction: 'up' | 'down') => {
    setRundownIds((prev) => {
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  };

  const renderFilterControls = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold text-[#1A211C]">
          Filter Fasilitator
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E3F] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset ({activeFilterCount})</span>
          </button>
        )}
      </div>

      {/* Kategori Usia */}
      <div>
        <p className="text-xs font-semibold text-[#525E56] mb-2">Kategori Usia</p>
        <div className="space-y-1">
          {(['Semua', ...AGE_CATEGORIES] as const).map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => setAgeFilter(age)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                ageFilter === age
                  ? 'bg-[#1B5E3F] text-white font-semibold'
                  : 'text-[#353F39] hover:bg-[#EEF0EC]'
              }`}
            >
              {age === 'Semua' ? 'Semua Kategori Usia' : age}
            </button>
          ))}
        </div>
      </div>

      {/* Fungsi Permainan */}
      <div className="pt-4 border-t border-[#E2E6E0]">
        <p className="text-xs font-semibold text-[#525E56] mb-2">Fungsi Permainan</p>
        <div className="space-y-1">
          {(['Semua', ...GAME_FUNCTIONS] as const).map((fn) => (
            <button
              key={fn}
              type="button"
              onClick={() => setFunctionFilter(fn)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                functionFilter === fn
                  ? 'bg-[#1B5E3F] text-white font-semibold'
                  : 'text-[#353F39] hover:bg-[#EEF0EC]'
              }`}
            >
              {fn === 'Semua' ? 'Semua Fungsi' : fn}
            </button>
          ))}
        </div>
      </div>

      {/* Tingkat Kesulitan */}
      <div className="pt-4 border-t border-[#E2E6E0]">
        <p className="text-xs font-semibold text-[#525E56] mb-2">Tingkat Kesulitan</p>
        <div className="grid grid-cols-2 gap-1.5">
          {(['Semua', ...DIFFICULTY_LEVELS] as const).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficultyFilter(diff)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-center transition-colors cursor-pointer whitespace-nowrap ${
                difficultyFilter === diff
                  ? 'border-[#1B5E3F] bg-[#1B5E3F]/10 text-[#1B5E3F] font-semibold'
                  : 'border-[#E2E6E0] bg-white text-[#424D46] hover:border-[#BFC9BF]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Durasi */}
      <div className="pt-4 border-t border-[#E2E6E0]">
        <p className="text-xs font-semibold text-[#525E56] mb-2">Estimasi Durasi</p>
        <div className="space-y-1">
          {[
            { value: 'Semua' as DurationBucket, label: 'Semua Durasi' },
            { value: 'Singkat' as DurationBucket, label: 'Singkat (≤ 20 menit)' },
            { value: 'Sedang' as DurationBucket, label: 'Sedang (21–40 menit)' },
            { value: 'Panjang' as DurationBucket, label: 'Panjang (> 40 menit)' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setDurationFilter(opt.value)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                durationFilter === opt.value
                  ? 'bg-[#1B5E3F] text-white font-semibold'
                  : 'text-[#353F39] hover:bg-[#EEF0EC]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Kebutuhan Alat */}
      <div className="pt-4 border-t border-[#E2E6E0]">
        <p className="text-xs font-semibold text-[#525E56] mb-2">Kebutuhan Alat</p>
        <div className="space-y-1">
          {(['Semua', ...EQUIPMENT_TIERS] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setEquipmentFilter(tier)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                equipmentFilter === tier
                  ? 'bg-[#1B5E3F] text-white font-semibold'
                  : 'text-[#353F39] hover:bg-[#EEF0EC]'
              }`}
            >
              {tier === 'Semua' ? 'Semua Kondisi Alat' : tier}
            </button>
          ))}
        </div>
      </div>

      {/* Sumber Ide */}
      <div className="pt-4 border-t border-[#E2E6E0]">
        <p className="text-xs font-semibold text-[#525E56] mb-2">Sumber Permainan</p>
        <div className="grid grid-cols-3 gap-1 p-1 bg-[#F2F4F0] rounded-lg">
          {[
            { id: 'Semua' as SourceFilter, label: 'Semua' },
            { id: 'kurasi' as SourceFilter, label: 'Kurasi' },
            { id: 'ai' as SourceFilter, label: 'Ide AI' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSourceFilter(s.id)}
              className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                sourceFilter === s.id
                  ? 'bg-white text-[#1B5E3F] shadow-xs'
                  : 'text-[#525E56] hover:text-[#1A211C]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6]">
      <TopBar
        activeView={activeView}
        onChangeView={setActiveView}
        onOpenAiGenerator={() => setIsAiModalOpen(true)}
        rundownCount={rundownGames.length}
        savedCount={savedGames.length}
      />

      <main className="flex-1">
        {activeView === 'bank' && (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
            {/* Compact Editorial Hero Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-[#E2E6E0] rounded-2xl p-5 sm:p-7">
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs font-medium text-[#525E56] mb-2">
                    <span>Panduan Lapangan Fasilitator</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="font-mono tabular-nums">{allGames.length} Permainan Tersedia</span>
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A211C] tracking-tight leading-[1.15] [text-wrap:balance] max-w-2xl">
                    Bank Ide Permainan Outbound Siap Praktik di Lapangan
                  </h1>
                  <p className="text-sm sm:text-base text-[#4A554E] leading-relaxed mt-3 max-w-xl">
                    Temukan aktivitas luar ruangan berdasarkan usia peserta, durasi, alat yang tersedia, tingkat kesulitan, hingga protokol keselamatan lengkap—atau rancang ide baru otomatis dengan AI.
                  </p>
                </div>

                {/* Quick Facilitator Filter Shortcuts */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters();
                      setEquipmentFilter('Tanpa Alat');
                    }}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DCE1DA] bg-[#FAFBF9] text-[#1A211C] hover:border-[#1B5E3F] hover:text-[#1B5E3F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Filter: Tanpa Alat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters();
                      setFunctionFilter('Ice Breaking');
                    }}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DCE1DA] bg-[#FAFBF9] text-[#1A211C] hover:border-[#1B5E3F] hover:text-[#1B5E3F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Filter: Ice Breaking
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters();
                      setDurationFilter('Singkat');
                    }}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DCE1DA] bg-[#FAFBF9] text-[#1A211C] hover:border-[#1B5E3F] hover:text-[#1B5E3F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Filter: Sesi Singkat (≤ 20 mnt)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#E2E6E0] bg-[#1F3528] min-h-[200px]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/outbound_teamwork_field_1797036671460.jpg"
                    alt="Kelompok peserta outbound berkolaborasi menggunakan tali di lapangan rumput terbuka"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white/85 text-center">
                    <Compass className="w-8 h-8 mb-2" />
                    <span className="font-display text-sm font-semibold">
                      Aktivitas Lapangan & Experiential Learning
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Facilitator Search + Multi-Facet Workspace */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Desktop Left Filter Sidebar */}
              <aside className="hidden lg:block lg:col-span-3 bg-white border border-[#E2E6E0] rounded-2xl p-5 sticky top-24">
                {renderFilterControls()}
              </aside>

              {/* Main Catalog Column */}
              <div className="lg:col-span-9 space-y-5">
                {/* Search & Sort Toolbar */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#6A766E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari nama permainan, fungsi (misal: trust), atau alat (misal: tali, pipa)..."
                      aria-label="Cari permainan outbound"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#DCE1DA] rounded-xl focus:outline-none focus:border-[#1B5E3F]"
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setMobileFiltersOpen(true)}
                      className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium bg-white border border-[#DCE1DA] rounded-xl text-[#1A211C] cursor-pointer whitespace-nowrap"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Filter</span>
                      {activeFilterCount > 0 && (
                        <span className="font-mono text-xs font-semibold text-[#1B5E3F] tabular-nums">
                          ({activeFilterCount})
                        </span>
                      )}
                    </button>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Urutkan permainan"
                      className="px-3.5 py-2.5 text-sm bg-white border border-[#DCE1DA] rounded-xl text-[#1A211C] focus:outline-none focus:border-[#1B5E3F]"
                    >
                      <option value="standar">Urutan Standar</option>
                      <option value="ai-terbaru">Ide AI Terbaru</option>
                      <option value="durasi-asc">Durasi Terpendek</option>
                      <option value="durasi-desc">Durasi Terpanjang</option>
                      <option value="kesulitan-asc">Kesulitan: Mudah → Menantang</option>
                    </select>
                  </div>
                </div>

                {/* Result Counter */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525E56]">
                  <p>
                    Menampilkan{' '}
                    <span className="font-mono font-semibold text-[#1A211C] tabular-nums">
                      {filteredGames.length}
                    </span>{' '}
                    dari{' '}
                    <span className="font-mono tabular-nums">{allGames.length}</span>{' '}
                    permainan
                  </p>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="font-semibold text-[#1B5E3F] hover:underline cursor-pointer"
                    >
                      Tampilkan semua permainan
                    </button>
                  )}
                </div>

                {/* Cards Grid or Empty State */}
                {filteredGames.length === 0 ? (
                  <div className="bg-white border border-[#E2E6E0] rounded-2xl p-10 text-center">
                    <h3 className="font-display text-lg font-bold text-[#1A211C] mb-2">
                      Tidak Ada Permainan yang Cocok dengan Filter Ini
                    </h3>
                    <p className="text-sm text-[#525E56] max-w-md mx-auto mb-6">
                      Ubah kriteria pencarian Anda atau gunakan generator AI untuk merancang permainan baru yang sesuai persis dengan kebutuhan lapangan Anda.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-4 py-2 text-sm font-semibold text-[#1A211C] bg-[#F2F4F0] hover:bg-[#E6EAE3] rounded-lg transition-colors cursor-pointer"
                      >
                        Reset Semua Filter
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAiModalOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Buat Ide Permainan dengan AI</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredGames.map((game) => (
                      <GameCard
                        key={game.id}
                        game={game}
                        isSaved={savedIds.includes(game.id)}
                        isInRundown={rundownIds.includes(game.id)}
                        onSelect={setSelectedGame}
                        onToggleSave={toggleSave}
                        onToggleRundown={toggleRundown}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {activeView === 'rundown' && (
          <RundownView
            rundownGames={rundownGames}
            sessionTitle={sessionTitle}
            onChangeSessionTitle={setSessionTitle}
            onMoveGame={handleMoveRundown}
            onRemoveGame={(id) => toggleRundown(id)}
            onClearRundown={() => setRundownIds([])}
            onSelectGame={setSelectedGame}
            onBrowseBank={() => setActiveView('bank')}
          />
        )}

        {activeView === 'safety' && (
          <SafetyProtocolView
            games={allGames}
            onSelectGame={setSelectedGame}
          />
        )}

        {activeView === 'saved' && (
          <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E6E0] mb-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#1A211C]">
                  Koleksi Tersimpan & Buatan AI
                </h1>
                <p className="text-sm text-[#525E56] mt-1">
                  Permainan yang Anda tandai untuk referensi cepat serta seluruh ide baru yang dihasilkan oleh AI.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAiModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Ide Baru</span>
              </button>
            </div>

            {savedGames.length === 0 ? (
              <div className="bg-white border border-[#E2E6E0] rounded-2xl p-12 text-center max-w-2xl mx-auto">
                <Bookmark className="w-9 h-9 text-[#1B5E3F] mx-auto mb-3" />
                <h2 className="font-display text-xl font-bold text-[#1A211C] mb-2">
                  Belum Ada Permainan Tersimpan
                </h2>
                <p className="text-sm text-[#525E56] mb-6">
                  Klik ikon simpan pada kartu permainan mana pun di Bank Permainan atau buat permainan baru menggunakan AI.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('bank')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors cursor-pointer"
                >
                  Buka Bank Permainan
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    isSaved={savedIds.includes(game.id)}
                    isInRundown={rundownIds.includes(game.id)}
                    onSelect={setSelectedGame}
                    onToggleSave={toggleSave}
                    onToggleRundown={toggleRundown}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#101612]/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter permainan"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E6E0]">
                <span className="font-display text-base font-bold text-[#1A211C]">
                  Filter Pencarian
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 rounded-lg text-[#525E56] hover:bg-[#F2F4F0]"
                  aria-label="Tutup filter"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderFilterControls()}
            </div>

            <div className="pt-4 mt-6 border-t border-[#E2E6E0]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#1B5E3F] rounded-lg"
              >
                Terapkan ({filteredGames.length} hasil)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <GameDetailModal
        game={selectedGame}
        isSaved={selectedGame ? savedIds.includes(selectedGame.id) : false}
        isInRundown={selectedGame ? rundownIds.includes(selectedGame.id) : false}
        onClose={() => setSelectedGame(null)}
        onToggleSave={toggleSave}
        onToggleRundown={toggleRundown}
        onDeleteAiGame={handleDeleteAiGame}
      />

      {/* AI Generator Modal */}
      <AiGeneratorModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onSaveGame={handleSaveAiGame}
      />

      <footer className="border-t border-[#E2E6E0] bg-white py-5 px-4 sm:px-6 mt-12 no-print">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6A766E]">
          <span>PanduLuar — Bank Ide & Panduan Lapangan Fasilitator Outbound</span>
          <span>Gunakan selalu protokol keselamatan dan prinsip Challenge by Choice di lapangan.</span>
        </div>
      </footer>
    </div>
  );
}
