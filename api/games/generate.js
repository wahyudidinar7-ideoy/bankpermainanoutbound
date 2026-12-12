import { GoogleGenAI, Type } from '@google/genai';

function createGeminiClient() {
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
    title: { type: Type.STRING },
    summary: { type: Type.STRING },
    ageCategory: { type: Type.STRING },
    durationMin: { type: Type.INTEGER },
    durationMax: { type: Type.INTEGER },
    participantsMin: { type: Type.INTEGER },
    participantsMax: { type: Type.INTEGER },
    difficulty: { type: Type.STRING },
    functions: { type: Type.ARRAY, items: { type: Type.STRING } },
    equipmentTier: { type: Type.STRING },
    equipment: { type: Type.ARRAY, items: { type: Type.STRING } },
    purpose: { type: Type.STRING },
    learningOutcomes: { type: Type.ARRAY, items: { type: Type.STRING } },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phase: { type: Type.STRING },
          title: { type: Type.STRING },
          instruction: { type: Type.STRING },
        },
        required: ['phase', 'title', 'instruction'],
      },
    },
    safetyGuide: {
      type: Type.OBJECT,
      properties: {
        riskLevel: { type: Type.STRING },
        areaRequirements: { type: Type.STRING },
        precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
        contraindications: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['riskLevel', 'areaRequirements', 'precautions', 'contraindications'],
    },
    facilitatorTips: { type: Type.STRING },
    visualBlueprint: {
      type: Type.OBJECT,
      properties: {
        formation: { type: Type.STRING },
        dimensions: { type: Type.STRING },
        keyElements: { type: Type.ARRAY, items: { type: Type.STRING } },
        flowCaption: { type: Type.STRING },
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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Metode tidak diizinkan.' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {};
    const focusFunction =
      typeof body.focusFunction === 'string' && body.focusFunction.trim()
        ? body.focusFunction.trim()
        : 'Kerjasama Tim';
    const ageCategory =
      typeof body.ageCategory === 'string' && body.ageCategory.trim()
        ? body.ageCategory.trim()
        : 'Semua Usia';
    const durationTarget = Number(body.durationTarget) > 0 ? Number(body.durationTarget) : 30;
    const difficulty =
      typeof body.difficulty === 'string' && body.difficulty.trim()
        ? body.difficulty.trim()
        : 'Menengah';
    const availableEquipment =
      typeof body.availableEquipment === 'string' && body.availableEquipment.trim()
        ? body.availableEquipment.trim()
        : 'Bebas (alat sederhana yang mudah ditemukan)';
    const participantCount =
      typeof body.participantCount === 'string' && body.participantCount.trim()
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

    const ai = createGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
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
    const generated = JSON.parse(rawText);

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
      ? generated.functions.filter((fn) => allowedFunctions.includes(fn))
      : [];

    const normalizedSteps = Array.isArray(generated.steps)
      ? generated.steps.map((s, idx) => ({
          phase: allowedPhases.includes(s?.phase ?? '')
            ? s.phase
            : allowedPhases[Math.min(idx, allowedPhases.length - 1)],
          title: s?.title || `Langkah ${idx + 1}`,
          instruction: s?.instruction || '',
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
      difficulty: allowedDifficulty.includes(generated.difficulty)
        ? generated.difficulty
        : difficulty,
      functions: normalizedFunctions.length > 0 ? normalizedFunctions : [focusFunction],
      equipmentTier: allowedTiers.includes(generated.equipmentTier)
        ? generated.equipmentTier
        : availableEquipment.toLowerCase().includes('tanpa')
        ? 'Tanpa Alat'
        : 'Alat Sederhana',
      equipment:
        Array.isArray(generated.equipment) && generated.equipment.length > 0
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
          generated.safetyGuide?.areaRequirements ||
            'Area lapangan datar, bebas batu tajam dan genangan licin.'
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

    res.status(200).json({ game });
  } catch (error) {
    const status = typeof error?.status === 'number' ? error.status : 500;
    let userMessage = 'Gagal membuat ide permainan baru. Silakan coba beberapa saat lagi.';

    if (status === 400 || status === 401 || status === 403) {
      userMessage =
        'Kunci API Gemini belum valid atau tidak memiliki izin. Silakan periksa konfigurasi di panel Settings > Secrets.';
    } else if (status === 429) {
      userMessage =
        'Batas kuota permintaan AI sedang penuh. Tunggu beberapa saat sebelum mencoba lagi.';
    } else if (error?.message) {
      userMessage = error.message;
    }

    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: userMessage,
    });
  }
}
