"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BCA_SUBJECTS, BcaSubject } from "@/data/bca-data";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<BcaSubject[]>(BCA_SUBJECTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [activeSubjectId, setActiveSubjectId] = useState<string>(BCA_SUBJECTS[0].id);

  const filteredSubjects = useMemo(() => {
    return subjects.filter((sub) => {
      const matchCat = selectedCategory === "ALL" || sub.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        sub.name.toLowerCase().includes(q) ||
        sub.code.toLowerCase().includes(q) ||
        sub.units.some((u) => u.title.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [subjects, selectedCategory, search]);

  const activeSubject = useMemo(() => {
    return (
      subjects.find((s) => s.id === activeSubjectId) ??
      filteredSubjects[0] ??
      subjects[0]
    );
  }, [subjects, activeSubjectId, filteredSubjects]);

  const toggleUnitCompleted = (subjectId: string, unitNumber: number) => {
    setSubjects((prev) =>
      prev.map((sub) => {
        if (sub.id !== subjectId) return sub;
        const updatedUnits = sub.units.map((u) =>
          u.unitNumber === unitNumber ? { ...u, completed: !u.completed } : u
        );
        const completedCount = updatedUnits.filter((u) => u.completed).length;
        const progress = Math.round((completedCount / updatedUnits.length) * 100);
        return { ...sub, units: updatedUnits, progress };
      })
    );
  };

  return (
    <AppShell
      title="Subjects & Syllabus"
      subtitle="Semester 4 unit blueprints and interactive topic mastery"
    >
      <div className="space-y-6">
        {/* Filter Bar */}
        <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0B172A]">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by code (BCA-302), subject, or unit..."
                aria-label="Search BCA subjects"
                className="h-10 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] pl-10 pr-3.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["ALL", "Core Theory", "Programming", "Systems"].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors ${
                      selectedCategory === cat
                        ? "bg-blue-700 text-white"
                        : "border border-slate-200 bg-[#FAF9F6] text-slate-600 hover:text-[#0A1628] dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-300"
                    }`}
                  >
                    {cat === "ALL" ? "All Domains" : cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Semester 4 Indicator */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
            <span className="inline-flex h-7 items-center rounded-md bg-[#0A1628] px-3 font-semibold text-white dark:bg-blue-600">
              Semester 4
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {filteredSubjects.length} core subjects indexed
            </span>
          </div>
        </section>

        {/* Master-Detail Syllabus Explorer */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Subject List */}
          <div className="space-y-3 lg:col-span-7">
            {filteredSubjects.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-400">
                No BCA subjects match your current filters.
              </div>
            ) : (
              filteredSubjects.map((sub) => {
                const isSelected = activeSubject.id === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveSubjectId(sub.id)}
                    className={`w-full cursor-pointer rounded-xl border p-5 text-left transition-colors ${
                      isSelected
                        ? "border-[#1D4ED8] bg-white ring-1 ring-[#1D4ED8] dark:border-blue-500 dark:bg-[#0B172A]"
                        : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B172A] dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                          {sub.code}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          Sem {sub.semester} · {sub.credits} Credits
                        </span>
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                          {sub.category}
                        </span>
                      </div>
                      <span className="tabular-nums text-xs font-bold text-[#0A1628] dark:text-white">
                        {sub.progress}%
                      </span>
                    </div>

                    <h2 className="font-display mt-2 text-base font-bold text-[#0A1628] dark:text-white">
                      {sub.name}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {sub.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          style={{ width: `${sub.progress}%` }}
                          className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
                        />
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {sub.units.length} Units · {sub.pyqCount} PYQs
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Sticky Unit Syllabus Inspector */}
          <aside className="lg:col-span-5">
            <div className="sticky top-22 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0B172A]">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                    {activeSubject.code} · SEMESTER {activeSubject.semester}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold text-[#0A1628] dark:text-white">
                    {activeSubject.name}
                  </h3>
                </div>
                <BookOpen className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400" />
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Interactive Unit Checklist (Click unit to toggle)
              </p>

              <div className="mt-3 space-y-2.5">
                {activeSubject.units.map((unit) => (
                  <button
                    key={unit.unitNumber}
                    type="button"
                    onClick={() =>
                      toggleUnitCompleted(activeSubject.id, unit.unitNumber)
                    }
                    className="flex w-full cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5 text-left transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-[#060D1A]"
                  >
                    {unit.completed ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0A1628] dark:text-slate-100">
                          Unit {unit.unitNumber}: {unit.title}
                        </span>
                        <span className="tabular-nums shrink-0 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                          {unit.weightagePercent}% wt
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {unit.topics.join(" · ")}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <Link
                  href={`/practice?subject=${activeSubject.id}`}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>Drill MCQs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/papers?subject=${activeSubject.code}`}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View PYQs</span>
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </AppShell>
  );
}

