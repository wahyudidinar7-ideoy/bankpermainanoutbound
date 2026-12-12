import { useState } from 'react';
import { ShieldAlert, Check, ArrowUpRight } from 'lucide-react';
import type { OutboundGame, RiskLevel } from '../types/game';

interface SafetyProtocolViewProps {
  games: OutboundGame[];
  onSelectGame: (game: OutboundGame) => void;
}

const PRE_ACTIVITY_CHECKS = [
  'Periksa kontur tanah lapangan: bebas lubang tersembunyi, pecahan kaca, paku, dan akar menonjol.',
  'Lakukan skrining kesehatan singkat: tanyakan peserta yang memiliki riwayat cedera leher/punggung, asma, atau alergi.',
  'Pastikan kotak P3K dasar (plester, antiseptik, perban elastis, air minum cadangan) berada di titik terdekat pos.',
  'Terapkan prinsip Challenge by Choice: tidak ada paksaan fisik jika peserta merasa tidak nyaman atau takut.',
  'Periksa keutuhan alat: simpul tali tambang, kekuatan bambu/kayu, dan ujung pipa PVC atau gunting tumpul.',
  'Tetapkan sinyal darurat bersama (misal: tiupan peluit panjang 2 kali berarti seluruh aktivitas berhenti seketika).',
];

export function SafetyProtocolView({ games, onSelectGame }: SafetyProtocolViewProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [riskFilter, setRiskFilter] = useState<'Semua' | RiskLevel>('Semua');
  const [imgError, setImgError] = useState(false);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const filteredGames = games.filter((g) =>
    riskFilter === 'Semua' ? true : g.safetyGuide.riskLevel === riskFilter
  );

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Top Split: Briefing Photo + Pre-activity Inspection Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#E2E6E0] bg-[#1F3528] min-h-[260px]">
          {!imgError ? (
            <img
              src="/src/assets/images/outbound_safety_briefing_1797036672629.jpg"
              alt="Fasilitator outbound memberikan briefing keselamatan kepada peserta di area pepohonan"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white/80 text-center">
              <ShieldAlert className="w-10 h-10 mb-3" />
              <p className="font-display text-lg font-semibold">Briefing Keselamatan Lapangan</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
            <p className="text-xs font-medium text-white/80 mb-1">
              Standar Operasional Fasilitator
            </p>
            <h2 className="font-display text-xl font-bold leading-snug">
              Keselamatan adalah fondasi setiap sesi pembelajaran luar ruangan
            </h2>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E2E6E0] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#1A211C]">
                  Ceklis Inspeksi Sebelum Sesi Dimulai
                </h2>
                <p className="text-xs text-[#525E56] mt-0.5">
                  Verifikasi lapangan sebelum memberikan aba-aba permainan pertama.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#1B5E3F] tabular-nums">
                {completedCount}/{PRE_ACTIVITY_CHECKS.length} selesai
              </span>
            </div>

            <div className="space-y-2.5">
              {PRE_ACTIVITY_CHECKS.map((text, idx) => {
                const checked = Boolean(checkedItems[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#1B5E3F]/40 bg-[#F3F9F5] text-[#525E56]'
                        : 'border-[#E2E6E0] bg-[#FAFBF9] text-[#1A211C] hover:border-[#C5CCC6]'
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
                    <span className={`leading-relaxed ${checked ? 'line-through' : ''}`}>
                      {text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Risk Matrix Directory */}
      <div className="bg-white border border-[#E2E6E0] rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E6E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#1A211C]">
              Matriks Tingkat Risiko & Syarat Area Permainan
            </h3>
            <p className="text-xs text-[#525E56] mt-0.5">
              Tinjau cepat kebutuhan pengawasan dan kontraindikasi untuk seluruh {games.length} permainan di bank data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg">
            {(['Semua', 'Rendah', 'Sedang', 'Tinggi (Pengawasan Ketat)'] as const).map(
              (lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setRiskFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    riskFilter === lvl
                      ? 'bg-white text-[#1B5E3F] shadow-xs'
                      : 'text-[#525E56] hover:text-[#1A211C]'
                  }`}
                >
                  {lvl === 'Tinggi (Pengawasan Ketat)' ? 'Risiko Tinggi' : lvl}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2E6E0] bg-[#FAFBF9] text-xs font-semibold text-[#525E56]">
                <th className="py-3 px-5">Permainan</th>
                <th className="py-3 px-4">Tingkat Risiko</th>
                <th className="py-3 px-4">Syarat Area Utama</th>
                <th className="py-3 px-4">Pencegahan Kunci</th>
                <th className="py-3 px-5 text-right">Panduan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0EC]">
              {filteredGames.map((g) => {
                const riskColor =
                  g.safetyGuide.riskLevel === 'Rendah'
                    ? 'text-[#1B5E3F]'
                    : g.safetyGuide.riskLevel === 'Sedang'
                    ? 'text-[#B45309]'
                    : 'text-[#B91C1C]';

                return (
                  <tr key={g.id} className="hover:bg-[#FAFBF9] transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-[#1A211C] align-top">
                      <div>{g.title}</div>
                      <div className="text-xs font-normal text-[#6A766E] mt-0.5">
                        {g.ageCategory}
                      </div>
                    </td>
                    <td className={`py-3.5 px-4 font-semibold text-xs align-top whitespace-nowrap ${riskColor}`}>
                      {g.safetyGuide.riskLevel}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#424D46] leading-relaxed align-top max-w-xs">
                      {g.safetyGuide.areaRequirements}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#424D46] leading-relaxed align-top max-w-sm">
                      {g.safetyGuide.precautions[0] ?? '-'}
                    </td>
                    <td className="py-3.5 px-5 text-right align-top">
                      <button
                        type="button"
                        onClick={() => onSelectGame(g)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E3F] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
