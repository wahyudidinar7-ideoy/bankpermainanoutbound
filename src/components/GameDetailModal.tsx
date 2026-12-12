import { useEffect, useState } from 'react';
import {
  X,
  Bookmark,
  Plus,
  Check,
  Copy,
  ShieldAlert,
  Trash2,
  Printer,
} from 'lucide-react';
import type { OutboundGame } from '../types/game';
import { GameVisualDiagram } from './GameVisualDiagram';

interface GameDetailModalProps {
  game: OutboundGame | null;
  isSaved: boolean;
  isInRundown: boolean;
  onClose: () => void;
  onToggleSave: (gameId: string) => void;
  onToggleRundown: (gameId: string) => void;
  onDeleteAiGame?: (gameId: string) => void;
}

export function GameDetailModal({
  game,
  isSaved,
  isInRundown,
  onClose,
  onToggleSave,
  onToggleRundown,
  onDeleteAiGame,
}: GameDetailModalProps) {
  const [checkedTools, setCheckedTools] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCheckedTools({});
    setCopied(false);
  }, [game?.id]);

  useEffect(() => {
    if (!game) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  const toggleTool = (index: number) => {
    setCheckedTools((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleCopyBrief = async () => {
    const lines = [
      `PERMAINAN OUTBOUND: ${game.title}`,
      `Usia: ${game.ageCategory} | Durasi: ${game.durationMinutes.min}–${game.durationMinutes.max} menit | Peserta: ${game.participants.min}–${game.participants.max} orang | Kesulitan: ${game.difficulty}`,
      `Fungsi: ${game.functions.join(', ')}`,
      '',
      `TUJUAN & FUNGSI:`,
      game.purpose,
      '',
      `ALAT YANG DIBUTUHKAN (${game.equipmentTier}):`,
      ...game.equipment.map((eq) => `- ${eq}`),
      '',
      `LANGKAH PELAKSANAAN:`,
      ...game.steps.map(
        (step, idx) => `${idx + 1}. [${step.phase}] ${step.title}\n   ${step.instruction}`
      ),
      '',
      `PANDUAN KESELAMATAN (Risiko: ${game.safetyGuide.riskLevel}):`,
      `Syarat Area: ${game.safetyGuide.areaRequirements}`,
      `Pencegahan:`,
      ...game.safetyGuide.precautions.map((p) => `- ${p}`),
      `Yang Harus Dihindari:`,
      ...game.safetyGuide.contraindications.map((c) => `- ${c}`),
      '',
      `TIPS FASILITATOR:`,
      game.facilitatorTips,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const riskBoxStyles =
    game.safetyGuide.riskLevel === 'Rendah'
      ? 'border-[#CBE2D4] bg-[#F3F9F5]'
      : game.safetyGuide.riskLevel === 'Sedang'
      ? 'border-[#F2D9B3] bg-[#FEF9F0]'
      : 'border-[#F4C7C7] bg-[#FEF3F3]';

  const riskLabelColor =
    game.safetyGuide.riskLevel === 'Rendah'
      ? 'text-[#1B5E3F]'
      : game.safetyGuide.riskLevel === 'Sedang'
      ? 'text-[#B45309]'
      : 'text-[#B91C1C]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101612]/45 backdrop-blur-[2px] p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-4xl sm:rounded-2xl border border-[#DCE1DA] shadow-xl max-h-full sm:max-h-[90vh] flex flex-col overflow-hidden">
        {/* Sticky modal header */}
        <div className="px-6 py-4 border-b border-[#E2E6E0] flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#525E56] truncate">
              <span>{game.functions.join(' · ')}</span>
              {game.source === 'ai' && (
                <>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="text-[#1B5E3F] font-semibold">Dibuat dengan AI</span>
                </>
              )}
            </p>
            <h2
              id="game-detail-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#1A211C] truncate"
            >
              {game.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E6E0] text-[#525E56] hover:text-[#1A211C] hover:bg-[#F7F8F6] transition-colors shrink-0 cursor-pointer"
            aria-label="Tutup detail permainan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          {/* Summary & Core Specs */}
          <section>
            <p className="text-base text-[#353F39] leading-relaxed mb-6">
              {game.summary}
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 p-4 bg-[#F7F8F6] border border-[#E2E6E0] rounded-xl text-sm">
              <div>
                <dt className="text-xs text-[#6A766E]">Kategori Usia</dt>
                <dd className="font-semibold text-[#1A211C] mt-1">{game.ageCategory}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A766E]">Durasi Ideal</dt>
                <dd className="font-mono font-semibold text-[#1A211C] tabular-nums mt-1">
                  {game.durationMinutes.min}–{game.durationMinutes.max} mnt
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A766E]">Jumlah Peserta</dt>
                <dd className="font-mono font-semibold text-[#1A211C] tabular-nums mt-1">
                  {game.participants.min}–{game.participants.max} org
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A766E]">Tingkat Kesulitan</dt>
                <dd className="font-semibold text-[#1A211C] mt-1">{game.difficulty}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6A766E]">Kebutuhan Alat</dt>
                <dd className="font-semibold text-[#1A211C] mt-1">{game.equipmentTier}</dd>
              </div>
            </dl>
          </section>

          {/* Interactive Tactical Field Diagram */}
          <section className="pt-2 border-t border-[#EEF0EC]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-base font-semibold text-[#1A211C]">
                Visualisasi Skema &amp; Alur Permainan
              </h3>
              <span className="text-xs text-[#6A766E]">
                Pilih lapisan untuk menyoroti posisi alat, alur gerak, atau zona keselamatan
              </span>
            </div>
            <GameVisualDiagram game={game} interactive />
          </section>

          {/* Purpose & Learning Outcomes */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#EEF0EC]">
            <div>
              <h3 className="font-display text-base font-semibold text-[#1A211C] mb-2">
                Fungsi & Tujuan Permainan
              </h3>
              <p className="text-sm text-[#424D46] leading-relaxed">{game.purpose}</p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#1A211C] mb-2">
                Poin Pembelajaran & Debriefing
              </h3>
              <ul className="space-y-2 text-sm text-[#424D46]">
                {game.learningOutcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1B5E3F] font-semibold mt-0.5 tabular-nums">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Equipment Checklist */}
          <section className="pt-4 border-t border-[#EEF0EC]">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="font-display text-base font-semibold text-[#1A211C]">
                Daftar Alat yang Dibutuhkan
              </h3>
              <span className="text-xs text-[#6A766E]">
                Klik item untuk menandai kesiapan lapangan
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {game.equipment.map((item, idx) => {
                const checked = Boolean(checkedTools[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleTool(idx)}
                    className={`flex items-start gap-3 p-3 rounded-lg border text-left text-sm transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#1B5E3F]/40 bg-[#1B5E3F]/5 text-[#1A211C]'
                        : 'border-[#E2E6E0] bg-white text-[#353F39] hover:bg-[#F7F8F6]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-[#1B5E3F] border-[#1B5E3F] text-white'
                          : 'border-[#BFC9BF] bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className={checked ? 'line-through text-[#6A766E]' : ''}>
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step-by-Step Instructions */}
          <section className="pt-4 border-t border-[#EEF0EC]">
            <h3 className="font-display text-base font-semibold text-[#1A211C] mb-4">
              Langkah-langkah Pelaksanaan Fasilitator
            </h3>
            <ol className="space-y-4">
              {game.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-xl border border-[#E2E6E0] bg-[#FAFBF9]"
                >
                  <div className="flex items-baseline gap-3 mb-1.5">
                    <span className="font-mono text-xs font-semibold text-[#1B5E3F] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium text-[#525E56]">
                      {step.phase}
                    </span>
                    <span aria-hidden="true" className="text-[#C5CCC6]">·</span>
                    <h4 className="font-display text-sm font-semibold text-[#1A211C]">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#424D46] leading-relaxed pl-7">
                    {step.instruction}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Safety Guide */}
          <section className={`p-5 rounded-xl border ${riskBoxStyles}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className={`w-5 h-5 ${riskLabelColor}`} aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#1A211C]">
                  Panduan Keselamatan Lapangan
                </h3>
              </div>
              <span className={`text-xs font-semibold ${riskLabelColor}`}>
                Tingkat Risiko: {game.safetyGuide.riskLevel}
              </span>
            </div>

            <div className="space-y-4 text-sm text-[#353F39]">
              <div>
                <p className="font-semibold text-[#1A211C] mb-1">Syarat Area & Lapangan</p>
                <p className="leading-relaxed">{game.safetyGuide.areaRequirements}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-[#1A211C] mb-1.5">Langkah Pencegahan Wajib</p>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {game.safetyGuide.precautions.map((item, i) => (
                      <li key={i} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-[#1A211C] mb-1.5">Hal yang Harus Dihindari</p>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {game.safetyGuide.contraindications.map((item, i) => (
                      <li key={i} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Facilitator Tips */}
          {game.facilitatorTips && (
            <section className="p-4 rounded-xl border border-[#E2E6E0] bg-white">
              <h3 className="font-display text-sm font-semibold text-[#1A211C] mb-1">
                Catatan & Variasi Fasilitator
              </h3>
              <p className="text-sm text-[#424D46] leading-relaxed">
                {game.facilitatorTips}
              </p>
            </section>
          )}
        </div>

        {/* Sticky modal footer actions */}
        <div className="px-6 py-4 border-t border-[#E2E6E0] bg-[#FAFBF9] flex flex-wrap items-center justify-between gap-3 shrink-0 no-print">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleRundown(game.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                isInRundown
                  ? 'bg-[#1B5E3F] text-white hover:bg-[#154A31]'
                  : 'bg-[#1B5E3F] text-white hover:bg-[#154A31]'
              }`}
            >
              {isInRundown ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Ada di Rundown</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Tambah ke Rundown</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(game.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                isSaved
                  ? 'border-[#1B5E3F] bg-[#1B5E3F]/10 text-[#1B5E3F]'
                  : 'border-[#DCE1DA] bg-white text-[#353F39] hover:bg-[#F1F3EF]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-[#DCE1DA] bg-white text-[#353F39] hover:bg-[#F1F3EF] transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#1B5E3F]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tersalin' : 'Salin Panduan'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-[#DCE1DA] bg-white text-[#353F39] hover:bg-[#F1F3EF] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak</span>
            </button>

            {game.source === 'ai' && onDeleteAiGame && (
              <button
                type="button"
                onClick={() => {
                  onDeleteAiGame(game.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-[#F4C7C7] bg-white text-[#B91C1C] hover:bg-[#FEF3F3] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
