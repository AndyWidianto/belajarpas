"use client";

import { useCallback, useEffect, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import FeaturesSection from "../components/FeaturesSection";
import QuizSection, { type QuizAnswer } from "../components/QuizSection";
import UserForm, { type UserFormData } from "../components/UserForm";
import ResultSection from "../components/ResultSection";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import { captureUtmFromUrl } from "@/lib/utm";

const NAVBAR_OFFSET = 80;

type PageStage = "landing" | "quiz" | "form" | "result";

interface ScrollRequest {
  id: string;
  nonce: number;
}

export default function LandingInteractionView() {
  const [stage, setStage] = useState<PageStage>("landing");
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [user, setUser] = useState<UserFormData | null>(null);
  const [scrollRequest, setScrollRequest] = useState<ScrollRequest | null>(null);

  const requestScrollTo = useCallback((id: string) => {
    setScrollRequest((prev) => ({
      id,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }, []);

  useEffect(() => {
    if (!scrollRequest) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      if (scrollRequest.id === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const element = document.getElementById(scrollRequest.id);
      if (!element) {
        return;
      }

      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(elementTop - NAVBAR_OFFSET, 0),
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [scrollRequest]);

  const handleStartQuiz = useCallback(() => {
    if (stage === "quiz") {
      requestScrollTo("kuis");
      return;
    }

    setAnswers([]);
    setUser(null);
    setStage("quiz");
    requestScrollTo("kuis");
  }, [requestScrollTo, stage]);

  const handleQuizComplete = (completedAnswers: QuizAnswer[]) => {
    setAnswers(completedAnswers);
    setStage("form");
    requestScrollTo("data-pengguna");
  }

  const handleUserSubmit = (data: UserFormData) => {
    setUser(data);
    setStage("result");
    requestScrollTo("hasil");
  }

  const handleRestart = useCallback(() => {
    setAnswers([]);
    setUser(null);
    setStage("quiz");
    requestScrollTo("kuis");
  }, [requestScrollTo]);

  useEffect(() => {
    if (window.location.hash === "#kuis") {
      setAnswers([]);
      setUser(null);
      setStage("quiz");
      requestScrollTo("kuis");
    }
  }, [requestScrollTo]);

  const handleHashLinkCapture = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest('a[href^="#"]');
      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      event.preventDefault();

      if (href === "#kuis") {
        handleStartQuiz();
        return;
      }

      const sectionId = href.slice(1);
      if (sectionId) {
        requestScrollTo(sectionId);
      }
    },
    [handleStartQuiz, requestScrollTo]
  );

  useEffect(() => {
    captureUtmFromUrl();
  }, []);

  return (
    <div
      className="flex min-h-screen flex-col bg-white text-slate-900"
      onClickCapture={handleHashLinkCapture}
    >
      <Navbar />
      <main className="flex-1">
        <HeroSection onStartQuiz={handleStartQuiz} />
        <AboutSection />
        <FeaturesSection />

        {stage === "quiz" && <QuizSection onComplete={handleQuizComplete} />}
        {stage === "form" && <UserForm onSubmit={handleUserSubmit} />}
        {stage === "result" && user && (
          <ResultSection
            user={user}
            answers={answers}
            onRestart={handleRestart}
          />
        )}

        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
