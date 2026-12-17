"use client";

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";

interface HeroSectionProps {
  onStartQuiz: () => void;
}

const highlights = [
  "Kuis singkat 8 pertanyaan",
  "Hasil disesuaikan dengan jawabanmu",
  "Gratis dan mudah diikuti",
];

export default function HeroSection({ onStartQuiz }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white py-16 text-slate-900 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-emerald-50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Kenali cara belajarmu dengan lebih mudah
          </div>

          <h1
            id="hero-title"
            className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >
            Belajar Lebih Mudah, Temukan Potensimu Bersama{" "}
            <span className="text-emerald-600">BelajarPas.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg lg:mx-0">
            BelajarPas membantumu mengenali kebutuhan dan preferensi belajar melalui kuis
            singkat, sehingga pengalaman belajar menjadi lebih terarah, relevan, dan mudah
            diikuti.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 active:bg-emerald-800"
            >
              Mulai Kuis
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href="#tentang"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              Pelajari Lebih Lanjut
            </a>
          </div>

          <ul className="mt-8 grid gap-3 text-left text-sm text-slate-600 sm:grid-cols-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
          aria-hidden="true"
        >
          <div className="relative rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-200/60 sm:p-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Kuis Preferensi Belajar
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">
                    Langkah 6 dari 8
                  </h2>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <GraduationCap className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-emerald-500" />
              </div>

              <p className="mt-6 text-base font-semibold text-slate-900">
                Metode belajar seperti apa yang paling nyaman untukmu?
              </p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  Belajar dengan contoh nyata
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
                  Menonton video singkat
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
                  Membaca rangkuman terstruktur
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <Target className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-semibold text-slate-900">Tujuan belajar</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Lebih terarah sesuai kebutuhan
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  Preferensi personal
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Dikenali dari jawabanmu
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
