import { useState } from 'react';
import type { OutboundGame, VisualFormation } from '../types/game';

export type DiagramLayer = 'all' | 'setup' | 'flow' | 'safety';

interface GameVisualDiagramProps {
  game: OutboundGame;
  compact?: boolean;
  interactive?: boolean;
}

interface DiagramMeta {
  dimensions: string;
  caption: string;
}

const CURATED_DIAGRAM_META: Record<string, DiagramMeta> = {
  'curated-human-knot': {
    dimensions: 'Area 5m × 5m',
    caption: 'Pegangan tangan menyilang di dalam lingkaran diurai bertahap tanpa melepas genggaman.',
  },
  'curated-blind-polygon': {
    dimensions: 'Area 10m × 10m',
    caption: 'Peserta bermata tertutup menarik tali melingkar membentuk bangun datar lewat komando suara.',
  },
  'curated-pipa-bocor': {
    dimensions: 'Jarak 8–10m',
    caption: 'Tim penutup lubang menahan air pada pipa PVC berlubang sementara tim estafet mengisi air dari dua jalur terpisah.',
  },
  'curated-spider-web': {
    dimensions: 'Bentang 3–4m',
    caption: 'Pengangkatan horizontal melewati lubang jaring bertanda lonceng dengan spotter dan matras di kedua sisi.',
  },
  'curated-angin-berhembus': {
    dimensions: 'Jarak titik 1m',
    caption: 'Pemain di tengah memanggil kesamaan ciri; peserta terkait bertukar titik non-sebelahan secara tertib.',
  },
  'curated-trust-fall': {
    dimensions: 'Tinggi 80–100 cm',
    caption: 'Penjatuh bertumpu lurus dengan tangan menyilang di dada, ditangkap dua baris lengan selang-seling.',
  },
  'curated-helium-stick': {
    dimensions: 'Panjang 2,5–3m',
    caption: 'Dua baris berhadapan menopang tongkat ringan di punggung jari telunjuk dan menyelaraskan gerak turun.',
  },
  'curated-minefield': {
    dimensions: 'Arena 6m × 10m',
    caption: 'Navigator di luar batas tali memandu penjelajah bermata tertutup melewati rintangan lunak.',
  },
  'curated-menara-sedotan': {
    dimensions: 'Meja / Area Teduh',
    caption: 'Konstruksi menara sedotan berbasis fondasi segitiga yang harus berdiri mandiri minimal 10 detik.',
  },
  'curated-tali-gurita': {
    dimensions: 'Lintasan 12–15m',
    caption: 'Tarikan serempak pada 8 tali radial mengangkat ring pembawa bola menuju cone tujuan.',
  },
  'curated-all-aboard': {
    dimensions: 'Terpal 1,5m → ¼',
    caption: 'Lipatan alas diperkecil bertahap; peserta saling menopang titik berat selama 10 detik.',
  },
  'curated-sandi-gerak': {
    dimensions: 'Jarak baris 2m',
    caption: 'Pesan gerakan dioper berantai ke depan lewat tepukan bahu tanpa suara.',
  },
  'curated-evakuasi-tandu': {
    dimensions: 'Rute Zig-Zag 25m',
    caption: 'Tandu bambu-sarung diangkat setinggi pinggang dengan 1 spotter kepala melewati lintasan cone.',
  },
  'curated-estafet-karung-strategi': {
    dimensions: 'Lintasan 10m',
    caption: 'Pasangan berjalan cepat sambil menjepit balon di antara punggung atau bahu memutari cone.',
  },
};

export function GameVisualDiagram({
  game,
  compact = false,
  interactive = false,
}: GameVisualDiagramProps) {
  const [layer, setLayer] = useState<DiagramLayer>('all');

  const showSetup = layer === 'all' || layer === 'setup';
  const showFlow = layer === 'all' || layer === 'flow';
  const showSafety = layer === 'all' || layer === 'safety';

  const opacityFor = (group: 'setup' | 'flow' | 'safety') => {
    if (layer === 'all') return 1;
    return layer === group ? 1 : 0.16;
  };

  const meta: DiagramMeta = CURATED_DIAGRAM_META[game.id] ?? {
    dimensions: game.visualBlueprint?.dimensions || 'Area 8m × 8m',
    caption:
      game.visualBlueprint?.flowCaption ||
      'Skema penempatan peserta, perlengkapan, dan zona aman fasilitator di lapangan.',
  };

  const renderSvgContent = () => {
    switch (game.id) {
      case 'curated-human-knot': {
        const pts = Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 8 - Math.PI / 2;
          return {
            x: 200 + Math.cos(angle) * 72,
            y: 112 + Math.sin(angle) * 66,
            label: `P${i + 1}`,
          };
        });
        const chords: [number, number][] = [
          [0, 3],
          [1, 5],
          [2, 6],
          [4, 7],
          [0, 5],
          [2, 7],
          [1, 4],
          [3, 6],
        ];
        return (
          <>
            {/* Safety zone */}
            <g opacity={opacityFor('safety')}>
              <circle
                cx="200"
                cy="112"
                r="94"
                fill="#1B5E3F"
                fillOpacity="0.06"
                stroke="#1B5E3F"
                strokeWidth="1.2"
                strokeDasharray="5 4"
              />
              <text x="200" y="14" textAnchor="middle" className="fill-[#1B5E3F] text-[9px] font-mono font-semibold">
                ZONA DATAR Ø 5m (BEBAS BATU)
              </text>
              {/* Facilitator */}
              <rect x="322" y="96" width="54" height="22" rx="4" fill="#B45309" fillOpacity="0.12" stroke="#B45309" strokeWidth="1" />
              <text x="349" y="110" textAnchor="middle" className="fill-[#92400E] text-[8.5px] font-semibold">
                Fasilitator
              </text>
            </g>

            {/* Setup: criss-cross hand links & nodes */}
            <g opacity={opacityFor('setup')}>
              {chords.map(([a, b], idx) => (
                <line
                  key={idx}
                  x1={pts[a].x}
                  y1={pts[a].y}
                  x2={pts[b].x}
                  y2={pts[b].y}
                  stroke="#525E56"
                  strokeWidth="1.6"
                />
              ))}
              {pts.map((p, idx) => (
                <g key={idx}>
                  <circle cx={p.x} cy={p.y} r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.6" />
                  <text x={p.x} y={p.y + 3} textAnchor="middle" className="fill-[#1A211C] text-[8px] font-mono font-semibold">
                    {p.label}
                  </text>
                </g>
              ))}
            </g>

            {/* Flow: untangle curved arrows */}
            <g opacity={opacityFor('flow')}>
              <path
                d="M 162 70 C 178 48, 222 48, 238 70"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.8"
                markerEnd="url(#arrow-amber)"
              />
              <path
                d="M 244 150 C 224 172, 176 172, 156 150"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.8"
                markerEnd="url(#arrow-amber)"
              />
              <text x="200" y="212" textAnchor="middle" className="fill-[#B45309] text-[9px] font-semibold">
                Urai belitan (melangkah &amp; menunduk tanpa melepas pegangan)
              </text>
            </g>
          </>
        );
      }

      case 'curated-blind-polygon': {
        const pts = [
          { x: 118, y: 66 },
          { x: 196, y: 46 },
          { x: 274, y: 68 },
          { x: 292, y: 122 },
          { x: 256, y: 170 },
          { x: 184, y: 178 },
          { x: 118, y: 158 },
          { x: 102, y: 108 },
        ];
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="44" y="20" width="312" height="182" rx="6" fill="#1B5E3F" fillOpacity="0.05" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="5 4" />
              <text x="54" y="34" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                BATAS AMAN 10m × 10m
              </text>
              <circle cx="34" cy="112" r="9" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
              <text x="34" y="131" textAnchor="middle" className="fill-[#92400E] text-[7.5px] font-semibold">Spotter</text>
              <circle cx="366" cy="112" r="9" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
              <text x="366" y="131" textAnchor="middle" className="fill-[#92400E] text-[7.5px] font-semibold">Spotter</text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Rope loop */}
              <polygon
                points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#8B5E34"
                strokeWidth="3"
              />
              {pts.map((p, idx) => (
                <g key={idx}>
                  <circle cx={p.x} cy={p.y} r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.6" />
                  {/* Blindfold bar */}
                  <rect x={p.x - 6} y={p.y - 3} width="12" height="4" rx="1" fill="#1A211C" />
                </g>
              ))}
              <text x="200" y="196" textAnchor="middle" className="fill-[#424D46] text-[8.5px] font-medium">
                Tali melingkar 15–20m · Semua peserta memakai penutup mata
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              {/* Target Triangle */}
              <polygon
                points="200,60 264,158 136,158"
                fill="#D97706"
                fillOpacity="0.09"
                stroke="#D97706"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
              <text x="200" y="124" textAnchor="middle" className="fill-[#B45309] text-[9px] font-semibold">
                Target Bangun: Segitiga / Persegi
              </text>
              <path d="M 122 86 L 154 102" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />
              <path d="M 278 90 L 246 106" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />
            </g>
          </>
        );
      }

      case 'curated-pipa-bocor': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="20" y="16" width="360" height="188" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="30" y="30" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                AREA RUMPUT RESAPAN AIR · JALUR LARI TERPISAH
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Left & Right Water Buckets */}
              <rect x="34" y="88" width="36" height="42" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="52" y="113" textAnchor="middle" className="fill-[#1E40AF] text-[8px] font-semibold">Ember</text>
              <text x="52" y="144" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">8–10m</text>

              <rect x="330" y="88" width="36" height="42" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="348" y="113" textAnchor="middle" className="fill-[#1E40AF] text-[8px] font-semibold">Ember</text>
              <text x="348" y="144" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">8–10m</text>

              {/* Center PVC Pipe 1m */}
              <rect x="184" y="48" width="32" height="122" rx="3" fill="#E5E7EB" stroke="#374151" strokeWidth="1.8" />
              {/* Water level inside */}
              <rect x="186" y="96" width="28" height="72" fill="#60A5FA" fillOpacity="0.55" />
              {/* Pingpong ball */}
              <circle cx="200" cy="96" r="7" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.2" />
              {/* Pipe holes */}
              {[78, 102, 126, 148].map((y) => (
                <g key={y}>
                  <circle cx="184" cy={y} r="3" fill="#1A211C" />
                  <circle cx="216" cy={y + 6} r="3" fill="#1A211C" />
                </g>
              ))}
              {/* Plugger players */}
              <circle cx="164" cy="108" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <text x="164" y="111" textAnchor="middle" className="fill-[#1A211C] text-[7.5px] font-semibold">Tutup</text>
              <circle cx="236" cy="126" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <text x="236" y="129" textAnchor="middle" className="fill-[#1A211C] text-[7.5px] font-semibold">Tutup</text>
              <text x="200" y="185" textAnchor="middle" className="fill-[#1A211C] text-[8.5px] font-semibold">
                Pipa PVC 1m + Bola Pingpong
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              {/* Non-crossing relay paths */}
              <path d="M 74 96 L 176 58" stroke="#D97706" strokeWidth="1.7" markerEnd="url(#arrow-amber)" />
              <path d="M 176 136 L 74 126" stroke="#1B5E3F" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
              <path d="M 326 96 L 224 58" stroke="#D97706" strokeWidth="1.7" markerEnd="url(#arrow-amber)" />
              <path d="M 224 136 L 326 126" stroke="#1B5E3F" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
              {/* Ball rising arrow */}
              <path d="M 200 84 L 200 42" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" />
              <text x="122" y="64" textAnchor="middle" className="fill-[#B45309] text-[8px] font-semibold">Tuang gelas</text>
              <text x="278" y="64" textAnchor="middle" className="fill-[#B45309] text-[8px] font-semibold">Tuang gelas</text>
            </g>
          </>
        );
      }

      case 'curated-spider-web': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              {/* Foam protective mats */}
              <rect x="115" y="152" width="170" height="22" rx="4" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5" />
              <text x="200" y="166" textAnchor="middle" className="fill-[#B91C1C] text-[8.5px] font-semibold">
                MATRAS PENGAMAN + 4 SPOTTER PER SISI
              </text>
              <text x="200" y="20" textAnchor="middle" className="fill-[#B91C1C] text-[8.5px] font-semibold">
                PENGAWASAN KETAT · DILARANG MELOMPAT (DIVING)
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Two vertical posts */}
              <rect x="126" y="34" width="10" height="122" rx="2" fill="#78350F" />
              <rect x="264" y="34" width="10" height="122" rx="2" fill="#78350F" />
              <text x="200" y="188" textAnchor="middle" className="fill-[#424D46] text-[8.5px] font-mono">
                Bentang 2 tiang: 3–4 meter · Tiap lubang hanya 1× pakai
              </text>

              {/* Web frame & openings */}
              <rect x="136" y="42" width="128" height="104" fill="none" stroke="#8B5E34" strokeWidth="1.8" />
              <line x1="136" y1="88" x2="264" y2="88" stroke="#8B5E34" strokeWidth="1.4" />
              <line x1="136" y1="118" x2="264" y2="118" stroke="#8B5E34" strokeWidth="1.4" />
              <line x1="180" y1="42" x2="180" y2="146" stroke="#8B5E34" strokeWidth="1.4" />
              <line x1="224" y1="42" x2="224" y2="146" stroke="#8B5E34" strokeWidth="1.4" />
              <line x1="136" y1="42" x2="180" y2="88" stroke="#8B5E34" strokeWidth="1.2" />
              <line x1="264" y1="42" x2="224" y2="88" stroke="#8B5E34" strokeWidth="1.2" />

              {/* Bells */}
              <circle cx="180" cy="88" r="4" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />
              <circle cx="224" cy="118" r="4" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />

              {/* Spotter groups left & right */}
              <circle cx="84" cy="86" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <circle cx="84" cy="114" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <text x="64" y="138" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">Penopang Berangkat</text>

              <circle cx="316" cy="86" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <circle cx="316" cy="114" r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <text x="336" y="138" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">Penopang Tujuan</text>
            </g>

            <g opacity={opacityFor('flow')}>
              <rect x="184" y="54" width="36" height="16" rx="8" fill="#D97706" fillOpacity="0.2" stroke="#D97706" strokeWidth="1.5" />
              <path d="M 98 62 L 302 62" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" />
              <text x="200" y="36" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Angkat mendatar tanpa menyentuh tali/lonceng
              </text>
            </g>
          </>
        );
      }

      case 'curated-angin-berhembus': {
        const pts = Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 8;
          return {
            x: 200 + Math.cos(angle) * 76,
            y: 112 + Math.sin(angle) * 68,
          };
        });
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <circle cx="200" cy="112" r="96" fill="#1B5E3F" fillOpacity="0.05" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="5 4" />
              <text x="200" y="18" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                JARAK TITIK ≥ 1m · DILARANG MENDORONG
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {pts.map((p, idx) => (
                <g key={idx}>
                  <circle cx={p.x} cy={p.y} r="13" fill="#E6EAE3" stroke="#525E56" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx={p.x} cy={p.y} r="8" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                </g>
              ))}
              {/* Center caller */}
              <circle cx="200" cy="112" r="12" fill="#1B5E3F" />
              <text x="200" y="115" textAnchor="middle" className="fill-white text-[7.5px] font-semibold">Pusat</text>
              <text x="200" y="204" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
                Penanda posisi melingkar (jumlah peserta − 1)
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path d="M 146 66 C 175 95, 225 129, 252 154" fill="none" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 272 108 C 235 80, 175 130, 132 114" fill="none" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <text x="200" y="138" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Tukar tempat lintas lingkaran
              </text>
            </g>
          </>
        );
      }

      case 'curated-trust-fall': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="135" y="148" width="175" height="20" rx="4" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.4" />
              <text x="222" y="161" textAnchor="middle" className="fill-[#B91C1C] text-[8px] font-semibold">
                MATRAS PELINDUNG · JANGAN KAITKAN JARI
              </text>
              {/* Head spotter */}
              <circle cx="136" cy="96" r="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
              <text x="136" y="79" textAnchor="middle" className="fill-[#92400E] text-[8px] font-semibold">
                Spotter Kepala
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Platform 80-100cm */}
              <rect x="52" y="106" width="54" height="58" rx="3" fill="#D6D3D1" stroke="#44403C" strokeWidth="1.6" />
              <text x="79" y="138" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-mono font-semibold">80–100cm</text>

              {/* Faller standing on platform */}
              <circle cx="79" cy="54" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.6" />
              <line x1="79" y1="63" x2="79" y2="104" stroke="#1A211C" strokeWidth="3" />
              <text x="79" y="38" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">
                Tangan Silang (X)
              </text>

              {/* Catcher rows (zipper arms) */}
              {[176, 212, 248, 284].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="112" r="8" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                  <line x1={x} y1="120" x2={x} y2="146" stroke="#1A211C" strokeWidth="2.4" />
                  <line x1={x - 12} y1="126" x2={x + 12} y2="126" stroke="#1B5E3F" strokeWidth="2" />
                </g>
              ))}
              <text x="230" y="186" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
                2 Baris Penangkap Berhadapan (Lengan Selang-seling)
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path
                d="M 86 58 Q 165 56, 214 114"
                fill="none"
                stroke="#D97706"
                strokeWidth="2"
                strokeDasharray="4 3"
                markerEnd="url(#arrow-amber)"
              />
              <text x="215" y="54" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Komando: &quot;Tim siap?&quot; → &quot;Siap!&quot; → &quot;Jatuh!&quot;
              </text>
            </g>
          </>
        );
      }

      case 'curated-helium-stick': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="44" y="24" width="312" height="170" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="38" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                AREA DATAR 4m · UJUNG TONGKAT TUMPUL · TEKUK LUTUT SAAT TURUN
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Top row */}
              {[90, 145, 200, 255, 310].map((x) => (
                <g key={`t-${x}`}>
                  <circle cx={x} cy="66" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                  <line x1={x} y1="75" x2={x} y2="96" stroke="#525E56" strokeWidth="1.5" />
                </g>
              ))}
              {/* Bottom row */}
              {[118, 172, 228, 282].map((x) => (
                <g key={`b-${x}`}>
                  <circle cx={x} cy="136" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                  <line x1={x} y1="127" x2={x} y2="106" stroke="#525E56" strokeWidth="1.5" />
                </g>
              ))}
              {/* Pole on index fingers */}
              <rect x="74" y="98" width="252" height="6" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="1" />
              <text x="200" y="166" textAnchor="middle" className="fill-[#1A211C] text-[8.5px] font-semibold">
                Tongkat ringan 2,5–3m bertumpu di punggung jari telunjuk (tanpa menjepit)
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path d="M 342 100 L 342 66" stroke="#B91C1C" strokeWidth="1.6" markerEnd="url(#arrow-red)" />
              <text x="342" y="58" textAnchor="middle" className="fill-[#B91C1C] text-[7.5px] font-semibold">Refleks naik</text>
              <path d="M 56 100 L 56 140" stroke="#1B5E3F" strokeWidth="1.8" markerEnd="url(#arrow-green)" />
              <text x="56" y="152" textAnchor="middle" className="fill-[#1B5E3F] text-[7.5px] font-semibold">Target turun</text>
            </g>
          </>
        );
      }

      case 'curated-minefield': {
        const mines = [
          [140, 62],
          [190, 82],
          [242, 60],
          [165, 118],
          [222, 114],
          [262, 134],
          [136, 144],
          [202, 146],
        ];
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="94" y="34" width="212" height="136" rx="4" fill="#1B5E3F" fillOpacity="0.06" stroke="#1B5E3F" strokeWidth="1.8" />
              <text x="200" y="24" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                ARENA TALI 6m × 10m · JALAN PELAN (DILARANG LARI)
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Mines (soft cones/bottles) */}
              {mines.map(([x, y], i) => (
                <polygon
                  key={i}
                  points={`${x},${y - 7} ${x - 6},${y + 5} ${x + 6},${y + 5}`}
                  fill="#F97316"
                  stroke="#9A3412"
                  strokeWidth="1"
                />
              ))}
              {/* Blindfolded explorers inside */}
              <circle cx="116" cy="96" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.6" />
              <rect x="110" y="93" width="12" height="4" rx="1" fill="#1A211C" />

              {/* Vocal navigators strictly outside */}
              <circle cx="54" cy="96" r="10" fill="#FFFFFF" stroke="#1B5E3F" strokeWidth="1.8" />
              <text x="54" y="118" textAnchor="middle" className="fill-[#1B5E3F] text-[8px] font-semibold">Navigator</text>
              <text x="54" y="128" textAnchor="middle" className="fill-[#525E56] text-[7.5px]">(Di luar tali)</text>

              <text x="200" y="188" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
                Segitiga oranye = rintangan lunak (cone/botol kosong)
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path
                d="M 126 96 C 154 96, 178 58, 212 88 C 236 108, 260 92, 294 94"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#arrow-amber)"
              />
              {/* Sound waves from navigator */}
              <path d="M 68 88 Q 76 96 68 104" fill="none" stroke="#1B5E3F" strokeWidth="1.5" />
              <path d="M 74 84 Q 84 96 74 108" fill="none" stroke="#1B5E3F" strokeWidth="1.5" />
            </g>
          </>
        );
      }

      case 'curated-menara-sedotan': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="34" y="22" width="332" height="176" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="36" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                AREA TEDUH BEBAS ANGIN · GUNTING TUMPUL · KUMPULKAN SISA PLASTIK
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Truss tower diagram */}
              <line x1="156" y1="162" x2="244" y2="162" stroke="#1A211C" strokeWidth="2.5" />
              <polygon points="164,162 236,162 200,114" fill="none" stroke="#D97706" strokeWidth="2.2" />
              <polygon points="178,114 222,114 200,72" fill="none" stroke="#D97706" strokeWidth="2" />
              <line x1="200" y1="72" x2="200" y2="48" stroke="#D97706" strokeWidth="2" />
              {/* Tape joints */}
              <circle cx="164" cy="162" r="3.5" fill="#1B5E3F" />
              <circle cx="236" cy="162" r="3.5" fill="#1B5E3F" />
              <circle cx="200" cy="114" r="3.5" fill="#1B5E3F" />
              <circle cx="200" cy="72" r="3.5" fill="#1B5E3F" />

              {/* Materials box */}
              <rect x="48" y="66" width="84" height="62" rx="6" fill="#FFFFFF" stroke="#DCE1DA" strokeWidth="1.4" />
              <text x="90" y="84" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">Paket Bahan</text>
              <text x="90" y="99" textAnchor="middle" className="fill-[#525E56] text-[7.5px]">50 sedotan</text>
              <text x="90" y="111" textAnchor="middle" className="fill-[#525E56] text-[7.5px]">1 selotip kertas</text>
              <text x="90" y="123" textAnchor="middle" className="fill-[#525E56] text-[7.5px]">1 gunting</text>
            </g>

            <g opacity={opacityFor('flow')}>
              {/* Height ruler & 10s check */}
              <line x1="264" y1="48" x2="264" y2="162" stroke="#1B5E3F" strokeWidth="1.4" />
              <line x1="259" y1="48" x2="269" y2="48" stroke="#1B5E3F" strokeWidth="1.4" />
              <line x1="259" y1="162" x2="269" y2="162" stroke="#1B5E3F" strokeWidth="1.4" />
              <text x="314" y="96" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-semibold">Uji Berdiri</text>
              <text x="314" y="109" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">10 detik bebas</text>
              <text x="200" y="185" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Fase 1: 5 mnt rencana · Fase 2: 15 mnt rakit fondasi segitiga
              </text>
            </g>
          </>
        );
      }

      case 'curated-tali-gurita': {
        const radAngles = [0, 45, 90, 135, 180, 225, 270, 315];
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="24" y="18" width="352" height="184" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="32" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                LINTASAN RATA 6 × 15m · JANGAN LILIT TALI DI PERGELANGAN
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Start ring with 8 radial ropes */}
              {radAngles.map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const px = 110 + Math.cos(rad) * 48;
                const py = 110 + Math.sin(rad) * 44;
                return (
                  <g key={idx}>
                    <line x1="110" y1="110" x2={px} y2={py} stroke="#8B5E34" strokeWidth="1.4" />
                    <circle cx={px} cy={py} r="6.5" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
                  </g>
                );
              })}
              {/* Center ring + ball */}
              <circle cx="110" cy="110" r="10" fill="#FFFFFF" stroke="#1B5E3F" strokeWidth="2.5" />
              <circle cx="110" cy="110" r="6" fill="#F97316" />

              {/* Target cone */}
              <polygon points="324,96 312,124 336,124" fill="#F97316" stroke="#9A3412" strokeWidth="1.4" />
              <text x="324" y="140" textAnchor="middle" className="fill-[#1A211C] text-[8.5px] font-semibold">Cone Tujuan</text>
              <text x="110" y="176" textAnchor="middle" className="fill-[#424D46] text-[8px]">
                8 Tali 2m · Pegang ujung tali saja
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path
                d="M 164 110 C 205 64, 248 152, 304 110"
                fill="none"
                stroke="#D97706"
                strokeWidth="2"
                strokeDasharray="4 3"
                markerEnd="url(#arrow-amber)"
              />
              <text x="234" y="84" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Jalur slalom 12–15m (tarikan seimbang)
              </text>
            </g>
          </>
        );
      }

      case 'curated-all-aboard': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="28" y="18" width="344" height="184" rx="6" fill="#1B5E3F" fillOpacity="0.05" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="32" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                RUMPUT EMPUK · TINGGI ALAS MAKS 5cm · TANPA NAIK PUNDAK
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Stage 1 -> 2 -> 3 */}
              <rect x="48" y="64" width="84" height="84" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="90" y="164" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">1,5m × 1,5m</text>

              <rect x="166" y="76" width="58" height="60" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="195" y="164" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">Lipatan 1/2</text>

              <rect x="268" y="86" width="46" height="44" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
              <text x="291" y="164" textAnchor="middle" className="fill-[#B45309] text-[8px] font-mono font-semibold">Lipatan 1/4</text>

              {/* Players tightly packed on stage 3 */}
              <circle cx="291" cy="108" r="7" fill="#1B5E3F" />
              <circle cx="279" cy="98" r="6" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
              <circle cx="303" cy="98" r="6" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
              <circle cx="279" cy="118" r="6" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
              <circle cx="303" cy="118" r="6" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
            </g>

            <g opacity={opacityFor('flow')}>
              <path d="M 136 106 L 160 106" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 228 106 L 260 106" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <text x="291" y="72" textAnchor="middle" className="fill-[#B45309] text-[8px] font-semibold">
                Tahan 10 detik
              </text>
              <text x="200" y="186" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
                Seluruh kaki di atas terpal · Saling berpegangan pinggang/bahu
              </text>
            </g>
          </>
        );
      }

      case 'curated-sandi-gerak': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="30" y="18" width="340" height="184" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="32" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                JARAK ANTAR TIM 2m · JARAK LENGAN PENUH DALAM BARISAN
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {[76, 146].map((y, teamIdx) => (
                <g key={teamIdx}>
                  <text x="46" y={y + 3} className="fill-[#525E56] text-[8px] font-semibold">
                    Tim {teamIdx + 1}
                  </text>
                  {[94, 148, 202, 256].map((x, pIdx) => (
                    <g key={pIdx}>
                      <circle cx={x} cy={y} r="10" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                      <text x={x} y={y + 3} textAnchor="middle" className="fill-[#1A211C] text-[7.5px] font-mono">
                        {pIdx === 0 ? 'Blk' : pIdx === 3 ? 'Dpn' : `P${pIdx + 1}`}
                      </text>
                    </g>
                  ))}
                </g>
              ))}
              {/* Facilitator at front */}
              <circle cx="332" cy="112" r="12" fill="#1B5E3F" />
              <text x="332" y="135" textAnchor="middle" className="fill-[#1B5E3F] text-[8px] font-semibold">Fasilitator</text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path d="M 106 76 L 136 76" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 160 76 L 190 76" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 214 76 L 244 76" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 268 78 L 316 104" stroke="#1B5E3F" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
              <text x="200" y="185" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                Tepuk bahu &amp; peragakan sandi gerak tanpa suara menuju fasilitator
              </text>
            </g>
          </>
        );
      }

      case 'curated-evakuasi-tandu': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="24" y="18" width="352" height="184" rx="6" fill="#FEF2F2" fillOpacity="0.6" stroke="#B91C1C" strokeWidth="1.2" strokeDasharray="4 4" />
              <text x="200" y="32" textAnchor="middle" className="fill-[#B91C1C] text-[8.5px] font-mono font-semibold">
                TINGGI ANGKAT MAKS PINGGANG · UJI TANDU DULU · DILARANG BERLARI
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Stretcher diagram on left */}
              <line x1="48" y1="88" x2="152" y2="88" stroke="#78350F" strokeWidth="3.5" />
              <line x1="48" y1="126" x2="152" y2="126" stroke="#78350F" strokeWidth="3.5" />
              <rect x="64" y="90" width="72" height="34" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="100" y="110" textAnchor="middle" className="fill-[#1E40AF] text-[8px] font-semibold">Korban + Gelas</text>

              {/* 4 bearers + 1 head spotter */}
              {[66, 134].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="74" r="7" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
                  <circle cx={x} cy="140" r="7" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.4" />
                </g>
              ))}
              <circle cx="164" cy="107" r="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
              <text x="164" y="156" textAnchor="middle" className="fill-[#92400E] text-[7.5px] font-semibold">Spotter Kepala</text>

              {/* Cones route on right */}
              {[222, 274, 326].map((x, idx) => (
                <polygon
                  key={idx}
                  points={`${x},${idx % 2 === 0 ? 74 : 124} ${x - 7},${idx % 2 === 0 ? 90 : 140} ${x + 7},${idx % 2 === 0 ? 90 : 140}`}
                  fill="#F97316"
                  stroke="#9A3412"
                  strokeWidth="1.2"
                />
              ))}
              <text x="274" y="168" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">
                Rute Cone Zig-Zag 25m
              </text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path
                d="M 176 107 C 210 107, 224 128, 250 112 C 276 96, 294 82, 344 106"
                fill="none"
                stroke="#D97706"
                strokeWidth="2"
                strokeDasharray="4 3"
                markerEnd="url(#arrow-amber)"
              />
              <text x="260" y="64" textAnchor="middle" className="fill-[#B45309] text-[8.5px] font-semibold">
                1 Komando Pemimpin: Angkat → Jalan → Turun
              </text>
            </g>
          </>
        );
      }

      case 'curated-estafet-karung-strategi': {
        return (
          <>
            <g opacity={opacityFor('safety')}>
              <rect x="24" y="18" width="352" height="184" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.1" strokeDasharray="4 4" />
              <text x="200" y="32" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
                JALAN CEPAT BERPASANGAN · PUNGUT SERPIHAN BALON MELETUS
              </text>
            </g>

            <g opacity={opacityFor('setup')}>
              {/* Start line */}
              <line x1="68" y1="54" x2="68" y2="164" stroke="#1A211C" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="68" y="178" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">Start + Balon Cadangan</text>

              {/* Two parallel lanes */}
              {[82, 134].map((y, lane) => (
                <g key={lane}>
                  {/* Pair holding balloon */}
                  <circle cx="112" cy={y} r="8" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                  <circle cx="127" cy={y} r="6" fill="#F97316" stroke="#9A3412" strokeWidth="1" />
                  <circle cx="142" cy={y} r="8" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
                  {/* Turnaround cone */}
                  <polygon points={`324,${y - 10} 316,${y + 6} 332,${y + 6}`} fill="#F97316" stroke="#9A3412" strokeWidth="1.2" />
                </g>
              ))}
              <text x="324" y="162" textAnchor="middle" className="fill-[#424D46] text-[8px] font-mono">Cone 10m</text>
            </g>

            <g opacity={opacityFor('flow')}>
              <path d="M 156 76 L 306 76" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 306 94 L 156 94" stroke="#1B5E3F" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
              <path d="M 156 128 L 306 128" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
              <path d="M 306 146 L 156 146" stroke="#1B5E3F" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
              <text x="234" y="64" textAnchor="middle" className="fill-[#B45309] text-[8px] font-semibold">
                Jepit balon tanpa tangan memutari cone
              </text>
            </g>
          </>
        );
      }

      default: {
        // Dynamic schematic for AI-generated games
        const formation: VisualFormation = game.visualBlueprint?.formation ?? 'arena';
        const elements = game.visualBlueprint?.keyElements ?? [
          'Peserta',
          'Alat Permainan',
          'Zona Aman',
        ];
        return renderDynamicBlueprint(formation, elements, meta.dimensions, opacityFor);
      }
    }
  };

  return (
    <div className="bg-[#F4F7F3] border border-[#DCE2DA] rounded-xl overflow-hidden">
      {/* Header strip */}
      <div className="px-3.5 py-2 border-b border-[#DCE2DA] bg-[#FAFBF9] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-semibold text-[#1B5E3F] whitespace-nowrap">
            Skema Lapangan
          </span>
          <span aria-hidden="true" className="text-[#C5CCC6]">·</span>
          <span className="font-mono text-[11px] text-[#525E56] tabular-nums truncate">
            {meta.dimensions}
          </span>
        </div>

        {interactive && (
          <div className="flex flex-wrap items-center gap-1 p-0.5 bg-[#E9EDE7] rounded-lg">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'setup', label: 'Posisi & Alat' },
                { id: 'flow', label: 'Alur Gerak' },
                { id: 'safety', label: 'Keselamatan' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLayer(tab.id)}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  layer === tab.id
                    ? 'bg-white text-[#1B5E3F] shadow-xs'
                    : 'text-[#525E56] hover:text-[#1A211C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SVG Drafting Canvas */}
      <div className={`relative w-full ${compact ? 'h-40' : 'h-60 sm:h-64'} bg-[#F4F7F3]`}>
        <svg
          viewBox="0 0 400 220"
          className="w-full h-full select-none"
          role="img"
          aria-label={`Skema lapangan permainan ${game.title}`}
        >
          <defs>
            <pattern id={`grid-${game.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#DDE4DB"
                strokeWidth="0.6"
              />
            </pattern>
            <marker
              id="arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
            </marker>
            <marker
              id="arrow-green"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B5E3F" />
            </marker>
            <marker
              id="arrow-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
            </marker>
          </defs>

          <rect width="400" height="220" fill={`url(#grid-${game.id})`} />
          {renderSvgContent()}
        </svg>
      </div>

      {/* Caption & Legend */}
      <div className="px-3.5 py-2.5 border-t border-[#DCE2DA] bg-white space-y-2">
        <p className="text-xs text-[#424D46] leading-relaxed">{meta.caption}</p>
        {!compact && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#525E56] pt-1 border-t border-[#F0F2EE]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-[#1A211C] bg-white inline-block" />
              Peserta
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1B5E3F] inline-block" />
              Fasilitator / Batas Aman
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#D97706] inline-block" />
              Alur Gerak / Aksi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#FEF3C7] border border-[#B45309] inline-block" />
              Spotter / Pengawasan
            </span>
            {showSetup && showFlow && showSafety ? null : null}
          </div>
        )}
      </div>
    </div>
  );
}

function renderDynamicBlueprint(
  formation: VisualFormation,
  elements: string[],
  dimensions: string,
  opacityFor: (group: 'setup' | 'flow' | 'safety') => number
) {
  const e0 = elements[0] || 'Kelompok Peserta';
  const e1 = elements[1] || 'Titik Alat';
  const e2 = elements[2] || 'Zona Aman';

  if (formation === 'circle') {
    const pts = Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI * 2) / 8;
      return { x: 200 + Math.cos(a) * 66, y: 112 + Math.sin(a) * 60 };
    });
    return (
      <>
        <g opacity={opacityFor('safety')}>
          <circle cx="200" cy="112" r="90" fill="#1B5E3F" fillOpacity="0.05" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="200" y="18" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
            {dimensions.toUpperCase()} · {e2}
          </text>
        </g>
        <g opacity={opacityFor('setup')}>
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
          ))}
          <rect x="174" y="96" width="52" height="30" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
          <text x="200" y="114" textAnchor="middle" className="fill-[#92400E] text-[8px] font-semibold">
            {e1.slice(0, 14)}
          </text>
        </g>
        <g opacity={opacityFor('flow')}>
          <path d="M 150 68 C 180 46, 220 46, 250 68" fill="none" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
          <text x="200" y="196" textAnchor="middle" className="fill-[#424D46] text-[8.5px] font-medium">
            Formasi Melingkar · {e0}
          </text>
        </g>
      </>
    );
  }

  if (formation === 'relay') {
    return (
      <>
        <g opacity={opacityFor('safety')}>
          <rect x="28" y="20" width="344" height="180" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="200" y="34" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
            {dimensions.toUpperCase()} · JALUR ESTAFET AMAN
          </text>
        </g>
        <g opacity={opacityFor('setup')}>
          <line x1="80" y1="54" x2="80" y2="164" stroke="#1A211C" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="54" cy="84" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
          <circle cx="54" cy="134" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
          <polygon points="326,74 316,94 336,94" fill="#F97316" stroke="#9A3412" strokeWidth="1.2" />
          <polygon points="326,124 316,144 336,144" fill="#F97316" stroke="#9A3412" strokeWidth="1.2" />
          <text x="326" y="164" textAnchor="middle" className="fill-[#1A211C] text-[8px] font-semibold">
            {e1.slice(0, 18)}
          </text>
        </g>
        <g opacity={opacityFor('flow')}>
          <path d="M 94 78 L 304 78" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
          <path d="M 304 94 L 94 94" stroke="#1B5E3F" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-green)" />
          <path d="M 94 128 L 304 128" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#arrow-amber)" />
          <text x="200" y="186" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
            {e0} → {e2}
          </text>
        </g>
      </>
    );
  }

  if (formation === 'two-rows') {
    return (
      <>
        <g opacity={opacityFor('safety')}>
          <rect x="40" y="22" width="320" height="176" rx="6" fill="#1B5E3F" fillOpacity="0.04" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="200" y="36" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
            {dimensions.toUpperCase()} · {e2}
          </text>
        </g>
        <g opacity={opacityFor('setup')}>
          {[100, 150, 200, 250, 300].map((x) => (
            <g key={x}>
              <circle cx={x} cy="70" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
              <circle cx={x} cy="144" r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
            </g>
          ))}
          <rect x="90" y="102" width="220" height="10" rx="3" fill="#D97706" fillOpacity="0.25" stroke="#D97706" strokeWidth="1.4" />
          <text x="200" y="176" textAnchor="middle" className="fill-[#1A211C] text-[8.5px] font-semibold">
            {e0} · {e1}
          </text>
        </g>
        <g opacity={opacityFor('flow')}>
          <path d="M 120 82 L 120 130" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />
          <path d="M 280 132 L 280 84" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />
        </g>
      </>
    );
  }

  // Default 'arena' / 'station' / 'assembly'
  return (
    <>
      <g opacity={opacityFor('safety')}>
        <rect x="64" y="28" width="272" height="148" rx="6" fill="#1B5E3F" fillOpacity="0.05" stroke="#1B5E3F" strokeWidth="1.5" />
        <text x="200" y="20" textAnchor="middle" className="fill-[#1B5E3F] text-[8.5px] font-mono font-semibold">
          {dimensions.toUpperCase()} · {e2}
        </text>
        <circle cx="356" cy="102" r="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
        <text x="356" y="122" textAnchor="middle" className="fill-[#92400E] text-[7.5px] font-semibold">Fasilitator</text>
      </g>
      <g opacity={opacityFor('setup')}>
        <rect x="166" y="82" width="68" height="40" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.6" />
        <text x="200" y="105" textAnchor="middle" className="fill-[#B45309] text-[8px] font-semibold">
          {e1.slice(0, 14)}
        </text>
        {[
          [104, 64],
          [104, 140],
          [296, 64],
          [296, 140],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" fill="#FFFFFF" stroke="#1A211C" strokeWidth="1.5" />
        ))}
      </g>
      <g opacity={opacityFor('flow')}>
        <path d="M 116 68 L 160 92" stroke="#D97706" strokeWidth="1.7" markerEnd="url(#arrow-amber)" />
        <path d="M 284 136 L 240 112" stroke="#D97706" strokeWidth="1.7" markerEnd="url(#arrow-amber)" />
        <text x="200" y="196" textAnchor="middle" className="fill-[#424D46] text-[8.5px]">
          {elements.join(' · ')}
        </text>
      </g>
    </>
  );
}
