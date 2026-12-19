"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Database,
  FileText,
  Layers,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AdminErrataItem,
  BCA_SUBJECTS,
  INITIAL_ERRATA,
  MCQ_BANK,
  McqQuestion,
  PREVIOUS_PAPERS,
} from "@/data/bca-data";

interface ManagedQuestion extends McqQuestion {
  status: "Published" | "In Review";
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<ManagedQuestion[]>(() =>
    MCQ_BANK.map((q, i) => ({
      ...q,
      status: i === 2 ? "In Review" : "Published",
    }))
  );
  const [errata, setErrata] = useState<AdminErrataItem[]>(INITIAL_ERRATA);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "Published" | "In Review">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  // Add Question form state
  const [newSubjectId, setNewSubjectId] = useState(BCA_SUBJECTS[0].id);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };
  const [newTopic, setNewTopic] = useState("");
  const [newDifficulty, setNewDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [newPrompt, setNewPrompt] = useState("");
  const [newOptA, setNewOptA] = useState("");
  const [newOptB, setNewOptB] = useState("");
  const [newOptC, setNewOptC] = useState("");
  const [newOptD, setNewOptD] = useState("");
  const [newCorrectIdx, setNewCorrectIdx] = useState<0 | 1 | 2 | 3>(0);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchStatus = statusFilter === "ALL" || q.status === statusFilter;
      const term = search.trim().toLowerCase();
      const matchSearch =
        !term ||
        q.question.toLowerCase().includes(term) ||
        q.subjectCode.toLowerCase().includes(term) ||
        q.topic.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });
  }, [questions, statusFilter, search]);

  const openErrataCount = errata.filter((e) => e.status === "Open").length;

  const toggleQuestionStatus = (id: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, status: q.status === "Published" ? "In Review" : "Published" }
          : q
      )
    );
  };

  const resolveErratum = (id: string) => {
    setErrata((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Resolved" } : item))
    );
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const subject =
      BCA_SUBJECTS.find((s) => s.id === newSubjectId) ?? BCA_SUBJECTS[0];
    const created: ManagedQuestion = {
      id: `q-custom-${Date.now()}`,
      subjectId: subject.id,
      subjectCode: subject.code,
      subjectName: subject.name,
      semester: subject.semester,
      topic: newTopic.trim() || "General",
      difficulty: newDifficulty,
      question: newPrompt.trim(),
      options: [newOptA.trim(), newOptB.trim(), newOptC.trim(), newOptD.trim()],
      correctIndex: newCorrectIdx,
      explanation: "Added via EXAMIFY Academic Operations Console.",
      status: "Published",
    };
    setQuestions((prev) => [created, ...prev]);
    setNewTopic("");
    setNewPrompt("");
    setNewOptA("");
    setNewOptB("");
    setNewOptC("");
    setNewOptD("");
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A1628] dark:bg-[#060D1A] dark:text-slate-50">
      {/* Distinct Deep Navy Operations Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0A1628] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <BrandLogo href="/" invert />
            <span className="hidden h-5 w-px bg-slate-700 sm:inline-block" />
            <div className="hidden items-center gap-2 sm:flex">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Academic Operations Console
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F1E36] px-3 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Student View</span>
            </Link>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add MCQ</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F1E36] px-3 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
            <ThemeToggle className="border-slate-700 bg-[#0F1E36] text-slate-200 hover:bg-slate-800 hover:text-white" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Inventory KPI Row */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Managed MCQ Bank",
              value: String(questions.length),
              sub: `${questions.filter((q) => q.status === "Published").length} published`,
              icon: Database,
            },
            {
              label: "Indexed PYQ Papers",
              value: String(PREVIOUS_PAPERS.length),
              sub: "5 university patterns",
              icon: FileText,
            },
            {
              label: "Sem 4 Subjects",
              value: String(BCA_SUBJECTS.length),
              sub: "Semester 4 active",
              icon: Layers,
            },
            {
              label: "Open Errata Flags",
              value: String(openErrataCount),
              sub: "Student verification queue",
              icon: AlertTriangle,
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0B172A]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </span>
                  <Icon className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                </div>
                <p className="font-display tabular-nums mt-2 text-2xl font-bold text-[#0A1628] dark:text-white">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {kpi.sub}
                </p>
              </div>
            );
          })}
        </section>

        {/* Main Operations Grid */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Question Bank Inventory Table */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
              <div>
                <h1 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                  MCQ Bank Inventory
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Toggle publication status or add verified questions
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter code or prompt..."
                    aria-label="Filter questions"
                    className="h-9 w-48 rounded-lg border border-slate-300 bg-[#FAF9F6] pl-8 pr-3 text-xs text-[#0A1628] focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
                  />
                </div>
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as typeof statusFilter)
                  }
                  className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-2.5 text-xs font-semibold text-[#0A1628] dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
                >
                  <option value="ALL">All Status</option>
                  <option value="Published">Published</option>
                  <option value="In Review">In Review</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredQuestions.map((q) => (
                <div
                  key={q.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                        {q.subjectCode}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {q.topic}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {q.difficulty}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm font-medium text-[#0A1628] dark:text-slate-100">
                      {q.question}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleQuestionStatus(q.id)}
                      className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors ${
                        q.status === "Published"
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                          : "border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                      }`}
                    >
                      {q.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Errata Queue + Semester Coverage */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B172A]">
              <h2 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                Errata &amp; Review Queue
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Flags submitted by BCA students
              </p>

              <div className="mt-4 space-y-3">
                {errata.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-[#060D1A]"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                        {item.subjectCode} · {item.issueType}
                      </span>
                      <span className="text-[11px] text-slate-500">{item.reportedAt}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0A1628] dark:text-slate-200">
                      {item.summary}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">
                        {item.reportedBy}
                      </span>
                      {item.status === "Open" ? (
                        <button
                          type="button"
                          onClick={() => resolveErratum(item.id)}
                          className="cursor-pointer font-semibold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          Mark Resolved
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Resolved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B172A]">
              <h2 className="font-display text-base font-bold text-[#0A1628] dark:text-white">
                Sem 4 Subject Coverage
              </h2>
              <div className="mt-4 space-y-3">
                {BCA_SUBJECTS.map((sub) => (
                  <div key={sub.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[#0A1628] dark:text-slate-200">
                        {sub.code} · {sub.name}
                      </span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        {sub.progress}% mapped
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        style={{ width: `${sub.progress}%` }}
                        className="h-full rounded-full bg-[#0A1628] dark:bg-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Add MCQ Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1628]/60 p-4">
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-[#0A1628] dark:text-white">
                Publish New BCA MCQ
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddQuestion} className="mt-4 space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="new-subject"
                    className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Subject
                  </label>
                  <select
                    id="new-subject"
                    value={newSubjectId}
                    onChange={(e) => setNewSubjectId(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-medium dark:border-slate-700 dark:bg-[#060D1A]"
                  >
                    {BCA_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.code} · {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-difficulty"
                    className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Difficulty
                  </label>
                  <select
                    id="new-difficulty"
                    value={newDifficulty}
                    onChange={(e) =>
                      setNewDifficulty(e.target.value as "Easy" | "Medium" | "Hard")
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-medium dark:border-slate-700 dark:bg-[#060D1A]"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-topic"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Syllabus Topic
                </label>
                <input
                  id="new-topic"
                  required
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g., B+ Tree Indexing"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-sm dark:border-slate-700 dark:bg-[#060D1A]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-prompt"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Question Prompt
                </label>
                <textarea
                  id="new-prompt"
                  required
                  rows={2}
                  value={newPrompt}
                  onChange={(e) => setNewPrompt(e.target.value)}
                  placeholder="Enter exact technical question..."
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] p-3 text-sm dark:border-slate-700 dark:bg-[#060D1A]"
                />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  required
                  value={newOptA}
                  onChange={(e) => setNewOptA(e.target.value)}
                  placeholder="Option A"
                  className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs dark:border-slate-700 dark:bg-[#060D1A]"
                />
                <input
                  required
                  value={newOptB}
                  onChange={(e) => setNewOptB(e.target.value)}
                  placeholder="Option B"
                  className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs dark:border-slate-700 dark:bg-[#060D1A]"
                />
                <input
                  required
                  value={newOptC}
                  onChange={(e) => setNewOptC(e.target.value)}
                  placeholder="Option C"
                  className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs dark:border-slate-700 dark:bg-[#060D1A]"
                />
                <input
                  required
                  value={newOptD}
                  onChange={(e) => setNewOptD(e.target.value)}
                  placeholder="Option D"
                  className="h-9 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs dark:border-slate-700 dark:bg-[#060D1A]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-correct"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Correct Option
                </label>
                <select
                  id="new-correct"
                  value={newCorrectIdx}
                  onChange={(e) =>
                    setNewCorrectIdx(Number(e.target.value) as 0 | 1 | 2 | 3)
                  }
                  className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-xs font-medium dark:border-slate-700 dark:bg-[#060D1A]"
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 cursor-pointer rounded-lg border border-slate-300 px-4 text-xs font-semibold dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 cursor-pointer rounded-lg bg-[#1D4ED8] px-5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Save &amp; Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

