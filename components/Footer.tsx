import { GraduationCap } from "lucide-react";

const footerLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function Footer() {
  const currentYear = 2025;

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr]">
          <div className="max-w-md">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              aria-label="BelajarPas - kembali ke beranda"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                Belajar<span className="text-indigo-600 dark:text-indigo-400">Pas</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
              BelajarPas membantu kamu mengenali kebutuhan dan preferensi belajar melalui kuis singkat, sehingga pengalaman belajar menjadi lebih terarah dan sesuai.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="md:justify-self-end">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Navigasi
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4 md:grid-cols-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md text-sm text-slate-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:text-slate-400 dark:hover:text-indigo-400 dark:focus-visible:ring-offset-slate-950"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} BelajarPas. Hak cipta dilindungi.</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Dibuat untuk pengalaman belajar yang lebih terarah.
          </p>
        </div>
      </div>
    </footer>
  );
}
