import { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  Check,
  Printer,
  Clock,
  ClipboardList,
  ArrowRight,
} from 'lucide-react';
import type { OutboundGame } from '../types/game';

interface RundownViewProps {
  rundownGames: OutboundGame[];
  sessionTitle: string;
  onChangeSessionTitle: (title: string) => void;
  onMoveGame: (index: number, direction: 'up' | 'down') => void;
  onRemoveGame: (gameId: string) => void;
  onClearRundown: () => void;
  onSelectGame: (game: OutboundGame) => void;
  onBrowseBank: () => void;
}

export function RundownView({
  rundownGames,
  sessionTitle,
  onChangeSessionTitle,
  onMoveGame,
  onRemoveGame,
  onClearRundown,
  onSelectGame,
  onBrowseBank,
}: RundownViewProps) {
  const [copied, setCopied] = useState(false);
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({});

  const totalMinMinutes = rundownGames.reduce(
    (sum, g) => sum + g.durationMinutes.min,
    0
  );
  const totalMaxMinutes = rundownGames.reduce(
    (sum, g) => sum + g.durationMinutes.max,
    0
  );

  // Aggregate unique equipment items across rundown
  const equipmentList = Array.from(
    new Set(
      rundownGames.flatMap((g) =>
        g.equipmentTier === 'Tanpa Alat'
          ? []
          : g.equipment.map((eq) => `${eq} (${g.title})`)
      )
    )
  );

  const toggleTool = (label: string) => {
    setCheckedTools((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleCopyRundown = async () => {
    const lines = [
      `RUNDOWN SESI OUTBOUND: ${sessionTitle || 'Kegiatan Lapangan'}`,
      `Total Permainan: ${rundownGames.length} | Estimasi Durasi: ${totalMinMinutes}–${totalMaxMinutes} menit`,
      '',
      'URUTAN SESI:',
      ...rundownGames.map(
        (g, idx) =>
          `${idx + 1}. ${g.title} (${g.durationMinutes.min}–${g.durationMinutes.max} mnt | ${g.ageCategory} | Risiko: ${g.safetyGuide.riskLevel})\n   Fungsi: ${g.functions.join(', ')}`
      ),
      '',
      'DAFTAR LOGISTIK & ALAT GABUNGAN:',
      ...(equipmentList.length > 0
        ? equipmentList.map((e) => `- ${e}`)
        : ['- Tidak ada alat khusus yang diperlukan']),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (rundownGames.length === 0) {
    return (
      <section className="max-w-3xl mx-auto py-16 px-4 text-center">
        <div className="bg-white border border-[#E2E6E0] rounded-2xl p-8 sm:p-12">
          <ClipboardList className="w-10 h-10 text-[#1B5E3F] mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-[#1A211C] mb-2">
            Susunan Rundown Masih Kosong
          </h2>
          <p className="text-sm text-[#525E56] max-w-md mx-auto leading-relaxed mb-6">
            Pilih permainan dari Bank Permainan atau hasilkan ide baru dengan AI, lalu klik tombol{' '}
            <span className="font-semibold text-[#1A211C]">+ Rundown</span> untuk menghitung total durasi sesi dan menyusun daftar alat otomatis.
          </p>
          <button
            type="button"
            onClick={onBrowseBank}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors cursor-pointer"
          >
            <span>Jelajahi Bank Permainan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E6E0] mb-8">
        <div className="flex-1 max-w-xl">
          <label
            htmlFor="session-title-input"
            className="block text-xs font-semibold text-[#525E56] mb-1.5"
          >
            Judul Kegiatan / Rencana Sesi Fasilitator
          </label>
          <input
            id="session-title-input"
            type="text"
            value={sessionTitle}
            onChange={(e) => onChangeSessionTitle(e.target.value)}
            placeholder="Misal: Team Building Divisi Operasional — Sesi Pagi"
            className="w-full font-display text-xl sm:text-2xl font-bold text-[#1A211C] bg-white border border-[#D4DBD3] rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#1B5E3F]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={handleCopyRundown}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1A211C] bg-white border border-[#DCE1DA] hover:bg-[#F2F4F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4 text-[#1B5E3F]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Rundown Tersalin' : 'Salin Rundown'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1A211C] bg-white border border-[#DCE1DA] hover:bg-[#F2F4F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Sesi</span>
          </button>

          <button
            type="button"
            onClick={onClearRundown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#B91C1C] hover:bg-[#FEF3F3] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4" />
            <span>Kosongkan</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Ordered rundown steps */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between text-xs text-[#525E56] mb-2">
            <span>Urutan Pelaksanaan ({rundownGames.length} permainan)</span>
            <span className="font-mono tabular-nums font-semibold text-[#1A211C] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#1B5E3F]" />
              Estimasi Total: {totalMinMinutes}–{totalMaxMinutes} menit
            </span>
          </div>

          {rundownGames.map((game, index) => (
            <div
              key={game.id}
              className="bg-white border border-[#E2E6E0] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono text-sm font-semibold text-[#1B5E3F] bg-[#1B5E3F]/10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-[#525E56] mb-0.5">
                    {game.functions.join(' · ')} · Risiko {game.safetyGuide.riskLevel}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#1A211C] truncate">
                    <button
                      type="button"
                      onClick={() => onSelectGame(game)}
                      className="hover:text-[#1B5E3F] transition-colors text-left cursor-pointer"
                    >
                      {game.title}
                    </button>
                  </h3>
                  <p className="text-xs font-mono text-[#525E56] tabular-nums mt-1">
                    {game.durationMinutes.min}–{game.durationMinutes.max} menit · {game.ageCategory} · {game.equipmentTier}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 no-print self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => onMoveGame(index, 'up')}
                  disabled={index === 0}
                  className="p-2 rounded-lg border border-[#E2E6E0] text-[#525E56] hover:text-[#1A211C] hover:bg-[#F7F8F6] disabled:opacity-35 cursor-pointer"
                  aria-label={`Naikkan urutan ${game.title}`}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onMoveGame(index, 'down')}
                  disabled={index === rundownGames.length - 1}
                  className="p-2 rounded-lg border border-[#E2E6E0] text-[#525E56] hover:text-[#1A211C] hover:bg-[#F7F8F6] disabled:opacity-35 cursor-pointer"
                  aria-label={`Turunkan urutan ${game.title}`}
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveGame(game.id)}
                  className="p-2 rounded-lg border border-[#E2E6E0] text-[#B91C1C] hover:bg-[#FEF3F3] transition-colors cursor-pointer"
                  aria-label={`Keluarkan ${game.title} dari rundown`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Combined Logistics Checklist */}
        <aside className="lg:col-span-4 bg-white border border-[#E2E6E0] rounded-xl p-5 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#1A211C]">
              Ceklis Logistik & Alat Gabungan
            </h3>
            <p className="text-xs text-[#525E56] mt-1">
              Seluruh perlengkapan dari permainan yang masuk ke rundown sesi ini.
            </p>
          </div>

          {equipmentList.length === 0 ? (
            <p className="text-sm text-[#1B5E3F] bg-[#F3F9F5] border border-[#CBE2D4] rounded-lg p-3">
              Semua permainan di rundown Anda tidak membutuhkan alat khusus.
            </p>
          ) : (
            <ul className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {equipmentList.map((item) => {
                const isChecked = Boolean(checkedTools[item]);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleTool(item)}
                      className={`w-full flex items-start gap-2.5 p-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                        isChecked
                          ? 'border-[#1B5E3F]/30 bg-[#1B5E3F]/5 text-[#6A766E]'
                          : 'border-[#EEF0EC] bg-[#FAFBF9] text-[#353F39] hover:border-[#D4DBD3]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          isChecked
                            ? 'bg-[#1B5E3F] border-[#1B5E3F] text-white'
                            : 'border-[#BFC9BF] bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                      </span>
                      <span className={`leading-relaxed ${isChecked ? 'line-through' : ''}`}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </section>
  );
}
