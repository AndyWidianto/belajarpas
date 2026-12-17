import { CheckCircle2, Lightbulb, Sparkles, Target } from "lucide-react";

const aboutPoints = [
  {
    title: "Mengenali kebutuhan belajar",
    description:
      "Pahami tujuan, minat, dan preferensi belajarmu melalui pertanyaan yang relevan dan mudah dijawab.",
    icon: Target,
  },
  {
    title: "Pengalaman belajar lebih terarah",
    description:
      "Gunakan hasil kuis sebagai gambaran awal untuk memilih cara belajar yang lebih sesuai dengan kebutuhanmu.",
    icon: Lightbulb,
  },
  {
    title: "Proses yang sederhana",
    description:
      "Ikuti alur yang ringkas, mulai dari kuis hingga ringkasan jawaban, tanpa langkah yang berbelit.",
    icon: CheckCircle2,
  },
];

export default function AboutSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="about-title"
      className="bg-slate-50 py-16 text-slate-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-medium text-emerald-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tentang BelajarPas
            </p>

            <h2
              id="about-title"
              className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            >
              Belajar lebih terarah dimulai dari mengenali kebutuhanmu.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              BelajarPas adalah platform edukasi yang membantu kamu mengenali
              kebutuhan dan preferensi belajar melalui kuis singkat. Tujuannya
              sederhana: membuat proses belajar terasa lebih jelas, relevan, dan
              mudah dijalani.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Tanpa langkah yang rumit, kamu dapat memahami gambaran awal tentang
              cara belajar yang nyaman dan menggunakan informasi tersebut untuk
              menentukan arah belajar berikutnya.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60 sm:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-950">
                  Fokus utama BelajarPas
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Tiga hal yang kami prioritaskan agar pengalaman belajarmu lebih
                  mudah diikuti.
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {aboutPoints.map(({ title, description, icon: Icon }) => (
                <li key={title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-emerald-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">
                      {title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
