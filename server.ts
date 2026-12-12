import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getCliPort(): number | undefined {
  const idx = process.argv.indexOf('--port');
  if (idx !== -1 && process.argv[idx + 1]) {
    const parsed = Number(process.argv[idx + 1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return undefined;
}

const PORT = Number(process.env.PORT) || getCliPort() || 3000;
const distPath = path.resolve(__dirname, 'dist');
const hasDistBuild = fs.existsSync(path.join(distPath, 'index.html'));
const isRunningViaTsx = process.execArgv.some((arg) => arg.includes('tsx'));
const isDevLifecycle = process.env.npm_lifecycle_event === 'dev';
const isProduction =
  process.env.NODE_ENV === 'production' ||
  process.env.npm_lifecycle_event === 'start' ||
  Boolean(process.env.K_SERVICE) ||
  (!isRunningViaTsx && !isDevLifecycle && hasDistBuild);

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY belum dikonfigurasi pada environment server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const gameResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'Nama permainan outbound yang menarik, ringkas, dan mudah diingat dalam Bahasa Indonesia.',
    },
    summary: {
      type: Type.STRING,
      description: 'Ringkasan 1-2 kalimat mengenai inti aktivitas permainan ini.',
    },
    ageCategory: {
      type: Type.STRING,
      description:
        'Harus salah satu persis dari: "Anak-anak (6–11 th)", "Remaja (12–17 th)", "Dewasa / Korporat (18+ th)", atau "Semua Usia".',
    },
    durationMin: {
      type: Type.INTEGER,
      description: 'Estimasi durasi minimum permainan dalam menit (angka bulat).',
    },
    durationMax: {
      type: Type.INTEGER,
      description: 'Estimasi durasi maksimum permainan dalam menit (angka bulat).',
    },
    participantsMin: {
      type: Type.INTEGER,
      description: 'Jumlah peserta minimum yang ideal (angka bulat).',
    },
    participantsMax: {
      type: Type.INTEGER,
      description: 'Jumlah peserta maksimum yang ideal (angka bulat).',
    },
    difficulty: {
      type: Type.STRING,
      description: 'Harus salah satu persis dari: "Mudah", "Menengah", atau "Menantang".',
    },
    functions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        '1 sampai 3 fungsi utama dari daftar: "Ice Breaking", "Kerjasama Tim", "Komunikasi Efektif", "Kepemimpinan", "Problem Solving", "Trust Building", "Fokus & Ketangkasan".',
    },
    equipmentTier: {
      type: Type.STRING,
      description:
        'Harus salah satu persis dari: "Tanpa Alat", "Alat Sederhana", atau "Alat Khusus Outbound".',
    },
    equipment: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'Daftar alat spesifik beserta perkiraan jumlah. Jika tanpa alat, isi dengan ["Tidak memerlukan alat tambahan"].',
    },
    purpose: {
      type: Type.STRING,
      description: 'Penjelasan mendalam mengenai fungsi permainan dan dinamika kelompok yang dibangun.',
    },
    learningOutcomes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '3 sampai 4 poin pembelajaran atau pertanyaan refleksi kunci untuk sesi debriefing.',
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phase: {
            type: Type.STRING,
            description:
              'Harus salah satu persis dari: "Persiapan", "Briefing & Aturan", "Pelaksanaan", atau "Debriefing".',
          },
          title: {
            type: Type.STRING,
            description: 'Judul singkat tahap langkah ini.',
          },
          instruction: {
            type: Type.STRING,
            description: 'Instruksi operasional yang jelas dan praktis bagi fasilitator lapangan.',
          },
        },
        required: ['phase', 'title', 'instruction'],
      },
      description: 'Minimal 4 langkah berurutan mencakup Persiapan, Briefing & Aturan, Pelaksanaan, dan Debriefing.',
    },
    safetyGuide: {
      type: Type.OBJECT,
      properties: {
        riskLevel: {
          type: Type.STRING,
          description:
            'Harus salah satu persis dari: "Rendah", "Sedang", atau "Tinggi (Pengawasan Ketat)".',
        },
        areaRequirements: {
          type: Type.STRING,
          description: 'Syarat kondisi permukaan tanah, ukuran lapangan, dan jarak aman antar peserta.',
        },
        precautions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '3 sampai 4 tindakan pencegahan wajib sebelum dan selama permainan berlangsung.',
        },
        contraindications: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '2 sampai 3 kondisi peserta atau situasi lapangan yang harus dihindari.',
        },
      },
      required: ['riskLevel', 'areaRequirements', 'precautions', 'contraindications'],
    },
    facilitatorTips: {
      type: Type.STRING,
      description: 'Saran praktis fasilitator untuk menjaga energi, keadilan, atau variasi tingkat kesulitan.',
    },
    visualBlueprint: {
      type: Type.OBJECT,
      properties: {
        formation: {
          type: Type.STRING,
          description:
            'Pola tata letak lapangan, harus salah satu persis dari: "circle", "relay", "arena", "two-rows", "station", atau "assembly".',
        },
        dimensions: {
          type: Type.STRING,
          description: 'Perkiraan ukuran area lapangan yang dibutuhkan, misal "10m × 10m" atau "Lintasan 15m".',
        },
        keyElements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '3 sampai 4 label komponen utama pada skema lapangan (misal posisi peserta, alat, zona aman).',
        },
        flowCaption: {
          type: Type.STRING,
          description: 'Penjelasan 1 kalimat singkat mengenai alur pergerakan atau mekanik utama pada gambar skema.',
        },
      },
      required: ['formation', 'dimensions', 'keyElements', 'flowCaption'],
    },
  },
  required: [
    'title',
    'summary',
    'ageCategory',
    'durationMin',
    'durationMax',
    'participantsMin',
    'participantsMax',
    'difficulty',
    'functions',
    'equipmentTier',
    'equipment',
    'purpose',
    'learningOutcomes',
    'steps',
    'safetyGuide',
    'facilitatorTips',
    'visualBlueprint',
  ],
};

async function generateOutboundGameWithRetry(promptText: string, maxRetries = 2) {
  const ai = createGeminiClient();
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptText,
        config: {
          systemInstruction:
            'Anda adalah master fasilitator experiential learning dan outbound berpengalaman di Indonesia. Buatlah rancangan permainan luar ruangan yang orisinal, aman, aplikatif di lapangan nyata, dengan bahasa Indonesia yang jelas, lugas, dan siap langsung dipraktikkan oleh fasilitator.',
          responseMimeType: 'application/json',
          responseSchema: gameResponseSchema,
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Model mengembalikan respons kosong.');
      }

      const parsed = JSON.parse(rawText);
      return parsed;
    } catch (err: unknown) {
      lastError = err;
      const errStatus = (err as { status?: number })?.status;
      if (errStatus === 400 || errStatus === 401 || errStatus === 403) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
      }
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/games/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const focusFunction = typeof body.focusFunction === 'string' && body.focusFunction.trim()
        ? body.focusFunction.trim()
        : 'Kerjasama Tim';
      const ageCategory = typeof body.ageCategory === 'string' && body.ageCategory.trim()
        ? body.ageCategory.trim()
        : 'Semua Usia';
      const durationTarget = Number(body.durationTarget) > 0 ? Number(body.durationTarget) : 30;
      const difficulty = typeof body.difficulty === 'string' && body.difficulty.trim()
        ? body.difficulty.trim()
        : 'Menengah';
      const availableEquipment = typeof body.availableEquipment === 'string' && body.availableEquipment.trim()
        ? body.availableEquipment.trim()
        : 'Bebas (alat sederhana yang mudah ditemukan)';
      const participantCount = typeof body.participantCount === 'string' && body.participantCount.trim()
        ? body.participantCount.trim()
        : '12–24 orang';
      const extraContext = typeof body.extraContext === 'string' ? body.extraContext.trim() : '';

      const prompt = [
        'Buat 1 ide permainan luar ruangan / outbound baru yang lengkap dan siap pakai untuk fasilitator dengan kriteria berikut:',
        `- Fokus fungsi permainan utama: ${focusFunction}`,
        `- Kategori usia target: ${ageCategory}`,
        `- Target durasi: sekitar ${durationTarget} menit`,
        `- Tingkat kesulitan: ${difficulty}`,
        `- Ketersediaan alat: ${availableEquipment}`,
        `- Perkiraan jumlah peserta: ${participantCount}`,
        extraContext ? `- Konteks lapangan / catatan tambahan: ${extraContext}` : '',
        '',
        'Pastikan permainan memiliki mekanik yang jelas, menantang secara positif, memiliki panduan keselamatan lapangan yang spesifik, serta langkah fasilitasi bertahap mulai dari Persiapan hingga Debriefing.',
      ]
        .filter(Boolean)
        .join('\n');

      const generated = await generateOutboundGameWithRetry(prompt);

      const allowedAge = [
        'Anak-anak (6–11 th)',
        'Remaja (12–17 th)',
        'Dewasa / Korporat (18+ th)',
        'Semua Usia',
      ];
      const allowedDifficulty = ['Mudah', 'Menengah', 'Menantang'];
      const allowedFunctions = [
        'Ice Breaking',
        'Kerjasama Tim',
        'Komunikasi Efektif',
        'Kepemimpinan',
        'Problem Solving',
        'Trust Building',
        'Fokus & Ketangkasan',
      ];
      const allowedTiers = ['Tanpa Alat', 'Alat Sederhana', 'Alat Khusus Outbound'];
      const allowedRisk = ['Rendah', 'Sedang', 'Tinggi (Pengawasan Ketat)'];
      const allowedPhases = ['Persiapan', 'Briefing & Aturan', 'Pelaksanaan', 'Debriefing'];

      const normalizedFunctions = Array.isArray(generated.functions)
        ? generated.functions.filter((fn: string) => allowedFunctions.includes(fn))
        : [];

      const normalizedSteps = Array.isArray(generated.steps)
        ? generated.steps.map((s: { phase?: string; title?: string; instruction?: string }, idx: number) => ({
            phase: allowedPhases.includes(s.phase ?? '')
              ? s.phase
              : allowedPhases[Math.min(idx, allowedPhases.length - 1)],
            title: s.title || `Langkah ${idx + 1}`,
            instruction: s.instruction || '',
          }))
        : [];

      const game = {
        id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: String(generated.title || 'Permainan Outbound Baru'),
        summary: String(generated.summary || ''),
        ageCategory: allowedAge.includes(generated.ageCategory) ? generated.ageCategory : ageCategory,
        durationMinutes: {
          min: Math.max(5, Number(generated.durationMin) || Math.max(10, durationTarget - 5)),
          max: Math.max(10, Number(generated.durationMax) || durationTarget + 5),
        },
        participants: {
          min: Math.max(4, Number(generated.participantsMin) || 8),
          max: Math.max(8, Number(generated.participantsMax) || 24),
        },
        difficulty: allowedDifficulty.includes(generated.difficulty) ? generated.difficulty : difficulty,
        functions: normalizedFunctions.length > 0 ? normalizedFunctions : [focusFunction],
        equipmentTier: allowedTiers.includes(generated.equipmentTier)
          ? generated.equipmentTier
          : availableEquipment.toLowerCase().includes('tanpa')
          ? 'Tanpa Alat'
          : 'Alat Sederhana',
        equipment: Array.isArray(generated.equipment) && generated.equipment.length > 0
          ? generated.equipment.map(String)
          : ['Tidak memerlukan alat tambahan'],
        purpose: String(generated.purpose || ''),
        learningOutcomes: Array.isArray(generated.learningOutcomes)
          ? generated.learningOutcomes.map(String)
          : [],
        steps: normalizedSteps,
        safetyGuide: {
          riskLevel: allowedRisk.includes(generated.safetyGuide?.riskLevel)
            ? generated.safetyGuide.riskLevel
            : 'Rendah',
          areaRequirements: String(
            generated.safetyGuide?.areaRequirements || 'Area lapangan datar, bebas batu tajam dan genangan licin.'
          ),
          precautions: Array.isArray(generated.safetyGuide?.precautions)
            ? generated.safetyGuide.precautions.map(String)
            : [],
          contraindications: Array.isArray(generated.safetyGuide?.contraindications)
            ? generated.safetyGuide.contraindications.map(String)
            : [],
        },
        facilitatorTips: String(generated.facilitatorTips || ''),
        visualBlueprint: {
          formation: ['circle', 'relay', 'arena', 'two-rows', 'station', 'assembly'].includes(
            generated.visualBlueprint?.formation
          )
            ? generated.visualBlueprint.formation
            : 'arena',
          dimensions: String(generated.visualBlueprint?.dimensions || '8m × 8m'),
          keyElements: Array.isArray(generated.visualBlueprint?.keyElements)
            ? generated.visualBlueprint.keyElements.slice(0, 4).map(String)
            : ['Posisi Peserta', 'Area Alat', 'Pengawas / Fasilitator'],
          flowCaption: String(
            generated.visualBlueprint?.flowCaption ||
              'Alur koordinasi peserta dan penempatan alat di area terbuka.'
          ),
        },
        source: 'ai',
        createdAt: new Date().toISOString(),
      };

      res.json({ game });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      let userMessage = 'Gagal membuat ide permainan baru. Silakan coba beberapa saat lagi.';

      if (status === 400 || status === 401 || status === 403) {
        userMessage =
          'Kunci API Gemini belum valid atau tidak memiliki izin. Silakan periksa konfigurasi di panel Settings > Secrets.';
      } else if (status === 429) {
        userMessage =
          'Batas kuota permintaan AI sedang penuh. Tunggu beberapa saat sebelum mencoba lagi.';
      } else if (errObj?.message) {
        userMessage = errObj.message;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: userMessage,
      });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output tidak ditemukan.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PanduLuar server berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
