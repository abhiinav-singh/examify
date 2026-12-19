"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Flame,
  Target,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { BCA_SUBJECTS, WEAK_TOPICS, WEEKLY_ACTIVITY } from "@/data/bca-data";

export default function StudentDashboardPage() {
  const [hoveredDay, setHoveredDay] = useState<number | null>(5);
  const activeSemesterSubjects = BCA_SUBJECTS;
  const maxMcqs = Math.max(...WEEKLY_ACTIVITY.map((d) => d.mcqs));

  return (
    <AppShell
      title="Student Dashboard"
      subtitle="Semester 4 · Exam Preparation Track"
      headerAction={
        <Link
          href="/practice"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
        >
          <span>Start Practice</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="space-y-6">
        {/* Top Command Banner */}
        <section className="grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-[#0A1628] bg-[#0A1628] p-6 text-white lg:col-span-8 dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-600/20 px-2.5 py-1 text-xs font-semibold text-blue-300">
                <Calendar className="h-3.5 w-3.5" />
                End-Semester Exams · 18 Days Remaining
              </span>
              <span className="font-mono text-xs text-slate-300">
                Target SGPA: 8.80
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                  Welcome back. Your Sem 4 readiness is 68%.
                </h2>
                <p className="mt-1.5 max-w-xl text-sm text-slate-300">
                  Next recommended module: <strong className="text-white">BCA-302 DBMS</strong>{" "}
                  — Unit 3 Normalization &amp; BCNF Decomposition.
                </p>
              </div>
              <Link
                href="/practice?subject=dbms"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <span>Resume DBMS Drill</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Daily Target
              </span>
              <Target className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            </div>
            <div className="my-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display tabular-nums text-3xl font-extrabold text-[#0A1628] dark:text-white">
                  26
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  / 30 MCQs today
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full w-[87%] rounded-full bg-blue-700 dark:bg-blue-500" />
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              4 more questions to lock today&apos;s streak.
            </p>
          </div>
        </section>

        {/* KPI Grid */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "MCQs Solved",
              value: "889",
              delta: "+64 this week",
              icon: CheckCircle2,
            },
            {
              label: "Mock Accuracy",
              value: "78.4%",
              delta: "+3.2% vs last mock",
              icon: TrendingUp,
            },
            {
              label: "PYQs Reviewed",
              value: "14 / 24",
              delta: "Semester 4",
              icon: FileText,
            },
            {
              label: "Study Streak",
              value: "11 Days",
              delta: "Best: 19 days",
              icon: Flame,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0B172A]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </span>
                  <Icon className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                </div>
                <p className="font-display tabular-nums mt-2 text-2xl font-bold text-[#0A1628] dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {stat.delta}
                </p>
              </div>
            );
          })}
        </section>

        {/* Analytics & Weak Topics */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Weekly Cadence Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                  Weekly Preparation Cadence
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Questions solved per day across active BCA subjects
                </p>
              </div>
              {hoveredDay !== null && (
                <div className="rounded-md border border-slate-200 bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#0A1628] dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-200">
                  {WEEKLY_ACTIVITY[hoveredDay].day}:{" "}
                  <strong className="tabular-nums">
                    {WEEKLY_ACTIVITY[hoveredDay].mcqs} MCQs
                  </strong>{" "}
                  ({WEEKLY_ACTIVITY[hoveredDay].minutes} min)
                </div>
              )}
            </div>

            <div className="mt-8 grid h-48 grid-cols-7 items-end gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
              {WEEKLY_ACTIVITY.map((d, idx) => {
                const heightPct = Math.round((d.mcqs / maxMcqs) * 100);
                const selected = hoveredDay === idx;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onMouseEnter={() => setHoveredDay(idx)}
                    onFocus={() => setHoveredDay(idx)}
                    onClick={() => setHoveredDay(idx)}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2 focus:outline-none"
                  >
                    <span className="tabular-nums text-[11px] font-semibold text-slate-500 group-hover:text-[#0A1628] dark:text-slate-400 dark:group-hover:text-white">
                      {d.mcqs}
                    </span>
                    <div className="flex h-32 w-full max-w-[38px] items-end rounded-t-md bg-slate-100 dark:bg-slate-800/70">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-md transition-colors ${
                          selected
                            ? "bg-[#1D4ED8] dark:bg-blue-500"
                            : "bg-[#0A1628]/80 group-hover:bg-[#1D4ED8] dark:bg-slate-600"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-7 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
              {WEEKLY_ACTIVITY.map((d) => (
                <span key={d.day}>{d.day}</span>
              ))}
            </div>
          </div>

          {/* Weak Topics Requiring Revision */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                  Topics Requiring Revision
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Ranked by lowest accuracy over recent attempts
                </p>
              </div>
              <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>

            <div className="mt-5 space-y-3">
              {WEAK_TOPICS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-[#060D1A]"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                      {item.subjectCode}
                    </span>
                    <span className="tabular-nums font-semibold text-amber-700 dark:text-amber-400">
                      {item.accuracy}% accuracy
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0A1628] dark:text-slate-100">
                    {item.topic}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.attempts} attempts logged
                    </span>
                    <Link
                      href={`/practice?subject=${item.subjectId}`}
                      className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      Fix now →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Active Semester Papers Table */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B172A]">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                Active Semester Subjects
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Unit completion and question bank coverage
              </p>
            </div>
            <Link
              href="/subjects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Sem 4 Syllabus
            </Link>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {activeSemesterSubjects.map((sub) => (
              <div
                key={sub.id}
                className="flex flex-col gap-4 px-5 py-4 sm:px-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {sub.code}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      Sem {sub.semester}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {sub.mcqSolved}/{sub.mcqTotal} MCQs
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0A1628] dark:text-slate-100">
                    {sub.name}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <div className="w-full sm:w-44">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Readiness</span>
                      <span className="tabular-nums font-semibold text-[#0A1628] dark:text-white">
                        {sub.progress}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        style={{ width: `${sub.progress}%` }}
                        className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/practice?subject=${sub.id}`}
                      className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#060D1A] dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Practice
                    </Link>
                    <Link
                      href={`/papers?subject=${sub.code}`}
                      className="inline-flex h-9 items-center justify-center rounded-lg bg-[#0A1628] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#13294B] dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      PYQs
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

