import { Bookmark, Plus, Check, ShieldAlert, ArrowUpRight } from 'lucide-react';
import type { OutboundGame } from '../types/game';
import { GameVisualDiagram } from './GameVisualDiagram';

interface GameCardProps {
  game: OutboundGame;
  isSaved: boolean;
  isInRundown: boolean;
  onSelect: (game: OutboundGame) => void;
  onToggleSave: (gameId: string) => void;
  onToggleRundown: (gameId: string) => void;
}

export function GameCard({
  game,
  isSaved,
  isInRundown,
  onSelect,
  onToggleSave,
  onToggleRundown,
}: GameCardProps) {
  const riskTextClass =
    game.safetyGuide.riskLevel === 'Rendah'
      ? 'text-[#1B5E3F]'
      : game.safetyGuide.riskLevel === 'Sedang'
      ? 'text-[#B45309]'
      : 'text-[#B91C1C]';

  return (
    <article className="bg-white border border-[#E2E6E0] rounded-xl p-5 flex flex-col justify-between transition-colors hover:border-[#BFC9BF]">
      <div>
        {/* Quiet 1-line unboxed kicker metadata */}
        <div className="flex items-center justify-between gap-3 mb-2">
          <p className="text-xs font-medium text-[#525E56] truncate">
            <span>{game.functions[0]}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{game.ageCategory}</span>
            {game.source === 'ai' && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="text-[#1B5E3F] font-semibold">Ide AI</span>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => onToggleSave(game.id)}
            className={`shrink-0 p-1.5 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#1B5E3F] cursor-pointer ${
              isSaved
                ? 'text-[#1B5E3F] bg-[#1B5E3F]/10'
                : 'text-[#6A766E] hover:text-[#1A211C] hover:bg-[#F2F4F0]'
            }`}
            aria-label={isSaved ? `Hapus ${game.title} dari tersimpan` : `Simpan ${game.title}`}
            title={isSaved ? 'Tersimpan' : 'Simpan permainan'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-[#1A211C] leading-snug mb-2">
          <button
            type="button"
            onClick={() => onSelect(game)}
            className="text-left hover:text-[#1B5E3F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B5E3F]"
          >
            {game.title}
          </button>
        </h3>

        {/* Summary */}
        <p className="text-sm text-[#4A554E] leading-relaxed line-clamp-2 mb-3.5">
          {game.summary}
        </p>

        {/* Visual Field Schematic Preview */}
        <div className="mb-4">
          <GameVisualDiagram game={game} compact />
        </div>

        {/* Structured unboxed key facts */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 py-3 border-t border-b border-[#EEF0EC] text-xs mb-4">
          <div>
            <dt className="text-[#6A766E]">Durasi</dt>
            <dd className="font-mono font-medium text-[#1A211C] tabular-nums mt-0.5">
              {game.durationMinutes.min}–{game.durationMinutes.max} menit
            </dd>
          </div>
          <div>
            <dt className="text-[#6A766E]">Peserta</dt>
            <dd className="font-mono font-medium text-[#1A211C] tabular-nums mt-0.5">
              {game.participants.min}–{game.participants.max} orang
            </dd>
          </div>
          <div>
            <dt className="text-[#6A766E]">Kesulitan</dt>
            <dd className="font-medium text-[#1A211C] mt-0.5">{game.difficulty}</dd>
          </div>
          <div>
            <dt className="text-[#6A766E]">Risiko Lapangan</dt>
            <dd className={`font-medium mt-0.5 inline-flex items-center gap-1 ${riskTextClass}`}>
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{game.safetyGuide.riskLevel === 'Tinggi (Pengawasan Ketat)' ? 'Tinggi' : game.safetyGuide.riskLevel}</span>
            </dd>
          </div>
        </dl>

        {/* Equipment summary */}
        <div className="text-xs text-[#525E56] mb-5">
          <span className="font-medium text-[#1A211C]">Alat: </span>
          <span className="line-clamp-1 inline">
            {game.equipmentTier === 'Tanpa Alat'
              ? 'Tanpa alat tambahan'
              : game.equipment.join(', ')}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onSelect(game)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1A211C] bg-[#F2F4F0] hover:bg-[#E6EAE3] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B5E3F]"
        >
          <span>Lihat Panduan</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onToggleRundown(game.id)}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B5E3F] ${
            isInRundown
              ? 'border-[#1B5E3F] bg-[#1B5E3F]/10 text-[#1B5E3F]'
              : 'border-[#DCE1DA] bg-white text-[#3D4740] hover:border-[#1B5E3F] hover:text-[#1B5E3F]'
          }`}
        >
          {isInRundown ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Di Rundown</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rundown</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
