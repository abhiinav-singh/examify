"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
  BookOpen,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BCA_SUBJECTS, MCQ_BANK } from "@/data/bca-data";

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

function PracticeContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") ?? "ALL";

  const [subjectFilter, setSubjectFilter] = useState<string>(initialSubject);
  const [difficultyFilter, setDifficultyFilter] = useState<string>("ALL");
  const [mode, setMode] = useState<"learning" | "exam">("learning");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const questions = useMemo(() => {
    return MCQ_BANK.filter((q) => {
      const matchSub = subjectFilter === "ALL" || q.subjectId === subjectFilter;
      const matchDiff =
        difficultyFilter === "ALL" || q.difficulty === difficultyFilter;
      return matchSub && matchDiff;
    });
  }, [subjectFilter, difficultyFilter]);

  const safeIdx = Math.min(currentIdx, Math.max(questions.length - 1, 0));
  const currentQ = questions[safeIdx];

  const resetSession = (nextSub = subjectFilter, nextDiff = difficultyFilter) => {
    setSubjectFilter(nextSub);
    setDifficultyFilter(nextDiff);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setSubmitted(false);
    setElapsedSeconds(0);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const accuracy =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <AppShell
      title="MCQ Practice Engine"
      subtitle="Topic-tagged BCA drills with instant derivations and timed evaluation"
      headerAction={
        <div className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs font-semibold text-[#0A1628] dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-100">
          <Clock className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
          <span className="tabular-nums">{formatTime(elapsedSeconds)}</span>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Session Configuration Bar */}
        <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-[#0B172A]">
          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="practice-subject" className="sr-only">
              Filter by subject
            </label>
            <select
              id="practice-subject"
              value={subjectFilter}
              onChange={(e) => resetSession(e.target.value, difficultyFilter)}
              className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
            >
              <option value="ALL">All BCA Subjects ({MCQ_BANK.length} Qs)</option>
              {BCA_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.name}
                </option>
              ))}
            </select>

            <label htmlFor="practice-difficulty" className="sr-only">
              Filter by difficulty
            </label>
            <select
              id="practice-difficulty"
              value={difficultyFilter}
              onChange={(e) => resetSession(subjectFilter, e.target.value)}
              className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
            >
              <option value="ALL">All Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-lg border border-slate-200 bg-[#FAF9F6] p-0.5 dark:border-slate-700 dark:bg-[#060D1A]">
              <button
                type="button"
                onClick={() => setMode("learning")}
                className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors ${
                  mode === "learning"
                    ? "bg-[#0A1628] text-white dark:bg-blue-600"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                Learning Mode
              </button>
              <button
                type="button"
                onClick={() => setMode("exam")}
                className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors ${
                  mode === "exam"
                    ? "bg-[#0A1628] text-white dark:bg-blue-600"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                Timed Exam Mode
              </button>
            </div>

            <button
              type="button"
              onClick={() => resetSession()}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </section>

        {questions.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0B172A]">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No questions match this subject and difficulty filter.
            </p>
            <button
              type="button"
              onClick={() => resetSession("ALL", "ALL")}
              className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-lg bg-[#1D4ED8] px-4 text-xs font-semibold text-white"
            >
              Load All Questions
            </button>
          </div>
        ) : submitted ? (
          /* Diagnostic Summary Screen */
          <section className="space-y-6">
            <div className="rounded-xl border border-[#0A1628] bg-[#0A1628] p-6 text-white sm:p-8 dark:border-slate-800 dark:bg-[#0B172A]">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Session Diagnostic Complete
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                    Score: {correctCount} / {questions.length} ({accuracy}%)
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    Completed in {formatTime(elapsedSeconds)} ·{" "}
                    {answeredCount} of {questions.length} attempted
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => resetSession()}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retake Drill
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {questions.map((q, idx) => {
                const picked = answers[q.id];
                const isCorrect = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B172A]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                        Q{idx + 1} · {q.subjectCode} ({q.topic})
                      </span>
                      {picked === undefined ? (
                        <span className="font-semibold text-slate-500">Skipped</span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-red-600 dark:text-red-400">
                          <XCircle className="h-3.5 w-3.5" /> Incorrect
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#0A1628] dark:text-slate-100">
                      {q.question}
                    </p>
                    <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Correct Answer: {OPTION_LABELS[q.correctIndex]}.{" "}
                      {q.options[q.correctIndex]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          /* Active Question Canvas + Palette */
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 lg:col-span-8 dark:border-slate-800 dark:bg-[#0B172A]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                    Question {safeIdx + 1} of {questions.length}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {currentQ.subjectCode} · {currentQ.topic}
                  </span>
                  <span className="rounded bg-blue-50 px-2 py-0.5 font-medium text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                    {currentQ.difficulty}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFlagged((prev) => ({
                      ...prev,
                      [currentQ.id]: !prev[currentQ.id],
                    }))
                  }
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                    flagged[currentQ.id]
                      ? "border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flagged[currentQ.id] ? "Flagged" : "Flag"}
                </button>
              </div>

              <h2 className="font-display mt-5 text-base font-bold leading-relaxed text-[#0A1628] sm:text-lg dark:text-white">
                {currentQ.question}
              </h2>

              {currentQ.askedIn && (
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Reference: {currentQ.askedIn}
                </p>
              )}

              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, optIdx) => {
                  const selected = answers[currentQ.id] === optIdx;
                  const showInstant =
                    mode === "learning" && answers[currentQ.id] !== undefined;
                  const isCorrectOpt = optIdx === currentQ.correctIndex;

                  let rowStyle =
                    "border-slate-200 bg-[#FAF9F6] hover:border-blue-500 dark:border-slate-800 dark:bg-[#060D1A]";
                  if (showInstant) {
                    if (isCorrectOpt) {
                      rowStyle =
                        "border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/30";
                    } else if (selected) {
                      rowStyle =
                        "border-red-500 bg-red-50/70 dark:border-red-500 dark:bg-red-950/30";
                    }
                  } else if (selected) {
                    rowStyle =
                      "border-[#1D4ED8] bg-blue-50/70 ring-1 ring-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/40";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                      }
                      className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border p-4 text-left transition-colors ${rowStyle}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                          selected
                            ? "bg-[#0A1628] text-white dark:bg-blue-600"
                            : "border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#0B172A] dark:text-slate-300"
                        }`}
                      >
                        {OPTION_LABELS[optIdx]}
                      </span>
                      <span className="flex-1 text-sm font-medium text-[#0A1628] dark:text-slate-100">
                        {opt}
                      </span>
                      {showInstant && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {showInstant && selected && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Concept Explanation in Learning Mode */}
              {mode === "learning" && answers[currentQ.id] !== undefined && (
                <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900 dark:text-blue-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    Concept Explanation
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0A1628] disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-200"
                >
                  Previous
                </button>

                <div className="flex items-center gap-2.5">
                  {safeIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                      }
                      className="h-10 cursor-pointer rounded-lg bg-[#0A1628] px-5 text-xs font-semibold text-white hover:bg-[#13294B] dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="h-10 cursor-pointer rounded-lg bg-[#1D4ED8] px-5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                    >
                      Submit &amp; Grade
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Question Navigator Palette */}
            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B172A]">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#0A1628] dark:text-white">
                    Question Navigator
                  </h3>
                  <span className="tabular-nums text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {answeredCount}/{questions.length} answered
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-5 gap-2">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === safeIdx;
                    const isAnswered = answers[q.id] !== undefined;
                    const isFlag = flagged[q.id];

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`relative flex h-10 cursor-pointer items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                          isCurrent
                            ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                            : isAnswered
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : "border-slate-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-300"
                        }`}
                      >
                        {idx + 1}
                        {isFlag && (
                          <span
                            aria-hidden="true"
                            className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#1D4ED8]" />
                    <span>Current question</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-xs border border-emerald-400 bg-emerald-100 dark:bg-emerald-950" />
                    <span>Attempted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span>Flagged for revision</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="mt-5 h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-100"
                >
                  Finish &amp; View Diagnostics
                </button>
              </div>
            </aside>
          </section>
        )}
      </div>
    </AppShell>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-slate-500 dark:bg-[#060D1A]">
          Loading MCQ Practice Engine...
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}

