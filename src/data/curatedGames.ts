import type { OutboundGame } from '../types/game';

export const CURATED_GAMES: OutboundGame[] = [
  {
    id: 'curated-human-knot',
    title: 'Simpul Manusia (Human Knot)',
    summary:
      'Peserta membentuk lingkaran, saling menggenggam tangan secara acak, lalu mengurai belitan menjadi lingkaran utuh tanpa melepaskan pegangan.',
    ageCategory: 'Semua Usia',
    durationMinutes: { min: 15, max: 20 },
    participants: { min: 8, max: 16 },
    difficulty: 'Mudah',
    functions: ['Ice Breaking', 'Problem Solving', 'Komunikasi Efektif'],
    equipmentTier: 'Tanpa Alat',
    equipment: ['Tidak memerlukan alat tambahan'],
    purpose:
      'Mencairkan kekakuan antarpeserta di awal kegiatan sekaligus melatih kesabaran, koordinasi gerak, dan kepemimpinan kolektif tanpa satu komando tunggal.',
    learningOutcomes: [
      'Mengenali pentingnya mendengar instruksi rekan sebelum bergerak agar tidak memperparah kerumitan.',
      'Menunjukkan bagaimana solusi masalah kompleks memerlukan langkah kecil bertahap.',
      'Melihat siapa yang secara alami mengambil peran pengarah dan siapa yang menjaga ritme kelompok.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Bagi Kelompok Ideal',
        instruction:
          'Bagi peserta besar menjadi sub-kelompok berisi 8–12 orang agar belitan dapat terurai dalam waktu wajar dan aman bagi pergelangan tangan.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Bentuk Simpul Acak',
        instruction:
          'Minta setiap sub-kelompok berdiri berhadapan rapat membentuk lingkaran. Tangan kanan menjangkau tangan orang lain (bukan di sebelah persis), lalu tangan kiri memegang tangan peserta berbeda lagi.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Urai Lingkaran Tanpa Lepas',
        instruction:
          'Beri aba-aba mulai. Peserta boleh melangkah, menunduk, atau memutar badan untuk mengurai belitan menjadi lingkaran sempurna tanpa melepas genggaman. Fasilitator memantau jika ada pegangan yang terlalu terpelintir dan mengizinkan putar pergelangan di tempat.',
      },
      {
        phase: 'Debriefing',
        title: 'Refleksi Dinamika Komunikasi',
        instruction:
          'Tanyakan: Apa yang terjadi saat semua orang memberi perintah bersamaan? Kapan kelompok mulai menemukan ritme yang efektif?',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput atau area terbuka datar berdiameter minimal 5 meter per kelompok, bebas kerikil tajam.',
      precautions: [
        'Pastikan peserta melepas jam tangan berujung tajam, cincin besar, atau gelang keras sebelum menggenggam tangan.',
        'Ingatkan peserta untuk tidak menarik lengan rekan secara tiba-tiba.',
        'Izinkan peserta memutar genggaman pergelangan tangan di tempat agar sendi tidak terpelintir.',
      ],
      contraindications: [
        'Hindari jika ada peserta dengan cedera bahu, siku, atau pergelangan tangan baru.',
        'Jangan paksakan lebih dari 16 orang dalam satu lingkaran karena tekanan tarikan meningkat drastis.',
      ],
    },
    facilitatorTips:
      'Jika setelah 10 menit kelompok menemui jalan buntu (dua lingkaran terpisah), berikan 1 kali kartu "putus-sambung" sebagai bantuan strategis agar moral tim tetap terjaga.',
    source: 'kurasi',
    createdAt: '2026-01-10T08:00:00.000Z',
  },
  {
    id: 'curated-blind-polygon',
    title: 'Poligon Buta (Blind Polygon)',
    summary:
      'Seluruh anggota tim menutup mata sambil memegang tali melingkar, lalu harus membentuk bangun datar tertentu hanya melalui komunikasi verbal.',
    ageCategory: 'Dewasa / Korporat (18+ th)',
    durationMinutes: { min: 25, max: 35 },
    participants: { min: 10, max: 20 },
    difficulty: 'Menengah',
    functions: ['Komunikasi Efektif', 'Kepemimpinan', 'Kerjasama Tim'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '1 utas tali tambang atau webbing panjang 15–20 meter (ujungnya disambung melingkar)',
      'Penutup mata (slayer/kain) sejumlah peserta',
      'Stopwatch atau peluit',
    ],
    purpose:
      'Menguji kejelasan komunikasi saat seluruh anggota tim kehilangan umpan balik visual, memaksa tim menyepakati bahasa ruang dan titik referensi bersama.',
    learningOutcomes: [
      'Menyadari bahwa instruksi "geser sedikit" bermakna berbeda bagi tiap individu tanpa standar ukuran yang disepakati.',
      'Pentingnya peran koordinator tunggal atau sistem verifikasi posisi antar sudut.',
      'Melatih kepercayaan terhadap rekan tim ketika berada dalam keterbatasan informasi.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Siapkan Lingkaran Tali',
        instruction:
          'Letakkan tali melingkar di atas lapangan datar. Pastikan simpul sambungan tali kuat dan tidak memiliki serat kasar yang melukai telapak tangan.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Pasang Penutup Mata & Beri Target',
        instruction:
          'Minta peserta memegang tali dengan kedua tangan dan memakai penutup mata. Beri waktu 2 menit diskusi (mata masih tertutup) sebelum memulai tantangan membentuk segitiga sama sisi atau persegi sempurna.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Eksekusi Pembentukan Bangun',
        instruction:
          'Peserta dilarang melepaskan tali lebih dari satu tangan pada saat bersamaan. Saat tim yakin bentuk sudah selesai, mereka serentak meletakkan tali di tanah dan baru boleh membuka penutup mata.',
      },
      {
        phase: 'Debriefing',
        title: 'Evaluasi Presisi & Peran',
        instruction:
          'Ajak tim meninjau hasil bentuk tali di tanah. Bahas mengapa bagian tertentu melenceng dan bagaimana strategi komunikasi yang lebih akurat bisa diterapkan.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput rata minimal 10 × 10 meter, benar-benar bebas akar pohon menonjol, batu, atau lubang.',
      precautions: [
        'Fasilitator dan asisten wajib berdiri di perimeter luar untuk mengawasi peserta agar tidak bertabrakan atau melangkah keluar batas.',
        'Wajibkan peserta berjalan pelan dengan langkah kecil sambil menggeser telapak kaki.',
        'Gunakan tali berbahan lembut (katun/webbing) bukan tali plastik kasar untuk mencegah lecet.',
      ],
      contraindications: [
        'Jangan dilakukan di area berundak, dekat selokan, atau permukaan aspal kasar.',
        'Peserta yang mengalami klaustrofobia atau pusing saat menutup mata dapat diberi peran sebagai pengamat sunyi.',
      ],
    },
    facilitatorTips:
      'Untuk level lanjutan korporat, pilih 1 pemimpin yang tidak boleh bersuara dan hanya boleh mengetuk bahu anggota, sementara anggota lain boleh berbicara.',
    source: 'kurasi',
    createdAt: '2026-01-12T08:00:00.000Z',
  },
  {
    id: 'curated-pipa-bocor',
    title: 'Penyelamatan Bola di Pipa Bocor',
    summary:
      'Tim bekerja sama mengisi pipa berlubang dengan air menggunakan wadah terbatas agar bola pingpong di dasar pipa mengapung keluar.',
    ageCategory: 'Semua Usia',
    durationMinutes: { min: 25, max: 40 },
    participants: { min: 8, max: 15 },
    difficulty: 'Menengah',
    functions: ['Kerjasama Tim', 'Problem Solving', 'Fokus & Ketangkasan'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '1 batang pipa PVC berdiameter 4 inci, tinggi 1 meter (tutup bawah, beri 12–16 lubang kecil di sisi pipa)',
      '1 buah bola pingpong',
      '2 buah ember air penuh di jarak 10 meter',
      '2 gelas plastik kecil untuk mengambil air',
    ],
    purpose:
      'Membangun kesadaran akan pembagian peran antara tim penyuplai sumber daya (pengambil air) dan tim penjaga sistem (penutup kebocoran) agar tujuan tercapai efisien.',
    learningOutcomes: [
      'Memahami bahwa menutup kebocoran sama pentingnya dengan menambah pasokan tenaga atau sumber daya.',
      'Melatih koordinasi tangan, adaptasi cepat saat anggota berganti posisi, dan manajemen ritme kerja.',
      'Menghargai peran pendukung yang sering tidak terlihat di garis depan.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Pasang Pipa & Sumber Air',
        instruction:
          'Berdirikan pipa di titik tengah area (bisa ditahan 1 orang atau ditanam sedikit pada dudukan stabil). Masukkan bola pingpong ke dasar pipa. Tempatkan ember air berjarak 8–10 meter.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Jelaskan Batasan Alat',
        instruction:
          'Peserta dilarang memiringkan, membalikkan, atau menyumbat lubang pipa dengan plastik/kain/benda asing; lubang hanya boleh ditutup menggunakan bagian tubuh (jari/telapak tangan).',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Tutup Lubang & Tuang Air',
        instruction:
          'Sebagian peserta menjaga dan menutup lubang pipa, sebagian lainnya berlari estafet mengambil air dengan gelas kecil dan menuangkannya ke mulut pipa hingga bola pingpong keluar di bibir atas pipa.',
      },
      {
        phase: 'Debriefing',
        title: 'Analogi Kebocoran Organisasi',
        instruction:
          'Diskusikan: Bagaimana perasaan teman yang terus mengambil air sementara lubang bawah belum tertutup? Apa analogi "pipa bocor" dalam pekerjaan atau kelas sehari-hari?',
      },
    ],
    safetyGuide: {
      riskLevel: 'Sedang',
      areaRequirements: 'Lapangan rumput yang memiliki resapan air baik; hindari lantai keramik atau paving licin saat basah.',
      precautions: [
        'Amplas semua tepi lubang bor pada pipa PVC agar tidak ada serabut plastik tajam yang melukai jari peserta.',
        'Atur jalur lari pengambil air agar tidak bersilangan langsung dengan jalur pulang untuk mencegah tabrakan.',
        'Pastikan air yang digunakan bersih dan siapkan handuk/area ganti bila cuaca dingin.',
      ],
      contraindications: [
        'Hindari permainan air pada sore hari berangin kencang atau saat peserta mengenakan pakaian formal tanpa baju ganti.',
      ],
    },
    facilitatorTips:
      'Tambahkan aturan "tidak boleh bersuara di 3 menit pertama" agar tim fokus mengamati dulu pola kebocoran pipa sebelum menyusun formasi.',
    source: 'kurasi',
    createdAt: '2026-01-14T08:00:00.000Z',
  },
  {
    id: 'curated-spider-web',
    title: 'Jaring Laba-laba (Spider Web)',
    summary:
      'Tim harus memindahkan seluruh anggota melewati lubang-lubang jaring tali vertikal tanpa menyentuh tali sedikit pun dan setiap lubang hanya boleh dipakai sekali.',
    ageCategory: 'Remaja (12–17 th)',
    durationMinutes: { min: 40, max: 60 },
    participants: { min: 10, max: 16 },
    difficulty: 'Menantang',
    functions: ['Problem Solving', 'Kerjasama Tim', 'Trust Building'],
    equipmentTier: 'Alat Khusus Outbound',
    equipment: [
      '2 tiang penyangga kokoh atau 2 batang pohon berjarak 3–4 meter',
      'Tali prusik/tambang elastis yang dirangkai menjadi jaring berlubang beragam ukuran',
      '2 buah lonceng kecil pengait pada tali jaring',
      'Matras busa pengaman di kedua sisi jaring',
    ],
    purpose:
      'Mengajarkan perencanaan strategis berbasis kekuatan masing-masing anggota, teknik pengangkatan aman, serta kedisiplinan dalam menaati aturan batas.',
    learningOutcomes: [
      'Menempatkan orang yang tepat pada lubang dan urutan yang tepat (orang pertama dan terakhir adalah posisi krusial).',
      'Pentingnya kepercayaan total terhadap rekan yang menopang fisik saat melintasi lubang tinggi.',
      'Ketelitian bersama: satu sentuhan kecil mengulang komitmen seluruh tim.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Pasang Jaring & Matras',
        instruction:
          'Ikat jaring tali di antara dua tiang dengan variasi lubang bawah, tengah, dan atas. Pastikan jumlah lubang sedikit lebih banyak daripada jumlah peserta. Gelar matras di bawah jaring.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Demonstrasi Teknik Mengangkat Aman',
        instruction:
          'Ajarkan teknik kunci pergelangan (wrist-lock) atau gendong datar dengan minimal 4 penopang (spotter) di sisi berangkat dan 4 penopang di sisi tujuan. Jelaskan aturan: tiap lubang hanya bisa dipakai 1 kali, dan jika tali/lonceng tersentuh, peserta yang melintas harus mengulang.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Lintas Jaring Bertahap',
        instruction:
          'Beri tim waktu perencanaan 5 menit sebelum eksekusi. Fasilitator berdiri tepat di samping jaring untuk memverifikasi sentuhan tali dan mengawasi postur punggung pengangkat.',
      },
      {
        phase: 'Debriefing',
        title: 'Refleksi Strategi & Kepercayaan',
        instruction:
          'Bahas bagaimana tim memetakan postur tiap anggota ke ukuran lubang dan bagaimana mereka menangani rasa frustrasi jika terjadi pengulangan.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Tinggi (Pengawasan Ketat)',
      areaRequirements: 'Area datar berlapis rumput tebal dengan matras pelindung di kedua sisi bawah jaring, bebas benda keras.',
      precautions: [
        'Wajib ada minimal 2 spotter dewasa/fasilitator yang mengawasi langsung setiap proses pengangkatan melewati lubang di atas ketinggian pinggang.',
        'Dilarang keras melakukan teknik melempar atau melompat menerobos lubang (diving).',
        'Peserta dengan berat badan berlebih atau cedera tulang belakang wajib melewati lubang paling bawah dengan bantuan berjalan miring.',
        'Pastikan tali jaring tidak terlalu tegang di area leher.',
      ],
      contraindications: [
        'Tidak diperbolehkan untuk peserta yang memiliki riwayat cedera tulang belakang, hernia, atau kehamilan.',
        'Jangan dilakukan jika jumlah penopang kurang dari 6 orang yang cukup kuat menopang rekan.',
      ],
    },
    facilitatorTips:
      'Jika waktu hampir habis dan tim sudah melewati 70% tantangan, kunci lubang bawah agar mereka merasakan kepuasan menuntaskan peserta terakhir melalui kerja sama maksimal.',
    source: 'kurasi',
    createdAt: '2026-01-16T08:00:00.000Z',
  },
  {
    id: 'curated-angin-berhembus',
    title: 'Angin Berhembus (The Wind Blows)',
    summary:
      'Permainan pemanasan dinamis di mana peserta bertukar tempat dalam lingkaran saat fasilitator menyebut kesamaan karakteristik tertentu.',
    ageCategory: 'Anak-anak (6–11 th)',
    durationMinutes: { min: 10, max: 15 },
    participants: { min: 12, max: 35 },
    difficulty: 'Mudah',
    functions: ['Ice Breaking', 'Fokus & Ketangkasan'],
    equipmentTier: 'Tanpa Alat',
    equipment: ['Penanda posisi berdiri (bisa menggunakan alas duduk, daun kering, atau gambar kapur)'],
    purpose:
      'Mengangkat energi peserta dengan cepat, memecah kelompok klik yang kaku, serta membantu anak-anak mengenali kesamaan dengan teman baru secara menyenangkan.',
    learningOutcomes: [
      'Menemukan hal-hal unik dan kesamaan antarpeserta tanpa canggung.',
      'Melatih kecepatan mendengar instruksi dan reaksi gerak yang tertib.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Susun Penanda Lingkaran',
        instruction:
          'Tandai titik berdiri melingkar sejumlah total peserta dikurangi satu orang (satu orang berdiri di tengah sebagai pemandu angin).',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Contohkan Kalimat Pemantik',
        instruction:
          'Pemain di tengah berseru: "Angin berhembus ke arah semua orang yang..." lalu sebut ciri yang relevan dan positif (misalnya: "...memakai sepatu bertali", "...suka makan bakso", "...punya adik").',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Tukar Posisi Tertib',
        instruction:
          'Semua peserta yang memenuhi ciri tersebut harus berpindah mencari titik kosong baru (tidak boleh bergeser ke titik persis di kanan/kirinya). Peserta yang tidak kebagian titik berdiri di tengah untuk giliran berikutnya.',
      },
      {
        phase: 'Debriefing',
        title: 'Penutup Singkat',
        instruction:
          'Ajak 2–3 anak menyebutkan fakta menarik tentang teman yang baru mereka ketahui dari permainan tadi.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput rata atau aula terbuka tanpa meja/kursi bersudut tajam di sekitar lingkaran.',
      precautions: [
        'Beri jarak minimal 1 meter antar titik berdiri agar anak tidak saling bertabrakan di tengah lingkaran.',
        'Larang aksi mendorong atau menjegal saat berebut titik kosong.',
        'Fasilitator menyaring agar ciri yang disebutkan bersifat inklusif dan tidak menyinggung fisik.',
      ],
      contraindications: [
        'Hindari alas penanda berbahan plastik licin di atas lantai semen karena mudah tergelincir saat diinjak sambil berlari.',
      ],
    },
    facilitatorTips:
      'Sesekali serukan "Badai Puting Beliung!" agar seluruh lingkaran harus bertukar tempat secara serentak untuk menaikkan keceriaan sebelum masuk ke sesi inti.',
    source: 'kurasi',
    createdAt: '2026-01-18T08:00:00.000Z',
  },
  {
    id: 'curated-trust-fall',
    title: 'Jatuh Percaya (Trust Fall)',
    summary:
      'Satu peserta berdiri di tempat sedikit lebih tinggi dan menjatuhkan badan lurus ke belakang untuk ditangkap oleh barisan penopang timnya.',
    ageCategory: 'Dewasa / Korporat (18+ th)',
    durationMinutes: { min: 20, max: 30 },
    participants: { min: 10, max: 16 },
    difficulty: 'Menantang',
    functions: ['Trust Building', 'Komunikasi Efektif'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      'Pijakan datar stabil setinggi maksimal 80–100 cm (bangku kayu kokoh atau undakan lapangan)',
      'Matras busa pelindung (opsional namun sangat dianjurkan)',
    ],
    purpose:
      'Membangun keberanian bersandar pada sistem dukungan tim sekaligus menanamkan tanggung jawab penuh bagi tim yang dipercaya menjaga keselamatan rekan.',
    learningOutcomes: [
      'Memahami bahwa rasa percaya (trust) harus dibuktikan lewat kesiapan nyata dan komunikasi yang jelas sebelum bertindak.',
      'Merasa bertanggung jawab atas keselamatan dan kesuksesan rekan setim.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Latih Formasi Penangkap',
        instruction:
          'Bentuk 2 barisan saling berhadapan rapat (zipper position), kaki kuda-kuda kuat, lengan ditekuk ke depan setinggi dada dengan telapak terbuka ke atas dan posisi tangan berselang-seling (jangan mengaitkan jari!).',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Tetapkan Komando Baku',
        instruction:
          'Latih dialog wajib sebelum jatuh: Penjatuh berkata "Tim siap?" → Penangkap serentak menjawab "Siap!" → Penjatuh berkata "Jatuh!" → Penangkap menjawab "Tangkap!". Penjatuh wajib menyilangkan tangan di dada dan menjaga tubuh lurus kaku tanpa menekuk lutut.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Eksekusi Bergilir dengan Spotter Utama',
        instruction:
          'Fasilitator berdiri tepat di belakang titik jatuh sebagai pengawas utama kepala dan leher. Lakukan percobaan pertama dari permukaan tanah datar sebelum naik ke pijakan rendah jika peserta nyaman.',
      },
      {
        phase: 'Debriefing',
        title: 'Refleksi Peran Penjatuh & Penangkap',
        instruction:
          'Tanyakan perasaan saat berada di dua sisi berbeda: lebih menakutkan menjadi orang yang jatuh atau yang bertanggung jawab menangkap?',
      },
    ],
    safetyGuide: {
      riskLevel: 'Tinggi (Pengawasan Ketat)',
      areaRequirements: 'Permukaan tanah rata, tidak licin, dan pijakan berdiri wajib kokoh tidak goyang.',
      precautions: [
        'Dilarang keras mengaitkan jari antar penangkap karena jari bisa patah saat menahan beban jatuh.',
        'Penjatuh wajib melepas kacamata, jam tangan, dan benda keras di saku belakang; sikut menempel rapat di dada agar tidak menyikut wajah penangkap.',
        'Gunakan aturan Challenge by Choice: peserta yang takut ketinggian tetap boleh berpartisipasi dari permukaan tanah sejajar tanpa paksaan.',
      ],
      contraindications: [
        'Wajib dikecualikan bagi peserta dengan riwayat cedera leher, punggung bawah, pasca operasi, atau vertigo berat.',
        'Jangan dilakukan tanpa kehadiran fasilitator terlatih yang memverifikasi formasi tangan penangkap.',
      ],
    },
    facilitatorTips:
      'Selalu uji kekuatan kuda-kuda barisan penangkap dengan menjatuhkan tas berat atau fasilitator memberi tekanan kejut ringan sebelum peserta pertama naik.',
    source: 'kurasi',
    createdAt: '2026-01-20T08:00:00.000Z',
  },
  {
    id: 'curated-helium-stick',
    title: 'Tongkat Melayang (Helium Stick)',
    summary:
      'Seluruh tim menyeimbangkan tongkat panjang ringan di atas punggung jari telunjuk mereka dan berusaha menurunkannya bersama ke tanah, namun tongkat justru cenderung naik.',
    ageCategory: 'Dewasa / Korporat (18+ th)',
    durationMinutes: { min: 15, max: 25 },
    participants: { min: 8, max: 14 },
    difficulty: 'Menengah',
    functions: ['Komunikasi Efektif', 'Fokus & Ketangkasan', 'Kerjasama Tim'],
    equipmentTier: 'Alat Sederhana',
    equipment: ['1 batang tongkat bambu ringan, pipa PVC kecil (1/2 inci), atau batang tenda sepanjang 2,5–3 meter'],
    purpose:
      'Mendemonstrasikan fenomena keselarasan tim: bagaimana niat baik individu yang ingin menjaga kontak justru membuat tujuan bersama bergerak ke arah berlawanan jika ritme tidak disinkronkan.',
    learningOutcomes: [
      'Menemukan akar masalah ketika tim merasa "sudah bekerja keras" tetapi hasil justru menjauh dari target.',
      'Pentingnya satu tempo hitungan bersama dan kesadaran atas tekanan kecil diri sendiri.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Baris Dua Sisi Berhadapan',
        instruction:
          'Minta peserta berdiri berjajar dalam dua baris saling berhadapan rapat, lalu julurkan kedua jari telunjuk masing-masing setinggi dada membentuk rel sejajar.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Aturan Kontak Mutlak',
        instruction:
          'Letakkan tongkat ringan di atas seluruh jari telunjuk. Aturannya: jari tidak boleh menjepit/mengait tongkat (harus bertumpu di atas jari), dan setiap jari harus terus menyentuh tongkat selama diturunkan ke tanah.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Turunkan Bersama',
        instruction:
          'Saat fasilitator melepas pegangan, peserta secara refleks menekan ke atas agar tongkat tidak lepas dari jari sehingga tongkat tampak "melayang naik". Biarkan mereka berdiskusi menenangkan tempo hingga berhasil menurunkannya pelan-pelan.',
      },
      {
        phase: 'Debriefing',
        title: 'Bahas Efek Helium',
        instruction:
          'Tanyakan mengapa tongkat naik padahal semua orang ingin menurunkannya, serta bagaimana tim akhirnya berhasil menurunkan ego/tekanan masing-masing.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Area terbuka datar sepanjang 4 meter, cukup lapang untuk posisi berlutut saat tongkat mendekati tanah.',
      precautions: [
        'Pastikan ujung tongkat atau bambu halus dan tidak tajam agar tidak mengenai mata peserta di ujung barisan.',
        'Ingatkan peserta menekuk lutut perlahan saat turun, bukan membungkuk paksa.',
      ],
      contraindications: [
        'Jika jumlah peserta melebihi 16 orang, bagi menjadi 2 kelompok terpisah agar panjang tongkat tetap proporsional.',
      ],
    },
    facilitatorTips:
      'Jangan beri tahu penyebab tongkat naik di awal; biarkan keterkejutan awal memicu tawa dan diskusi kritis mereka.',
    source: 'kurasi',
    createdAt: '2026-01-22T08:00:00.000Z',
  },
  {
    id: 'curated-minefield',
    title: 'Ladang Ranjau (Minefield)',
    summary:
      'Peserta yang ditutup matanya melintasi area penuh rintangan hanya berbekal arahan suara dari pasangannya di tepi lapangan.',
    ageCategory: 'Semua Usia',
    durationMinutes: { min: 25, max: 35 },
    participants: { min: 8, max: 24 },
    difficulty: 'Menengah',
    functions: ['Komunikasi Efektif', 'Trust Building', 'Fokus & Ketangkasan'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '20–30 buah rintangan lunak (cone plastik, botol air mineral kosong, bola plastik, tali pembatas)',
      'Tali panjang untuk menandai batas kotak lapangan 6 × 10 meter',
      'Penutup mata sejumlah separuh peserta',
    ],
    purpose:
      'Melatih kemampuan menyaring suara relevan di tengah kebisingan (noise) lingkungan dan membiasakan pemberi instruksi menggunakan bahasa yang spesifik dan terukur.',
    learningOutcomes: [
      'Membedakan komunikasi yang jelas ("2 langkah kecil serong kanan") dengan instruksi ambigu ("hati-hati!").',
      'Melatih konsentrasi mendengar satu suara mitra di tengah riuh tim lain.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Sebar Rintangan Lunak',
        instruction:
          'Buat arena persegi panjang 6 × 10 meter dengan tali batas. Tebar botol/cone lunak secara acak di dalam arena sebagai "ranjau".',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Bentuk Pasangan Navigator & Penjelajah',
        instruction:
          'Peserta berpasangan: satu orang menjadi Penjelajah (mata tertutup), satu menjadi Navigator di garis luar. Keduanya berdiskusi 2 menit menyepakati kode arah sebelum masuk arena. Jika menginjak rintangan, penjelajah mundur 3 langkah atau mengulang dari garis awal.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Lintasi Arena Secara Bersamaan',
        instruction:
          'Lepaskan 3–4 pasangan sekaligus agar timbul tantangan kebisingan alami di tepi arena. Setelah selesai di sisi seberang, pasangan bertukar peran dengan tata letak rintangan yang digeser ulang oleh fasilitator.',
      },
      {
        phase: 'Debriefing',
        title: 'Evaluasi Kejelasan & Kepercayaan',
        instruction:
          'Bahas apakah navigator lebih sering memerintah dengan nada panik atau menenangkan, dan apa dampak kata-kata tertentu terhadap langkah penjelajah.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput atau tanah rata tanpa undakan, jauh dari tiang besi atau pohon di tengah lintasan.',
      precautions: [
        'Gunakan hanya benda lunak dan tumpul sebagai rintangan (hindari kaleng, kayu tajam, atau batu).',
        'Navigator dilarang menyentuh atau mengarahkan fisik penjelajah dari dalam area, namun fasilitator menjaga jalur agar dua penjelajah tidak bertabrakan kepala.',
        'Atur kecepatan berjalan normal, dilarang berlari.',
      ],
      contraindications: [
        'Jangan gunakan rintangan kaca, benda tajam, atau rintangan tinggi yang dapat menyebabkan tersandung jatuh keras.',
      ],
    },
    facilitatorTips:
      'Pada ronde kedua, tantang pasangan untuk berkomunikasi hanya menggunakan bunyi ketukan atau tepukan tangan (tanpa kata-kata) sebagai variasi tingkat lanjut.',
    source: 'kurasi',
    createdAt: '2026-01-24T08:00:00.000Z',
  },
  {
    id: 'curated-menara-sedotan',
    title: 'Menara Sedotan Tertinggi',
    summary:
      'Tim berpacu dengan waktu merancang dan mendirikan menara berdiri bebas tertinggi menggunakan sedotan dan selotip terbatas.',
    ageCategory: 'Remaja (12–17 th)',
    durationMinutes: { min: 25, max: 35 },
    participants: { min: 10, max: 30 },
    difficulty: 'Mudah',
    functions: ['Problem Solving', 'Kepemimpinan', 'Kerjasama Tim'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '50 batang sedotan plastik/kertas kaku per kelompok',
      '1 gulung selotip kertas (masking tape) per kelompok',
      '1 buah gunting per kelompok',
      'Meteran pengukur tinggi & stopwatch',
    ],
    purpose:
      'Melatih manajemen proyek cepat, pemanfaatan sumber daya terbatas, pembagian tugas antara perancang dan perakit, serta ketahanan menghadapi kegagalan struktur.',
    learningOutcomes: [
      'Menyeimbangkan waktu perencanaan (planning) dan waktu eksekusi sebelum tenggat habis.',
      'Menyadari pentingnya fondasi segitiga yang kokoh sebelum mengejar ketinggian.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Siapkan Paket Bahan Identik',
        instruction:
          'Bagi peserta menjadi kelompok berisi 4–6 orang. Bagikan jumlah sedotan dan panjang selotip yang sama persis di atas alas datar atau meja lapangan.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Tetapkan Dua Fase Kerja',
        instruction:
          'Fase 1 (5 menit): Perencanaan tanpa menyentuh sedotan sama sekali. Fase 2 (15 menit): Konstruksi. Menara harus berdiri mandiri minimal 10 detik tanpa ditopang tangan atau ditempel ke lantai/dinding.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Bangun & Uji Ketahanan 10 Detik',
        instruction:
          'Fasilitator mengumumkan sisa waktu setiap 5 menit. Ketika waktu habis, seluruh tangan menjauh dari struktur. Fasilitator menghitung 10 detik stabil sebelum mengukur tinggi puncak dengan meteran.',
      },
      {
        phase: 'Debriefing',
        title: 'Tinjau Proses Desain & Kolaborasi',
        instruction:
          'Bandingkan kelompok yang merencanakan fondasi matang dengan kelompok yang langsung menempel tanpa rencana.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Area teduh rata atau meja lapangan yang tidak terpapar angin kencang.',
      precautions: [
        'Gunakan gunting berujung tumpul jika dimainkan oleh siswa sekolah dasar atau remaja awal.',
        'Kumpulkan seluruh potongan sedotan dan sisa selotip setelah selesai agar tidak meninggalkan sampah plastik di alam.',
      ],
      contraindications: [
        'Hindari area berangin kencang karena struktur ringan akan terus roboh dan menimbulkan frustrasi teknis.',
      ],
    },
    facilitatorTips:
      'Tambahkan tantangan "gempa bumi" di akhir pengukuran dengan menaruh bola pingpong atau koin di puncak menara selama 5 detik untuk menguji kekokohan asli desain.',
    source: 'kurasi',
    createdAt: '2026-01-26T08:00:00.000Z',
  },
  {
    id: 'curated-tali-gurita',
    title: 'Estafet Bola Tali Gurita',
    summary:
      'Delapan peserta menarik ujung-ujung tali yang terikat pada satu cincin pusat untuk mengangkat, memindahkan, dan menaruh bola di atas target secara sinkron.',
    ageCategory: 'Semua Usia',
    durationMinutes: { min: 20, max: 30 },
    participants: { min: 8, max: 24 },
    difficulty: 'Mudah',
    functions: ['Kerjasama Tim', 'Fokus & Ketangkasan', 'Komunikasi Efektif'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '1 buah ring plastik/karet berdiameter 6 cm dengan 8–10 helai tali rafia/tambang sepanjang 2 meter per set',
      '2 buah bola plastik/tennis',
      '2 buah cone atau botol berdiri sebagai dudukan awal dan tujuan',
    ],
    purpose:
      'Mengajarkan keseimbangan tarikan gaya dalam tim: jika satu orang menarik terlalu kuat atau terburu-buru, beban bersama akan miring dan jatuh.',
    learningOutcomes: [
      'Merasa bahwa setiap anggota memegang kendali yang sama besar terhadap kestabilan tim.',
      'Menyelaraskan langkah kaki dan tarikan tangan secara bersamaan di bawah satu aba-aba.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Atur Lintasan Dudukan Bola',
        instruction:
          'Tempatkan bola di atas cone pertama, lalu letakkan cone tujuan berjarak 12–15 meter dengan rute berkelok ringan.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Pegang Ujung Tali',
        instruction:
          'Setiap anggota memegang ujung masing-masing tali (tidak boleh mendekatkan tangan ke ring tengah). Tim bekerja sama menurunkan ring hingga melingkari bola, menegangkan tali serempak agar bola terangkat, lalu berjalan bersama memindahkannya ke cone tujuan.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Pindahkan Bola Tanpa Menyentuh',
        instruction:
          'Jika bola terjatuh di tengah jalan, tim boleh mengambilnya lagi menggunakan mekanisme ring (tidak boleh disentuh tangan langsung) atau mengulang dari titik jatuh.',
      },
      {
        phase: 'Debriefing',
        title: 'Refleksi Keseimbangan Peran',
        instruction:
          'Tanyakan siapa yang paling merasa perlu menahan tarikan agar seimbang, dan bagaimana mereka menjaga kesabaran saat tinggal selangkah menuju cone tujuan.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput datar selebar minimal 6 × 15 meter tanpa penghalang kaki di jalur lintasan.',
      precautions: [
        'Pastikan tali tidak terlilit di pergelangan tangan agar tidak tertarik saat bola jatuh atau peserta tersandung.',
        'Ingatkan peserta yang berjalan mundur untuk sesekali menoleh atau dipandu rekan di depannya.',
      ],
      contraindications: [
        'Jangan gunakan tali senar tipis yang dapat menyayat telapak tangan saat ditarik.',
      ],
    },
    facilitatorTips:
      'Ganti bola ringan dengan gelas berisi air penuh untuk meningkatkan ketegangan dan presisi pada kelompok dewasa.',
    source: 'kurasi',
    createdAt: '2026-01-28T08:00:00.000Z',
  },
  {
    id: 'curated-all-aboard',
    title: 'Satu Kapal Bersama (All Aboard)',
    summary:
      'Seluruh anggota kelompok harus berdiri di atas bidang sempit yang terus diperkecil secara bertahap dan bertahan selama 10 detik tanpa ada kaki menyentuh tanah luar.',
    ageCategory: 'Remaja (12–17 th)',
    durationMinutes: { min: 25, max: 35 },
    participants: { min: 8, max: 14 },
    difficulty: 'Menantang',
    functions: ['Problem Solving', 'Trust Building', 'Kerjasama Tim'],
    equipmentTier: 'Alat Khusus Outbound',
    equipment: [
      '1 lembar terpal kuat atau matras lipat tebal berukuran awal 1,5 × 1,5 meter (alternatif: papan kayu kokoh 1 × 1 meter dengan tinggi maksimal 5 cm)',
      'Stopwatch',
    ],
    purpose:
      'Mendorong tim berpikir kreatif melampaui pola biasa (misalnya saling berpegangan pinggang, berdiri satu kaki bergantian, atau saling menyeimbangkan titik berat) saat ruang sumber daya makin menyempit.',
    learningOutcomes: [
      'Menghilangkan mentalitas "siapa cepat dia dapat" karena keberhasilan hanya dihitung jika seluruh tim selamat bersama.',
      'Menemukan inovasi mekanik tim ketika batas fisik terasa mustahil.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Bentangkan Alas Penuh',
        instruction:
          'Letakkan terpal atau papan di atas rumput empuk. Pada tantangan awal, seluruh peserta berdiri di atas alas penuh selama 10 detik.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Perkecil Ruang Bertahap',
        instruction:
          'Pada setiap ronde sukses, fasilitator melipat terpal menjadi lebih kecil (setengah, seperempat, hingga ukuran sangat rapat). Tidak ada bagian tubuh yang boleh menyentuh rumput di luar terpal selama hitungan 10 detik.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Inovasi Formasi Keseimbangan',
        instruction:
          'Peserta berdiskusi mengatur siapa di tengah sebagai jangkar dan bagaimana peserta di tepi saling menyeimbangkan badan dengan berpegangan lengan atau bahu. Hitung mundur 10 detik dengan suara lantang.',
      },
      {
        phase: 'Debriefing',
        title: 'Refleksi Inklusivitas & Efisiensi',
        instruction:
          'Ajak kelompok merenungkan bagaimana mereka awalnya mengira ukuran kecil itu mustahil, lalu berhasil mencapainya lewat saling menopang.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Sedang',
      areaRequirements: 'Wajib di lapangan rumput empuk dan datar; jangan lakukan di atas beton atau kerikil.',
      precautions: [
        'Batasi ketinggian alas maksimal 5 cm (gunakan terpal tebal di tanah bila ragu) agar tidak ada risiko terkilir jatuh dari ketinggian.',
        'Dilarang bertumpu di bahu (naik pundak/piramida manusia) untuk kelompok tanpa pengawasan profesional atau matras penuh.',
        'Fasilitator berdiri dekat kelompok siap menahan jika formasi mulai miring.',
      ],
      contraindications: [
        'Peserta dengan riwayat cedera pergelangan kaki atau lutut menjadi titik tumpu di atas alas atau berperan sebagai pengatur strategi.',
      ],
    },
    facilitatorTips:
      'Jika menggunakan terpal, ingatkan peserta melepas alas kaki berpul atau hak keras agar terpal tidak robek dan kaki rekan tidak terinjak menyakitkan.',
    source: 'kurasi',
    createdAt: '2026-01-30T08:00:00.000Z',
  },
  {
    id: 'curated-sandi-gerak',
    title: 'Sandi Gerak Tanpa Suara',
    summary:
      'Kelompok berbaris memanjang dan harus menyampaikan pesan gerakan atau urutan angka dari orang paling belakang ke paling depan tanpa satu kata pun.',
    ageCategory: 'Remaja (12–17 th)',
    durationMinutes: { min: 15, max: 20 },
    participants: { min: 10, max: 30 },
    difficulty: 'Mudah',
    functions: ['Komunikasi Efektif', 'Ice Breaking', 'Fokus & Ketangkasan'],
    equipmentTier: 'Tanpa Alat',
    equipment: ['Kartu instruksi sederhana atau kertas catatan kecil untuk fasilitator (opsional)'],
    purpose:
      'Memperlihatkan betapa mudahnya informasi mengalami distorsi saat melewati banyak perantara (rantai komunikasi) serta melatih ketelitian sebelum meneruskan pesan.',
    learningOutcomes: [
      'Menghindari asumsi cepat dan memastikan penerima benar-benar paham sebelum giliran diteruskan.',
      'Menyadari pentingnya komunikasi nonverbal dan fokus penuh saat menerima tugas.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Bentuk Barisan Antre',
        instruction:
          'Bagi peserta menjadi beberapa barisan tim berisi 6–10 orang. Semua peserta menghadap ke arah depan yang sama (dilarang menoleh ke belakang sebelum bahunya ditepuk).',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Berikan Pesan pada Orang Terbelakang',
        instruction:
          'Fasilitator menunjukkan urutan 4 gerakan unik atau gambar sederhana ke peserta paling belakang dari tiap tim. Tidak ada suara atau bisikan yang diizinkan.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Oper Berantai hingga Depan',
        instruction:
          'Peserta belakang menepuk bahu orang di depannya agar menoleh, memeragakan gerakan 1 kali (atau 2 kali sesuai aturan), lalu orang tersebut meneruskan ke depan hingga orang paling depan memperagakan hasil akhir ke fasilitator.',
      },
      {
        phase: 'Debriefing',
        title: 'Bandingkan Pesan Awal & Akhir',
        instruction:
          'Tunjukkan gerakan asli di depan semua peserta dan bahas di titik mana pesan mulai berubah serta mengapa hal itu terjadi dalam komunikasi tim.',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput atau aula datar dengan jarak antartim minimal 2 meter agar gerakan tidak saling menyenggol.',
      precautions: [
        'Beri jarak lengan penuh antaranggota dalam satu barisan sehingga gerakan tangan tidak mengenai wajah teman di depan/belakang.',
        'Pastikan gerakan yang dipilih aman, tidak melibatkan lompatan akrobatik atau memutar leher berlebihan.',
      ],
      contraindications: [
        'Tidak ada kontraindikasi khusus; sangat inklusif untuk berbagai kondisi fisik peserta.',
      ],
    },
    facilitatorTips:
      'Gunakan gerakan bertema profesi atau skenario lucu di kantor/sekolah pada ronde kedua agar suasana langsung pecah dengan tawa.',
    source: 'kurasi',
    createdAt: '2026-02-01T08:00:00.000Z',
  },
  {
    id: 'curated-evakuasi-tandu',
    title: 'Evakuasi Tandu Darurat',
    summary:
      'Tim merakit tandu darurat dari tongkat dan kain sarung lalu mengevakuasi satu "korban" melewati jalur berbelok menuju pos aman dalam batas waktu.',
    ageCategory: 'Dewasa / Korporat (18+ th)',
    durationMinutes: { min: 35, max: 50 },
    participants: { min: 10, max: 20 },
    difficulty: 'Menantang',
    functions: ['Kepemimpinan', 'Kerjasama Tim', 'Problem Solving'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '2 batang tongkat kayu/bambu tebal berdiameter minimal 4 cm dan panjang 2,2 meter per tim',
      '2 lembar kain sarung kuat atau 1 lembar terpal ukuran 1,5 × 2 meter per tim',
      '6 buah cone penanda rute zig-zag',
      '1 bola atau gelas air (dipegang korban sebagai indikator kestabilan tandu)',
    ],
    purpose:
      'Mengasah kepemimpinan situasional, pemeriksaan kualitas sebelum operasional, serta sinkronisasi langkah dan komunikasi tim saat memikul tanggung jawab bersama.',
    learningOutcomes: [
      'Menguji keandalan persiapan sebelum mengambil risiko eksekusi lapangan.',
      'Menyelaraskan komando "angkat", "jalan", dan "turun" agar beban tidak timpang.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Siapkan Jalur & Bahan Tandu',
        instruction:
          'Tandai garis start, 3 tikungan cone, dan garis finis berjarak total 25 meter. Sediakan tongkat dan kain di titik awal.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Demo Lipatan Pengunci Tandu',
        instruction:
          'Ajarkan prinsip dasar lipatan kain sarung/terpal yang saling mengunci beban tubuh pada dua batang bambu. Wajibkan tim menguji tandu dengan beban ringan atau duduk perlahan sebelum mengangkat penuh.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Rakit, Uji, dan Evakuasi',
        instruction:
          'Tim merakit tandu, menempatkan 1 rekan berbobot ringan-sedang di atas tandu (memegang gelas air penuh sebagai indikator guncangan), lalu 4–6 pengangkat membawa korban melewati jalur cone dengan komando satu pemimpin.',
      },
      {
        phase: 'Debriefing',
        title: 'Evaluasi Kestabilan & Komando',
        instruction:
          'Tanyakan kepada "korban": kapan ia merasa paling aman dan kapan paling khawatir? Apa yang membuat langkah pengangkat selaras?',
      },
    ],
    safetyGuide: {
      riskLevel: 'Tinggi (Pengawasan Ketat)',
      areaRequirements: 'Lapangan rumput rata dan kering, bebas lubang, batu, atau jalan menurun licin.',
      precautions: [
        'Periksa keretakan bambu/tongkat kayu sebelum dipakai; jangan gunakan bambu tua yang rapuh atau terbelah.',
        'Fasilitator wajib menguji rakitan tandu tim sebelum korban diangkat, dan tinggi angkatan maksimal hanya setinggi pinggang (bukan bahu!).',
        'Wajib ada 1 orang spotter berjalan di sisi kepala korban untuk menjaga keseimbangan dan memantau jalur depan.',
        'Pengangkat wajib menekuk lutut (posisi jongkok tegap) saat mengangkat dan menurunkan agar tidak mencederai pinggang.',
      ],
      contraindications: [
        'Dilarang berlari saat menggotong tandu.',
        'Peserta dengan riwayat sakit pinggang/punggung bawah tidak boleh menjadi pengangkat beban.',
      ],
    },
    facilitatorTips:
      'Untuk kelompok anak atau remaja muda, ganti "korban manusia" dengan galon air atau boneka besar berisi beban 10–15 kg agar faktor keselamatan tetap 100% terjaga.',
    source: 'kurasi',
    createdAt: '2026-02-03T08:00:00.000Z',
  },
  {
    id: 'curated-estafet-karung-strategi',
    title: 'Estafet Balon & Kereta Strategi',
    summary:
      'Anak-anak bekerja sama menjaga balon tetap terjepit di antara punggung atau tangan pasangan saat berjalan cepat melewati rintangan cone menuju garis tukar.',
    ageCategory: 'Anak-anak (6–11 th)',
    durationMinutes: { min: 20, max: 30 },
    participants: { min: 10, max: 32 },
    difficulty: 'Mudah',
    functions: ['Kerjasama Tim', 'Fokus & Ketangkasan', 'Ice Breaking'],
    equipmentTier: 'Alat Sederhana',
    equipment: [
      '10–15 buah balon tiup ukuran sedang (siapkan cadangan jika meletus)',
      '8 buah cone atau botol penanda jalur',
      'Peluit fasilitator',
    ],
    purpose:
      'Melatih anak-anak menyamakan kecepatan gerak dengan teman pasangannya serta menumbuhkan sportivitas saat menghadapi kendala (balon jatuh atau meletus).',
    learningOutcomes: [
      'Belajar menyesuaikan langkah dengan kecepatan teman agar misi tim tidak gagal.',
      'Melatih sikap saling menyemangati tanpa menyalahkan jika balon jatuh.',
    ],
    steps: [
      {
        phase: 'Persiapan',
        title: 'Siapkan Jalur Pendek Aman',
        instruction:
          'Buat 2–4 jalur paralel berjarak 10 meter dengan 2 cone belokan yang cukup lebar agar anak leluasa berputar.',
      },
      {
        phase: 'Briefing & Aturan',
        title: 'Pasangkan Anak & Jelaskan Posisi Balon',
        instruction:
          'Tiap tim berbaris berpasangan. Pasangan menjepit 1 balon di antara punggung atau samping bahu tanpa memegangnya dengan tangan selama berjalan memutari cone.',
      },
      {
        phase: 'Pelaksanaan',
        title: 'Jalan Cepat Berpasangan',
        instruction:
          'Jika balon jatuh, pasangan berhenti di tempat untuk menjepit ulang balon lalu melanjutkan jalan. Jika balon meletus, ambil balon cadangan di titik start. Giliran berlanjut hingga seluruh pasangan selesai.',
      },
      {
        phase: 'Debriefing',
        title: 'Apresiasi & Pesan Sederhana',
        instruction:
          'Tanyakan kepada anak-anak: Apa yang terjadi jika satu orang berjalan terlalu cepat meninggalkan pasangannya?',
      },
    ],
    safetyGuide: {
      riskLevel: 'Rendah',
      areaRequirements: 'Lapangan rumput atau tanah datar yang lembut, bebas kerikil tajam.',
      precautions: [
        'Gunakan aturan jalan cepat, bukan berlari kencang berdua sambil membelakangi arah jalan.',
        'Segera pungut serpihan karet balon yang meletus agar tidak tertelan atau membuat area kotor.',
        'Pastikan pasangan memiliki tinggi badan yang relatif seimbang agar posisi bahu/punggung nyaman.',
      ],
      contraindications: [
        'Periksa jika ada anak yang memiliki alergi lateks atau fobia keras terhadap suara letusan balon.',
      ],
    },
    facilitatorTips:
      'Ganti balon dengan bola plastik ringan di ronde kedua jika cuaca sangat panas atau berangin agar permainan tidak sering terhenti.',
    source: 'kurasi',
    createdAt: '2026-02-05T08:00:00.000Z',
  },
];
