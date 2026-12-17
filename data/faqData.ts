export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apa itu BelajarPas?",
    answer:
      "BelajarPas adalah platform edukasi yang membantu Anda mengenali kebutuhan dan preferensi belajar melalui kuis singkat, sehingga pengalaman belajar dapat lebih terarah.",
  },
  {
    id: "faq-2",
    question: "Apakah kuis ini gratis?",
    answer:
      "Ya, seluruh proses kuis dan pengisian formulir di halaman ini dapat digunakan secara gratis.",
  },
  {
    id: "faq-3",
    question: "Berapa lama waktu yang dibutuhkan?",
    answer:
      "Kuis terdiri dari 8 pertanyaan dan biasanya dapat diselesaikan dalam waktu sekitar 3–5 menit.",
  },
  {
    id: "faq-4",
    question: "Apakah data saya disimpan?",
    answer:
      "Tidak. Semua jawaban dan data yang Anda isi hanya disimpan sementara di browser selama sesi ini dan tidak dikirim ke server atau database.",
  },
  {
    id: "faq-5",
    question: "Apakah hasil kuis merupakan rekomendasi resmi?",
    answer:
      "Hasil kuis bersifat informatif berdasarkan jawaban yang Anda pilih. Hasil tersebut bukan merupakan penilaian psikologis atau rekomendasi pendidikan resmi.",
  },
];
