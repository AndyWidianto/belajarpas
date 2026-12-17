"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { quizQuestions } from "../data/quizQuestions";
import { trackEvent } from "../lib/events";
import UserForm from "./UserForm";
import type { UserFormData } from "./UserForm";

export interface QuizAnswer {
  questionId: string;
  question: string;
  answer: string;
}

export interface QuizSectionProps {
  onComplete: (answers: QuizAnswer[], userData?: UserFormData) => void;
}

type QuizStage = "questions" | "userForm" | "result";

export function QuizSection({ onComplete }: QuizSectionProps) {
  const [stage, setStage] = useState<QuizStage>("questions");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[currentIndex];
  const selectedOption = answers[currentQuestion.id] ?? "";
  const isFirstQuestion = currentIndex === 0;

  const progressPercentage = useMemo(() => {
    return Math.round(((currentIndex + 1) / totalQuestions) * 100);
  }, [currentIndex, totalQuestions]);

  useEffect(() => {
    if (stage !== "questions") {
      return;
    }

    void trackEvent("content_view", {
      content_type: "quiz_question",
      content_id: currentQuestion.id,
      question_index: currentIndex + 1,
      total_questions: totalQuestions,
      question: currentQuestion.question,
    });
  }, [currentIndex, currentQuestion, stage, totalQuestions]);

  const handleSelectOption = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
    if (error) {
      setError(null);
    }
  };

  const handleBack = () => {
    if (isFirstQuestion) {
      return;
    }
    setError(null);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (!selectedOption) {
      setError("Silakan pilih salah satu jawaban sebelum melanjutkan.");
      return;
    }

    setError(null);

    if (currentIndex === totalQuestions - 1) {
      setStage("userForm");
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  const handleUserFormSubmit = (data: UserFormData) => {
    const firstUnansweredIndex = quizQuestions.findIndex(
      (question) => !answers[question.id]
    );

    if (firstUnansweredIndex !== -1) {
      setCurrentIndex(firstUnansweredIndex);
      setStage("questions");
      setError("Silakan lengkapi semua jawaban kuis terlebih dahulu.");
      return;
    }

    const completedAnswers: QuizAnswer[] = quizQuestions.map((question) => ({
      questionId: question.id,
      question: question.question,
      answer: answers[question.id] ?? "",
    }));

    setError(null);
    setStage("result");
    onComplete(completedAnswers, data);
  };

  if (stage === "result") {
    return null;
  }

  if (stage === "userForm") {
    return <UserForm onSubmit={handleUserFormSubmit} />;
  }

  return (
    <section
      id="kuis"
      aria-labelledby="quiz-heading"
      className="scroll-mt-24 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Kuis Minat Belajar
          </span>
          <h2
            id="quiz-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Temukan Gaya Belajar yang Sesuai untuk Anda
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Jawab 8 pertanyaan singkat berikut untuk membantu kami memahami kebutuhan belajar Anda.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-3 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-slate-700">
              Pertanyaan {currentIndex + 1} dari {totalQuestions}
            </span>
            <span className="inline-flex shrink-0 items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              {currentIndex + 1}/{totalQuestions}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Progres kuis"
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-valuenow={currentIndex + 1}
            className="mb-8 h-2 w-full overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <fieldset className="m-0 border-0 p-0">
            <legend className="p-0 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
              {currentQuestion.question}
            </legend>

            <div className="mt-5 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option;

                return (
                  <label
                    key={option}
                    className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 has-[:focus-visible]:ring-offset-2 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/70 text-slate-900"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option}
                      checked={isSelected}
                      onChange={() => handleSelectOption(option)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white text-transparent group-hover:border-slate-400"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="min-w-0 text-sm leading-relaxed break-words sm:text-base">
                      {option}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error && (
            <p
              role="alert"
              aria-live="polite"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={isFirstQuestion}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              Selanjutnya
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuizSection;
