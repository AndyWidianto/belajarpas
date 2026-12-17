"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export interface UserFormData {
  fullName: string;
  email: string;
}

export interface UserFormProps {
  onSubmit: (data: UserFormData) => void | Promise<void>;
}

interface FormErrors {
  fullName?: string;
  email?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function UserForm({ onSubmit }: UserFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    setErrors((prev) => {
      if (!prev.fullName) {
        return prev;
      }
      return { ...prev, fullName: undefined };
    });
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setErrors((prev) => {
      if (!prev.email) {
        return prev;
      }
      return { ...prev, email: undefined };
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.fullName = "Nama lengkap wajib diisi.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Alamat email wajib diisi.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Format alamat email tidak valid. Contoh: nama@email.com";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameInputRef.current?.focus();
      return;
    }

    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await onSubmit({
        fullName: fullName.trim(),
        email: email.trim(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClasses =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 sm:text-base";
  const inputNormalClasses = "border-slate-200 focus:border-blue-500 focus:ring-blue-100";
  const inputErrorClasses = "border-red-300 focus:border-red-400 focus:ring-red-100";

  return (
    <section
      id="data-pengguna"
      aria-labelledby="user-form-heading"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Kuis Selesai
          </span>
          <h2
            id="user-form-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Lengkapi Data Diri Anda
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Anda telah menyelesaikan 8 pertanyaan. Masukkan nama lengkap dan alamat email untuk melihat ringkasan hasil kuis Anda.
          </p>
        </div>

        <form
          noValidate
          aria-busy={isSubmitting}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                Nama Lengkap{" "}
                <span className="text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={fullNameInputRef}
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(event) => handleFullNameChange(event.target.value)}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                placeholder="Contoh: Budi Santoso"
                className={`${inputBaseClasses} ${
                  errors.fullName ? inputErrorClasses : inputNormalClasses
                } mt-2`}
              />
              {errors.fullName && (
                <p id="fullName-error" role="alert" className="mt-1.5 text-sm text-red-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Alamat Email{" "}
                <span className="text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={emailInputRef}
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => handleEmailChange(event.target.value)}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                placeholder="Contoh: budi@email.com"
                className={`${inputBaseClasses} ${
                  errors.email ? inputErrorClasses : inputNormalClasses
                } mt-2`}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                  Mengirim...
                </>
              ) : (
                "Kirim Jawaban"
              )}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
              Data yang Anda isi hanya disimpan sementara di browser dan tidak dikirim ke server.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default UserForm;
