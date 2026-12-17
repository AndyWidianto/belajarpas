export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "Apa tujuan utama Anda mengikuti pembelajaran?",
    options: [
      "Mengembangkan keterampilan untuk karier",
      "Mempersiapkan diri menghadapi ujian",
      "Menambah pengetahuan umum",
      "Menjelajahi minat baru",
    ],
  },
  {
    id: "q2",
    question: "Metode belajar seperti apa yang paling nyaman bagi Anda?",
    options: [
      "Menonton video pembelajaran",
      "Membaca materi dan catatan",
      "Berlatih langsung dengan studi kasus",
      "Berdiskusi dalam kelompok",
    ],
  },
  {
    id: "q3",
    question: "Berapa banyak waktu yang dapat Anda luangkan untuk belajar setiap hari?",
    options: [
      "Kurang dari 30 menit",
      "30–60 menit",
      "1–2 jam",
      "Lebih dari 2 jam",
    ],
  },
  {
    id: "q4",
    question: "Materi seperti apa yang paling menarik bagi Anda?",
    options: [
      "Teknologi dan pemrograman",
      "Bisnis dan kewirausahaan",
      "Bahasa dan komunikasi",
      "Sains dan matematika",
    ],
  },
  {
    id: "q5",
    question: "Bagaimana Anda lebih mudah memahami konsep baru?",
    options: [
      "Melalui contoh nyata",
      "Melalui penjelasan langkah demi langkah",
      "Melalui visual atau diagram",
      "Melalui latihan soal",
    ],
  },
  {
    id: "q6",
    question: "Kapan waktu belajar yang paling efektif bagi Anda?",
    options: [
      "Pagi hari",
      "Siang hari",
      "Sore hari",
      "Malam hari",
    ],
  },
  {
    id: "q7",
    question: "Apa yang paling memotivasi Anda saat belajar?",
    options: [
      "Mencapai target pribadi",
      "Mendapatkan umpan balik",
      "Melihat kemajuan secara nyata",
      "Bersaing dengan orang lain",
    ],
  },
  {
    id: "q8",
    question: "Bagaimana preferensi Anda dalam mengatur ritme belajar?",
    options: [
      "Belajar rutin setiap hari",
      "Belajar dalam sesi panjang di akhir pekan",
      "Belajar cepat saat menjelang tenggat",
      "Belajar santai sesuai suasana hati",
    ],
  },
];
