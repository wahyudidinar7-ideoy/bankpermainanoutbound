import { useState, useEffect } from 'react';
import { X, Sparkles, Loader2, AlertCircle, Check, Plus, RefreshCw } from 'lucide-react';
import {
  AGE_CATEGORIES,
  DIFFICULTY_LEVELS,
  GAME_FUNCTIONS,
  type AgeCategory,
  type DifficultyLevel,
  type GameFunction,
  type OutboundGame,
} from '../types/game';
import { GameVisualDiagram } from './GameVisualDiagram';

interface AiGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveGame: (game: OutboundGame, addToRundown: boolean) => void;
}

const EQUIPMENT_PRESETS = [
  'Tanpa alat sama sekali',
  'Tali tambang / rafia & bola plastik',
  'Sedotan, kertas & selotip',
  'Cone olahraga & penutup mata',
  'Air, ember & gelas plastik',
];

export function AiGeneratorModal({
  isOpen,
  onClose,
  onSaveGame,
}: AiGeneratorModalProps) {
  const [focusFunction, setFocusFunction] = useState<GameFunction>('Kerjasama Tim');
  const [ageCategory, setAgeCategory] = useState<AgeCategory>('Semua Usia');
  const [durationTarget, setDurationTarget] = useState<number>(30);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Menengah');
  const [availableEquipment, setAvailableEquipment] = useState<string>('Tali tambang / rafia & bola plastik');
  const [participantCount, setParticipantCount] = useState<string>('12–20 orang');
  const [extraContext, setExtraContext] = useState<string>('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedGame, setGeneratedGame] = useState<OutboundGame | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/games/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          focusFunction,
          ageCategory,
          durationTarget,
          difficulty,
          availableEquipment,
          participantCount,
          extraContext,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Gagal menghasilkan ide permainan baru.');
      }

      if (!data?.game) {
        throw new Error('Format data permainan dari server tidak lengkap.');
      }

      setGeneratedGame(data.game as OutboundGame);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan jaringan saat menghubungi generator AI.';
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAndClose = (addToRundown: boolean) => {
    if (!generatedGame) return;
    onSaveGame(generatedGame, addToRundown);
    setGeneratedGame(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101612]/45 backdrop-blur-[2px] p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-generator-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onClose();
      }}
    >
      <div className="bg-white w-full max-w-3xl sm:rounded-2xl border border-[#DCE1DA] shadow-xl max-h-full sm:max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E6E0] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#1B5E3F]">
              Generator Ide Lapangan Otomatis
            </p>
            <h2
              id="ai-generator-title"
              className="font-display text-xl font-bold text-[#1A211C]"
            >
              Buat Permainan Outbound Baru dengan AI
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E6E0] text-[#525E56] hover:text-[#1A211C] hover:bg-[#F7F8F6] transition-colors disabled:opacity-50 cursor-pointer"
            aria-label="Tutup generator AI"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!generatedGame ? (
            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ai-function"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Fokus Fungsi Permainan
                  </label>
                  <select
                    id="ai-function"
                    value={focusFunction}
                    onChange={(e) => setFocusFunction(e.target.value as GameFunction)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F]"
                  >
                    {GAME_FUNCTIONS.map((fn) => (
                      <option key={fn} value={fn}>
                        {fn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ai-age"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Kategori Usia Peserta
                  </label>
                  <select
                    id="ai-age"
                    value={ageCategory}
                    onChange={(e) => setAgeCategory(e.target.value as AgeCategory)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F]"
                  >
                    {AGE_CATEGORIES.map((age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ai-duration"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Target Durasi (Menit)
                  </label>
                  <select
                    id="ai-duration"
                    value={durationTarget}
                    onChange={(e) => setDurationTarget(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F] font-mono tabular-nums"
                  >
                    <option value={15}>15 menit (Singkat / Ice Breaking)</option>
                    <option value={25}>25 menit (Sedang)</option>
                    <option value={35}>35 menit (Standar Inti)</option>
                    <option value={50}>50 menit (Tantangan Panjang)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ai-difficulty"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Tingkat Kesulitan
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F2F4F0] rounded-lg">
                    {DIFFICULTY_LEVELS.map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setDifficulty(level)}
                        className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          difficulty === level
                            ? 'bg-white text-[#1B5E3F] shadow-xs'
                            : 'text-[#525E56] hover:text-[#1A211C]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="ai-equipment"
                  className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                >
                  Alat yang Tersedia di Lapangan
                </label>
                <input
                  id="ai-equipment"
                  type="text"
                  value={availableEquipment}
                  onChange={(e) => setAvailableEquipment(e.target.value)}
                  placeholder="Contoh: Tali rafia, bola pingpong, atau tanpa alat"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {EQUIPMENT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAvailableEquipment(preset)}
                      className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        availableEquipment === preset
                          ? 'border-[#1B5E3F] bg-[#1B5E3F]/10 text-[#1B5E3F] font-medium'
                          : 'border-[#E2E6E0] bg-[#FAFBF9] text-[#525E56] hover:border-[#BFC9BF]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ai-participants"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Perkiraan Jumlah Peserta
                  </label>
                  <input
                    id="ai-participants"
                    type="text"
                    value={participantCount}
                    onChange={(e) => setParticipantCount(e.target.value)}
                    placeholder="Contoh: 15–25 orang"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ai-context"
                    className="block text-xs font-semibold text-[#1A211C] mb-1.5"
                  >
                    Kondisi Lokasi / Catatan Khusus (Opsional)
                  </label>
                  <input
                    id="ai-context"
                    type="text"
                    value={extraContext}
                    onChange={(e) => setExtraContext(e.target.value)}
                    placeholder="Misal: Lapangan berumput teduh, sesi sore"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4DBD3] rounded-lg focus:outline-none focus:border-[#1B5E3F]"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl border border-[#F4C7C7] bg-[#FEF3F3] flex items-start gap-2.5 text-sm text-[#991B1B]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Gagal Menghasilkan Permainan</p>
                    <p className="text-xs mt-0.5 leading-relaxed">{errorMsg}</p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#EEF0EC]">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isLoading}
                  className="px-4 py-2.5 text-sm font-medium text-[#525E56] hover:text-[#1A211C] rounded-lg transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors disabled:opacity-70 cursor-pointer whitespace-nowrap"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyusun Panduan...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Permainan Baru</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Preview generated game */
            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-[#CBE2D4] bg-[#F3F9F5] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#1B5E3F]">
                    Ide Permainan Siap Disimpan
                  </p>
                  <p className="text-sm text-[#353F39] mt-0.5">
                    Periksa detail rancangan di bawah sebelum menyimpannya ke bank permainan Anda.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleGenerate()}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1B5E3F] bg-white border border-[#CBE2D4] rounded-lg hover:bg-[#FAFBF9] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  <span>Buat Variasi Lain</span>
                </button>
              </div>

              <div>
                <p className="text-xs font-medium text-[#525E56] mb-1">
                  {generatedGame.functions.join(' · ')} · {generatedGame.ageCategory}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1A211C] mb-2">
                  {generatedGame.title}
                </h3>
                <p className="text-sm text-[#353F39] leading-relaxed mb-4">
                  {generatedGame.summary}
                </p>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-[#F7F8F6] border border-[#E2E6E0] rounded-xl text-xs">
                  <div>
                    <dt className="text-[#6A766E]">Durasi</dt>
                    <dd className="font-mono font-semibold text-[#1A211C] tabular-nums mt-0.5">
                      {generatedGame.durationMinutes.min}–{generatedGame.durationMinutes.max} mnt
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6A766E]">Peserta</dt>
                    <dd className="font-mono font-semibold text-[#1A211C] tabular-nums mt-0.5">
                      {generatedGame.participants.min}–{generatedGame.participants.max} org
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6A766E]">Kesulitan</dt>
                    <dd className="font-semibold text-[#1A211C] mt-0.5">
                      {generatedGame.difficulty}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6A766E]">Risiko</dt>
                    <dd className="font-semibold text-[#1A211C] mt-0.5">
                      {generatedGame.safetyGuide.riskLevel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#1A211C] mb-2">
                  Skema Lapangan &amp; Alur Permainan
                </h4>
                <GameVisualDiagram game={generatedGame} interactive />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div>
                  <h4 className="font-display font-semibold text-[#1A211C] mb-1.5">
                    Fungsi & Tujuan
                  </h4>
                  <p className="text-[#424D46] leading-relaxed mb-3">
                    {generatedGame.purpose}
                  </p>
                  <h4 className="font-display font-semibold text-[#1A211C] mb-1.5">
                    Alat Dibutuhkan
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-[#424D46]">
                    {generatedGame.equipment.map((eq, i) => (
                      <li key={i}>{eq}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-[#1A211C] mb-1.5">
                    Panduan Keselamatan
                  </h4>
                  <p className="text-xs text-[#525E56] mb-2">
                    <span className="font-semibold text-[#1A211C]">Syarat Area: </span>
                    {generatedGame.safetyGuide.areaRequirements}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[#424D46]">
                    {generatedGame.safetyGuide.precautions.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#1A211C] mb-2">
                  Langkah Pelaksanaan ({generatedGame.steps.length} Tahap)
                </h4>
                <ol className="space-y-2.5">
                  {generatedGame.steps.map((s, i) => (
                    <li
                      key={i}
                      className="p-3 rounded-lg border border-[#E2E6E0] bg-[#FAFBF9] text-sm"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1B5E3F] mr-2">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-medium text-[#525E56] mr-1.5">
                        {s.phase} ·
                      </span>
                      <span className="font-semibold text-[#1A211C]">{s.title}: </span>
                      <span className="text-[#424D46]">{s.instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-4 border-t border-[#E2E6E0] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setGeneratedGame(null)}
                  className="px-4 py-2 text-sm font-medium text-[#525E56] hover:text-[#1A211C] cursor-pointer"
                >
                  Ubah Kriteria
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveAndClose(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#1B5E3F] border border-[#1B5E3F] bg-white hover:bg-[#1B5E3F]/5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Check className="w-4 h-4" />
                    <span>Simpan ke Bank</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveAndClose(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1B5E3F] hover:bg-[#154A31] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Simpan & Masuk Rundown</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
