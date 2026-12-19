"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  ChevronDown,
  FileText,
  GraduationCap,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LandingHeroPreview } from "@/components/landing-hero-preview";
import { BCA_SUBJECTS, UNIVERSITIES } from "@/data/bca-data";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Verify Your Gmail Account",
    description:
      "Sign in securely with a one-time verification code sent to your email—no shared passwords, no unauthorized URL access to the study workspace.",
  },
  {
    step: "02",
    title: "Drill Sem 4 Unit-Tagged MCQs",
    description:
      "Practice timed or learning-mode multiple-choice sets across DBMS, Operating Systems, and Java OOP with concept keys and weak-topic diagnostics.",
  },
  {
    step: "03",
    title: "Simulate Previous Year Papers",
    description:
      "Review real Sem 4 university question papers organized into Section A, B, and C with marking outlines before exam day.",
  },
];

const FAQS = [
  {
    q: "Which semester and subjects does EXAMIFY cover?",
    a: "EXAMIFY is focused exclusively on Semester 4: Database Management Systems (BCA-302), Operating Systems (BCA-304), and Object-Oriented Programming with Java (BCA-306).",
  },
  {
    q: "How does secure login work?",
    a: "Protected pages (/dashboard, /subjects, /practice, /papers, /admin) verify a signed server-side HttpOnly session cookie. Users authenticate via a 6-digit email verification code sent to their Gmail address.",
  },
  {
    q: "Do the previous year papers include marking schemes and model outlines?",
    a: "Yes. Every solved Sem 4 paper separates Section A short-answer prompts, Section B analytical derivations, and Section C long/case questions with structured answer outlines and mark allocations.",
  },
  {
    q: "Is there a workspace for faculty or academic coordinators?",
    a: "Yes. Authorized admin emails listed in server configuration can access the Admin Console to publish new MCQs, review Sem 4 coverage, and resolve student-flagged errata.",
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"syllabus" | "practice" | "papers">("syllabus");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquirySent, setInquirySent] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail.trim()) return;
    setInquirySent(true);
    setInquiryEmail("");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A1628] dark:bg-[#060D1A] dark:text-slate-50">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F6]/95 backdrop-blur-sm dark:border-slate-800/80 dark:bg-[#060D1A]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo href="/" />

          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
            <a href="#workflow" className="transition-colors hover:text-[#0A1628] dark:hover:text-white">
              Workflow
            </a>
            <a href="#curriculum" className="transition-colors hover:text-[#0A1628] dark:hover:text-white">
              Sem 4 Curriculum
            </a>
            <a href="#plans" className="transition-colors hover:text-[#0A1628] dark:hover:text-white">
              Plans
            </a>
            <a href="#faq" className="transition-colors hover:text-[#0A1628] dark:hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0A1628] sm:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="hidden items-center gap-1.5 rounded-lg bg-[#0A1628] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#13294B] sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Get Access
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0B172A]">
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <a
                href="#workflow"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Workflow
              </a>
              <a
                href="#curriculum"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Sem 4 Curriculum
              </a>
              <a
                href="#plans"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Plans
              </a>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  href="/login"
                  className="flex h-10 items-center justify-center rounded-lg border border-slate-200 text-sm font-medium dark:border-slate-700"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="flex h-10 items-center justify-center rounded-lg bg-[#0A1628] text-sm font-semibold text-white dark:bg-blue-600"
                >
                  Get Access
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-300">
              <GraduationCap className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
              <span>Focused exclusively on Semester 4 Examination Preparation</span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-[#0A1628] sm:text-5xl sm:leading-[1.1] dark:text-white">
              Structured preparation for every Sem 4 university paper.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              EXAMIFY unifies unit-by-unit Semester 4 syllabi, diagnostic MCQ drills,
              and solved previous year papers in one secure, Gmail-verified study
              workspace.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Sign in with Gmail Code
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0B172A] dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Create Sem 4 Account
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:max-w-lg dark:border-slate-800">
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Focus
                </dt>
                <dd className="font-display tabular-nums mt-1 text-xl font-bold text-[#0A1628] dark:text-white">
                  Sem 4
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Core Papers
                </dt>
                <dd className="font-display tabular-nums mt-1 text-xl font-bold text-[#0A1628] dark:text-white">
                  3 Subjects
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Auth Security
                </dt>
                <dd className="font-display tabular-nums mt-1 text-xl font-bold text-[#0A1628] dark:text-white">
                  OTP Guard
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <LandingHeroPreview />
          </motion.div>
        </div>
      </section>

      {/* University Alignment Bar */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B172A]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Sem 4 Paper Patterns &amp; PYQ Archives Indexed For
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold text-[#0A1628] dark:text-slate-200">
            {UNIVERSITIES.map((uni) => (
              <span key={uni} className="tracking-tight">
                {uni}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Exam Preparation System
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl dark:text-white">
            Three deliberate stages from secure sign-in to Sem 4 exam readiness.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3 dark:border-slate-800">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="space-y-3">
              <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                {item.step}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0A1628] dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Platform Preview Section */}
      <section
        id="curriculum"
        className="border-y border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0B172A]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Semester 4 Curriculum
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl dark:text-white">
                Explore Sem 4 subjects, drills, and archives.
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 bg-[#FAF9F6] p-1 dark:border-slate-800 dark:bg-[#060D1A]">
              {[
                { id: "syllabus", label: "Syllabus Matrix", icon: BookOpen },
                { id: "practice", label: "MCQ Engine", icon: CheckSquare },
                { id: "papers", label: "PYQ Archive", icon: FileText },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#0A1628] text-white dark:bg-blue-600"
                        : "text-slate-600 hover:text-[#0A1628] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-[#FAF9F6] dark:border-slate-800 dark:bg-[#060D1A]">
            {activeTab === "syllabus" && (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                <div className="grid grid-cols-12 bg-slate-100/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:bg-[#0B172A] dark:text-slate-400">
                  <div className="col-span-3 sm:col-span-2">Code</div>
                  <div className="col-span-6 sm:col-span-5">Subject</div>
                  <div className="hidden sm:col-span-2 sm:block">Semester</div>
                  <div className="col-span-3 text-right">Readiness</div>
                </div>
                {BCA_SUBJECTS.map((sub) => (
                  <div
                    key={sub.id}
                    className="grid grid-cols-12 items-center px-5 py-4 text-sm"
                  >
                    <div className="col-span-3 font-mono text-xs font-semibold text-blue-700 sm:col-span-2 dark:text-blue-400">
                      {sub.code}
                    </div>
                    <div className="col-span-6 pr-3 font-medium text-[#0A1628] sm:col-span-5 dark:text-slate-100">
                      {sub.name}
                    </div>
                    <div className="hidden text-xs text-slate-500 sm:col-span-2 sm:block dark:text-slate-400">
                      Sem 4
                    </div>
                    <div className="col-span-3 flex items-center justify-end gap-3">
                      <span className="tabular-nums text-xs font-semibold text-[#0A1628] dark:text-slate-200">
                        {sub.progress}%
                      </span>
                      <Link
                        href="/login?next=/subjects"
                        className="hidden text-xs font-semibold text-blue-700 hover:underline sm:inline dark:text-blue-400"
                      >
                        Sign in
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "practice" && (
              <div className="grid gap-6 p-6 md:grid-cols-2">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    Diagnostic Assessment Mode
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A1628] dark:text-white">
                    Instant conceptual feedback, not just right-or-wrong ticks.
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Filter Sem 4 questions by subject, difficulty, or previous university
                    appearance. Every option includes concise derivations referencing
                    standard textbooks.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/login?next=/practice"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      Sign in to Practice MCQs
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B172A]">
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>BCA-302 · Normalization</span>
                    <span>Asked in Bangalore Univ 2024</span>
                  </div>
                  <p className="text-sm font-medium text-[#0A1628] dark:text-slate-100">
                    A relation R is in 3NF with non-trivial X → Y where X is not a
                    superkey and Y is prime. Which normal form fails?
                  </p>
                  <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                    B. Boyce-Codd Normal Form (BCNF)
                  </div>
                </div>
              </div>
            )}

            {activeTab === "papers" && (
              <div className="grid gap-6 p-6 md:grid-cols-2">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
                    <Layers className="h-3.5 w-3.5" />
                    Sem 4 University Archive
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A1628] dark:text-white">
                    Structured Section A, B, and C papers with marking outlines.
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Stop digging through blurry scanned PDFs. Read clean, searchable
                    Sem 4 question papers tagged by unit and exam weightage.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/login?next=/papers"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      Sign in for Previous Year Papers
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#0B172A]">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <span className="font-semibold text-[#0A1628] dark:text-white">
                      IGNOU · BCA-302 · May/June 2024
                    </span>
                    <span className="text-slate-500">100 Marks · 180 min</span>
                  </div>
                  <p className="pt-1 text-slate-600 dark:text-slate-300">
                    Q2 (20 Marks): Given R(A, B, C, D, E) and F = {"{A → BC, CD → E, B → D, E → A}"},
                    find all candidate keys and decompose R into lossless BCNF.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Transparent Access
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl dark:text-white">
            Start free. Upgrade only for full Sem 4 mock archives.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B172A]">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#0A1628] dark:text-white">
                  Campus Core
                </h3>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Free Forever
                </span>
              </div>
              <p className="font-display tabular-nums mt-4 text-3xl font-extrabold text-[#0A1628] dark:text-white">
                ₹0 <span className="text-sm font-normal text-slate-500">/ semester</span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[
                  "Complete Sem 4 syllabus unit tracker (DBMS, OS, Java OOP)",
                  "Foundational MCQs with verified answer keys",
                  "2024 university question paper previews",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/signup"
              className="mt-8 inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0A1628] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#060D1A] dark:text-white dark:hover:bg-slate-800"
            >
              Get Started Free
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#0A1628] bg-[#0A1628] p-6 text-white sm:p-8 dark:border-blue-600">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">Sem 4 Exam Pass</h3>
                <span className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
                  Full Archive
                </span>
              </div>
              <p className="font-display tabular-nums mt-4 text-3xl font-extrabold">
                ₹299 <span className="text-sm font-normal text-slate-300">/ semester</span>
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {[
                  "Unlimited timed Sem 4 MCQ mock tests",
                  "Full solved PYQ papers with Section A/B/C outlines",
                  "Weak-topic mastery diagnostics & revision queue",
                  "Offline-ready printable question paper sheets",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/signup"
              className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Unlock Sem 4 Pass
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0B172A]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Frequently Asked Questions
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl dark:text-white">
            Clarity on syllabus alignment and secure access.
          </h2>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0A1628] sm:text-base dark:text-slate-100">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campus / Institutional Inquiry Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#0B172A]">
          <div className="max-w-lg">
            <h3 className="font-display text-lg font-bold text-[#0A1628] dark:text-white">
              Need cohort access for your Sem 4 department?
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Receive the Sem 4 syllabus matrix and institutional onboarding pack.
            </p>
          </div>
          <form onSubmit={handleInquiry} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
            <label htmlFor="campus-email" className="sr-only">
              College or personal email
            </label>
            <input
              id="campus-email"
              type="email"
              required
              value={inquiryEmail}
              onChange={(e) => {
                setInquiryEmail(e.target.value);
                setInquirySent(false);
              }}
              placeholder="hod@college.edu.in"
              className="h-11 flex-1 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3.5 text-sm text-[#0A1628] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-[#060D1A] dark:text-white"
            />
            <button
              type="submit"
              className="h-11 shrink-0 cursor-pointer rounded-lg bg-[#0A1628] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#13294B] dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {inquirySent ? "Request Noted" : "Request Pack"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0A1628] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <BrandLogo href="/" invert />
              <p className="text-xs leading-relaxed text-slate-400">
                Focused Semester 4 examination preparation platform with unit-level
                syllabus tracking, diagnostic MCQs, and solved university papers.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Sem 4 Workspace
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link href="/login?next=/dashboard" className="hover:text-white">
                    Student Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/login?next=/subjects" className="hover:text-white">
                    Subjects &amp; Syllabus
                  </Link>
                </li>
                <li>
                  <Link href="/login?next=/practice" className="hover:text-white">
                    MCQ Practice
                  </Link>
                </li>
                <li>
                  <Link href="/login?next=/papers" className="hover:text-white">
                    Previous Year Papers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Account &amp; Admin
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link href="/login" className="hover:text-white">
                    Gmail Code Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-white">
                    Create Sem 4 Account
                  </Link>
                </li>
                <li>
                  <Link href="/login?next=/admin" className="inline-flex items-center gap-1 hover:text-white">
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                    Admin Console
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Academic Standards
              </h4>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Built for IGNOU, GGSIPU, Bangalore, Pune, and CCS University Semester 4
                curricula.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© 2026 EXAMIFY Education Technologies.</p>
            <p>Semester 4 · Protected Session Auth</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
