"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Printer,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PREVIOUS_PAPERS, UNIVERSITIES } from "@/data/bca-data";

function PapersContent() {
  const searchParams = useSearchParams();
  const initialSubjectCode = searchParams.get("subject") ?? "";

  const [search, setSearch] = useState(initialSubjectCode);
  const [university, setUniversity] = useState<string>("ALL");
  const [selectedPaperId, setSelectedPaperId] = useState<string>(PREVIOUS_PAPERS[0].id);
  const [showOutlines, setShowOutlines] = useState<boolean>(true);
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});

  const filteredPapers = useMemo(() => {
    return PREVIOUS_PAPERS.filter((paper) => {
      const matchUni = university === "ALL" || paper.university === university;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        paper.title.toLowerCase().includes(q) ||
        paper.subjectCode.toLowerCase().includes(q) ||
        paper.subjectName.toLowerCase().includes(q);
      return matchUni && matchSearch;
    });
  }, [university, search]);

  const activePaper = useMemo(() => {
    return (
      PREVIOUS_PAPERS.find((p) => p.id === selectedPaperId) ??
      filteredPapers[0] ??
      PREVIOUS_PAPERS[0]
    );
  }, [selectedPaperId, filteredPapers]);

  return (
    <AppShell
      title="Previous Year Papers"
      subtitle="Verified university question papers with Section A/B/C marking outlines"
    >
      <div className="space-y-6">
        {/* Filter Controls */}
        <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between dark:border-slate-800 dark:bg-[#0B172A]">
          <div className="relative flex-1 md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search paper code or subject..."
              aria-label="Search previous year papers"
              className="h-10 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] pl-10 pr-3.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by university"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
            >
              <option value="ALL">All Universities</option>
              {UNIVERSITIES.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>

            <span className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#0A1628] dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-200">
              Semester 4 Only
            </span>
          </div>
        </section>

        {/* Split Paper Archive & Structured Viewer */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Left Archive List */}
          <div className="space-y-3 lg:col-span-5">
            {filteredPapers.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0B172A]">
                No papers match these filters.
              </div>
            ) : (
              filteredPapers.map((paper) => {
                const isSelected = activePaper.id === paper.id;
                return (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => setSelectedPaperId(paper.id)}
                    className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? "border-[#1D4ED8] bg-white ring-1 ring-[#1D4ED8] dark:border-blue-500 dark:bg-[#0B172A]"
                        : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B172A] dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#0A1628] px-2 py-0.5 font-semibold text-white dark:bg-blue-600">
                          {paper.university}
                        </span>
                        <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                          {paper.subjectCode}
                        </span>
                      </div>
                      <span className="tabular-nums font-semibold text-slate-500 dark:text-slate-400">
                        {paper.session} {paper.year}
                      </span>
                    </div>

                    <h2 className="font-display mt-2 text-sm font-bold text-[#0A1628] dark:text-white">
                      {paper.title}
                    </h2>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        Sem {paper.semester} · {paper.maxMarks} Marks ·{" "}
                        {paper.durationMinutes} min
                      </span>
                      {paper.solvedAvailable ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Model Key
                        </span>
                      ) : (
                        <span>Paper Only</span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Paper Sheet Viewer */}
          <article className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B172A]">
              {/* Paper Sheet Header */}
              <div className="border-b border-slate-200 bg-[#0A1628] p-5 text-white sm:p-6 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <FileText className="h-4 w-4 text-blue-400" />
                    <span className="font-semibold uppercase tracking-wider text-blue-300">
                      {activePaper.university} · {activePaper.examType}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setBookmarked((prev) => ({
                          ...prev,
                          [activePaper.id]: !prev[activePaper.id],
                        }))
                      }
                      aria-label="Bookmark paper"
                      className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium ${
                        bookmarked[activePaper.id]
                          ? "border-blue-400 bg-blue-600 text-white"
                          : "border-slate-700 bg-[#0F1E36] text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      {bookmarked[activePaper.id] ? "Saved" : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-[#0F1E36] px-2.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Print
                    </button>
                  </div>
                </div>

                <h3 className="font-display mt-3 text-lg font-bold sm:text-xl">
                  {activePaper.subjectCode}: {activePaper.subjectName}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-300">
                  <span>Semester {activePaper.semester}</span>
                  <span>
                    Session: {activePaper.session} {activePaper.year}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Time: {activePaper.durationMinutes} mins
                  </span>
                  <span>Max Marks: {activePaper.maxMarks}</span>
                </div>
              </div>

              {/* Answer Outline Toggle Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#FAF9F6] px-5 py-3 dark:border-slate-800 dark:bg-[#060D1A]">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Structured Questions ({activePaper.questions.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowOutlines(!showOutlines)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                >
                  {showOutlines ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Hide Model Outlines
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Show Model Outlines
                    </>
                  )}
                </button>
              </div>

              {/* Questions Body */}
              <div className="divide-y divide-slate-200 p-5 sm:p-6 dark:divide-slate-800">
                {activePaper.questions.map((q) => (
                  <div key={q.number} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#0A1628] dark:text-white">
                          {q.number}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {q.section}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {q.topicTag}
                        </span>
                      </div>
                      <span className="tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                        [{q.marks} Marks]
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#0A1628] dark:text-slate-100">
                      {q.prompt}
                    </p>

                    {showOutlines && (
                      <div className="mt-3 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#060D1A] dark:text-slate-300">
                        <span className="font-semibold text-[#0A1628] dark:text-white">
                          Marking Scheme / Answer Outline:{" "}
                        </span>
                        {q.modelOutline}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>
      </div>
    </AppShell>
  );
}

export default function PapersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-slate-500 dark:bg-[#060D1A]">
          Loading Previous Year Papers...
        </div>
      }
    >
      <PapersContent />
    </Suspense>
  );
}

