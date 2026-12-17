"use client";

import { Check, CheckCircle2, RotateCcw } from "lucide-react";
import type { QuizAnswer } from "./QuizSection";
import type { UserFormData } from "./UserForm";

type LearningStyle = "Visual" | "Auditori" | "Kinestetik";

interface LearningStyleInfo {
  label: LearningStyle;
  description: string;
  tips: string[];
}

const LEARNING_STYLE_ORDER: LearningStyle[] = ["Visual", "Auditori", "Kinestetik"];

const LEARNING_STYLE_INFO: Record<LearningStyle, LearningStyleInfo> = {
  Visual: {
    label: "Visual",
    description:
      "Anda lebih mudah memahami informasi melalui gambar, diagram, warna, dan visualisasi.",
    tips: [
      "Gunakan diagram, mind map, atau infografis saat merangkum materi.",
      "Tonton video pembelajaran dan buat catatan visual dengan warna berbeda.",
      "Ubah konsep menjadi gambar atau alur agar lebih mudah diingat.",
    ],
  },
  Auditori: {
    label: "Auditori",
    description:
      "Anda lebih mudah memahami informasi melalui penjelasan lisan, diskusi, dan suara.",
    tips: [
      "Diskusikan materi dengan teman atau jelaskan ulang konsep dengan suara keras.",
      "Manfaatkan rekaman audio, podcast, atau video penjelasan.",
      "Buat rangkuman lisan dan ulangi materi secara berkala.",
    ],
  },
  Kinestetik: {
    label: "Kinestetik",
    description:
      "Anda lebih mudah memahami informasi melalui pengalaman langsung, praktik, dan aktivitas fisik.",
    tips: [
      "Terapkan materi melalui studi kasus, proyek, atau latihan langsung.",
      "Belajar sambil melakukan gerakan kecil atau berganti posisi secara berkala.",
      "Gunakan simulasi dan latihan soal untuk memperkuat pemahaman.",
    ],
  },
};

const ANSWER_STYLE_SCORES: Record<
  string,
  Record<string, Partial<Record<LearningStyle, number>>>
> = {
  q2: {
    "Menonton video pembelajaran": { Visual: 2 },
    "Membaca materi dan catatan": { Visual: 1 },
    "Berlatih langsung dengan studi kasus": { Kinestetik: 2 },
    "Berdiskusi dalam kelompok": { Auditori: 2 },
  },
  q5: {
    "Melalui contoh nyata": { Kinestetik: 1 },
    "Melalui penjelasan langkah demi langkah": { Auditori: 1 },
    "Melalui visual atau diagram": { Visual: 2 },
    "Melalui latihan soal": { Kinestetik: 2 },
  },
};

function calculateLearningStyle(answers: QuizAnswer[]): LearningStyle {
  const scores: Record<LearningStyle, number> = {
    Visual: 0,
    Auditori: 0,
    Kinestetik: 0,
  };

  answers.forEach((item) => {
    const optionScores = ANSWER_STYLE_SCORES[item.questionId]?.[item.answer];
    if (!optionScores) {
      return;
    }

    LEARNING_STYLE_ORDER.forEach((style) => {
      scores[style] += optionScores[style] ?? 0;
    });
  });

  return LEARNING_STYLE_ORDER.reduce<LearningStyle>(
    (bestStyle, style) =>
      scores[style] > scores[bestStyle] ? style : bestStyle,
    "Visual"
  );
}

export interface ResultSectionProps {
  user: UserFormData;
  answers: QuizAnswer[];
  onRestart: () => void;
}

export function ResultSection({ user, answers, onRestart }: ResultSectionProps) {
  const completedCount = answers.length;
  const learningStyle = calculateLearningStyle(answers);
  const styleInfo = LEARNING_STYLE_INFO[learningStyle];

  return (
    <section
      id="hasil"
      aria-labelledby="result-heading"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2
              id="result-heading"
              className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              Hasil Kuis Gaya Belajar
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Terima kasih,{" "}
              <span className="font-semibold text-slate-900">{user.fullName}</span>.
              Berikut ringkasan jawaban dan kesimpulan gaya belajar Anda.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-slate-900">Data Pengguna</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-medium text-slate-500">Nama Lengkap</dt>
                <dd className="mt-1 break-words font-semibold text-slate-900">
                  {user.fullName}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Alamat Email</dt>
                <dd className="mt-1 break-all font-semibold text-slate-900">
                  {user.email}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Kesimpulan Gaya Belajar
                </p>
                <h3 className="mt-1 text-xl font-semibold text-slate-900 sm:text-2xl">
                  {styleInfo.label}
                </h3>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                Gaya Belajar Anda
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {styleInfo.description}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-base font-semibold text-slate-900">Tips Belajar</h3>
            <ul className="mt-3 space-y-2">
              {styleInfo.tips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-900">
                Ringkasan Jawaban Kuis
              </h3>
              <span className="inline-flex shrink-0 items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {completedCount} pertanyaan
              </span>
            </div>

            <ol className="mt-4 space-y-3">
              {answers.map((item, index) => (
                <li
                  key={item.questionId}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-relaxed break-words text-slate-900">
                        {item.question}
                      </p>
                      <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed break-words text-slate-600">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item.answer || "Belum dijawab"}</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Ulangi Kuis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResultSection;
