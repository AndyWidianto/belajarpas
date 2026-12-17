import { Clock, MousePointerClick, UserCheck } from "lucide-react";

const features = [
  {
    title: "Mudah Digunakan",
    description:
      "Tampilan sederhana dan alur yang jelas membuatmu nyaman sejak langkah pertama.",
    icon: MousePointerClick,
    iconBackground: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "Proses Cepat",
    description:
      "Kuis singkat dapat diselesaikan dalam waktu beberapa menit saja.",
    icon: Clock,
    iconBackground: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    title: "Hasil Personal",
    description:
      "Pengalaman belajar disesuaikan berdasarkan jawaban dan preferensimu.",
    icon: UserCheck,
    iconBackground: "bg-amber-50",
    iconColor: "text-amber-600",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="keunggulan"
      aria-labelledby="features-title"
      className="bg-slate-50 py-16 text-slate-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
            Keunggulan BelajarPas
          </p>
          <h2
            id="features-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl"
          >
            Cara belajar yang lebih sederhana dan terarah
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Tiga keunggulan utama yang membuat pengalaman belajar lebih nyaman dan relevan
            untukmu.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.iconBackground} ${feature.iconColor}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
